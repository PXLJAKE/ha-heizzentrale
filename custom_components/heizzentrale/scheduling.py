"""Schedules and absence rules for rooms. Pure logic without Home Assistant.

A schedule is a list of switch points. A point names the weekdays and the
time it starts on and the action that applies from then on, until the next
point. An action is a thermostat preset such as ``comfort`` or ``off``.

A schedule can also be drawn as a week: blocks with a temperature per day
and a base action that applies outside the blocks. Such a week is turned
into switch points here, so everything else only knows switch points.

An absence rule names people or devices. Once all of them have been away for
the given time, its rooms get the rule's action and the schedule waits.

A stove has a temperature sensor. While it burns, the rooms it warms get the
action chosen for each of them.
"""

from __future__ import annotations

from collections.abc import Collection, Iterable, Mapping
from dataclasses import dataclass
from typing import Any

ACTION_OFF = "off"
MINUTES_PER_DAY = 24 * 60
MINUTES_PER_WEEK = 7 * MINUTES_PER_DAY
DAY_KEYS = (
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
)

SOURCE_SCHEDULE = "schedule"
SOURCE_ABSENCE = "absence"
SOURCE_STOVE = "stove"
SOURCE_WINDOW = "window"
SOURCE_PREHEAT = "preheat"

# A stove counts as out again once it is this much cooler than its threshold.
STOVE_HYSTERESIS = 5.0

_PRESENT_STATES = {"home", "on"}
_UNKNOWN_STATES = {"unavailable", "unknown", ""}
_TRACKER_DOMAINS = {"person", "device_tracker"}


def parse_time(value: str) -> int:
    """Turn ``HH:MM`` into minutes after midnight. Raises ValueError."""
    hours, _, minutes = value.partition(":")
    result = int(hours) * 60 + int(minutes)
    if not (0 <= int(hours) < 24 and 0 <= int(minutes) < 60):
        raise ValueError(value)
    return result


def week_points(week: Mapping[str, Any], base: str) -> list[dict[str, Any]]:
    """Switch points that do what a drawn week says.

    Each block starts with a point for its temperature. Where it ends and no
    other block follows at once, a point for the base action follows, also
    across midnight and from Sunday to Monday. A week without blocks is the
    base action all the time. Points with the same time and action on several
    days come out as one point.
    """
    days: dict[tuple[int, str], set[int]] = {}

    def add(day: int, minute: int, action: str) -> None:
        days.setdefault((minute, action), set()).add(day)

    blocks = [
        sorted(week.get(key, ()), key=lambda block: block["from"]) for key in DAY_KEYS
    ]
    for day, today in enumerate(blocks):
        for block in today:
            add(day, block["from"], f"temperature:{block['data']['temperature']:g}")
            end = block["to"]
            if end >= MINUTES_PER_DAY:
                after = (day + 1) % 7
                if not any(other["from"] == 0 for other in blocks[after]):
                    add(after, 0, base)
            elif not any(other["from"] == end for other in today):
                add(day, end, base)
    if not days:
        add(0, 0, base)
    return [
        {
            "days": sorted(on),
            "time": f"{minute // 60:02d}:{minute % 60:02d}",
            "action": action,
        }
        for (minute, action), on in sorted(
            days.items(), key=lambda item: (min(item[1]), item[0])
        )
    ]


def action_at(
    points: Iterable[Mapping[str, Any]], weekday: int, minute: int
) -> str | None:
    """Action of the latest switch point at or before the given moment.

    ``weekday`` is 0 for Monday. The week wraps around, so early on Monday the
    last point of Sunday still applies. Without points there is no action.
    """
    now = weekday * MINUTES_PER_DAY + minute
    best: str | None = None
    best_age: int | None = None
    for point in points:
        start = parse_time(point["time"])
        for day in point["days"]:
            age = (now - (day * MINUTES_PER_DAY + start)) % MINUTES_PER_WEEK
            if best_age is None or age < best_age:
                best, best_age = point["action"], age
    return best


def next_point(
    points: Iterable[Mapping[str, Any]], weekday: int, minute: int
) -> tuple[str, int, int] | None:
    """The switch point that comes next.

    Returns its action, the minutes until it and its minute of the week, or
    None without points. A point that starts right now is not "next".
    """
    now = weekday * MINUTES_PER_DAY + minute
    best: tuple[str, int, int] | None = None
    for point in points:
        start = parse_time(point["time"])
        for day in point["days"]:
            at = day * MINUTES_PER_DAY + start
            wait = (at - now) % MINUTES_PER_WEEK
            if wait and (best is None or wait < best[1]):
                best = (point["action"], wait, at)
    return best


def is_present(
    entity_id: str, state: str | None, home_zones: Collection[str] = ()
) -> bool | None:
    """Whether a person or device counts as present. None means unknown.

    People and device trackers are present when ``home`` or in one of
    ``home_zones`` (zone names the rule also counts as home); any other
    zone is away. Everything else (a switch, a helper, a network sensor) is present
    when ``on``.
    """
    if state is None or state.lower() in _UNKNOWN_STATES:
        return None
    if entity_id.split(".", 1)[0] in _TRACKER_DOMAINS:
        return state == "home" or state in home_zones
    return state.lower() in _PRESENT_STATES


def rule_active(
    readings: Iterable[tuple[bool | None, float]], delay_seconds: float
) -> bool:
    """Whether an absence rule applies.

    ``readings`` holds, per person or device, whether it is present and for
    how many seconds it has been in that state. The rule applies only when
    every one of them is away and has been for at least the delay. Anything
    unknown counts as present: when in doubt the house stays warm.
    """
    items = list(readings)
    if not items:
        return False
    return all(present is False and age >= delay_seconds for present, age in items)


def stove_burning(
    temperature: float | None, threshold: float, was_burning: bool
) -> bool:
    """Whether a stove counts as burning.

    It starts at the threshold and stops a few degrees below it, so a reading
    that hovers around the threshold does not switch rooms back and forth.
    Without a reading the stove counts as out: the radiators keep working.
    """
    if temperature is None:
        return False
    if was_burning:
        return temperature > threshold - STOVE_HYSTERESIS
    return temperature >= threshold


@dataclass(frozen=True)
class Desired:
    """What a room should be set to right now and why."""

    action: str
    source: str
    name: str


def _targets(item: Mapping[str, Any], room_id: str, floor_id: str | None) -> int:
    """2 if the item names the room, 1 if it names its floor, else 0."""
    if room_id in item.get("rooms", ()):
        return 2
    if floor_id and floor_id in item.get("floors", ()):
        return 1
    return 0


def schedule_for_room(
    room_id: str, floor_id: str | None, schedules: Iterable[Mapping[str, Any]]
) -> Mapping[str, Any] | None:
    """The schedule of a room; one for the room wins over one for its floor."""
    chosen: Mapping[str, Any] | None = None
    rank = 0
    for schedule in schedules:
        if (found := _targets(schedule, room_id, floor_id)) > rank:
            chosen, rank = schedule, found
    return chosen


def desired_for_room(
    room_id: str,
    floor_id: str | None,
    schedules: Iterable[Mapping[str, Any]],
    active_rules: Iterable[Mapping[str, Any]],
    weekday: int,
    minute: int,
    burning: Iterable[Mapping[str, Any]] = (),
) -> Desired | None:
    """Decide the action for one room.

    An active absence rule wins, then a burning stove, then the schedule.
    ``burning`` holds the stoves that burn right now; each names an action
    per room under ``actions``. A schedule assigned to the
    room itself wins over one assigned to its floor. None means nothing is
    set up for this room, so it is left alone.
    """
    for rule in active_rules:
        if _targets(rule, room_id, floor_id):
            return Desired(rule["action"], SOURCE_ABSENCE, rule.get("name", ""))

    for stove in burning:
        if action := stove.get("actions", {}).get(room_id):
            return Desired(action, SOURCE_STOVE, stove.get("name", ""))

    chosen = schedule_for_room(room_id, floor_id, schedules)
    if chosen is None:
        return None
    action = action_at(chosen.get("points", ()), weekday, minute)
    if action is None:
        return None
    return Desired(action, SOURCE_SCHEDULE, chosen.get("name", ""))
