// A schedule drawn as a week of blocks, and the switch points it stands for.
// Pure logic; the same rules live in scheduling.py (week_points), where the
// points that are really applied are worked out.

import {
  DAYS,
  DAY_MINUTES,
  emptyWeek,
  sameDay,
  type Block,
  type Week,
} from "./vendor/schedule-painter/model";

export interface Point {
  days: number[];
  time: string;
  action: string;
}

const PREFIX = "temperature:";
const WEEK_MINUTES = 7 * DAY_MINUTES;

const clock = (minute: number): string =>
  `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;

const minutes = (time: string): number => {
  const [hours, mins] = time.split(":").map(Number);
  return (hours || 0) * 60 + (mins || 0);
};

/** Temperature of a "temperature:21.5" action, undefined for any other. */
export function temperatureOf(action: string): number | undefined {
  if (!action.startsWith(PREFIX)) return undefined;
  const value = Number(action.slice(PREFIX.length));
  return Number.isFinite(value) ? value : undefined;
}

const blockTemperature = (block: Block): number => Number(block.data?.temperature);

/** Switch points that do what the week says; outside the blocks `base` applies. */
export function weekToPoints(week: Week, base: string): Point[] {
  const found = new Map<string, { minute: number; action: string; days: Set<number> }>();
  const add = (day: number, minute: number, action: string) => {
    const key = `${minute}|${action}`;
    if (!found.has(key)) found.set(key, { minute, action, days: new Set() });
    found.get(key)!.days.add(day);
  };
  const blocks = DAYS.map((key) => [...(week[key] ?? [])].sort((a, b) => a.from - b.from));
  blocks.forEach((today, day) => {
    for (const block of today) {
      add(day, block.from, `${PREFIX}${blockTemperature(block)}`);
      if (block.to >= DAY_MINUTES) {
        const after = (day + 1) % 7;
        if (!blocks[after].some((other) => other.from === 0)) add(after, 0, base);
      } else if (!today.some((other) => other.from === block.to)) {
        add(day, block.to, base);
      }
    }
  });
  if (!found.size) add(0, 0, base);
  return [...found.values()]
    .map((item) => ({
      days: [...item.days].sort((a, b) => a - b),
      time: clock(item.minute),
      action: item.action,
    }))
    .sort((a, b) => a.days[0] - b.days[0] || a.time.localeCompare(b.time));
}

/**
 * The week that does exactly what the points do, or undefined when blocks
 * cannot say it. Blocks only carry temperatures, so at most one other action
 * (a preset, on or off) may occur: it becomes the base. Without one, the
 * lowest temperature is the base and the warmer times are the blocks.
 */
export function pointsToWeek(points: Point[]): { week: Week; base: string } | undefined {
  const at = new Map<number, string>();
  for (const point of points) {
    for (const day of point.days) {
      const start = day * DAY_MINUTES + minutes(point.time);
      // Like the backend: of two points at the same moment the first one wins.
      if (!at.has(start)) at.set(start, point.action);
    }
  }
  const events = [...at.entries()].sort((a, b) => a[0] - b[0]);
  if (!events.length) return undefined;
  const others = new Set<string>();
  const temperatures: number[] = [];
  for (const [, action] of events) {
    const value = temperatureOf(action);
    if (value === undefined) others.add(action);
    else temperatures.push(value);
  }
  if (others.size > 1) return undefined;
  const base = others.size ? [...others][0] : `${PREFIX}${Math.min(...temperatures)}`;
  const week = emptyWeek();
  events.forEach(([start, action], index) => {
    if (action === base) return;
    const temperature = temperatureOf(action)!;
    const next = events[(index + 1) % events.length][0];
    const end = next > start ? next : next + WEEK_MINUTES;
    // Cut the stretch into one block per day; it may run past Sunday.
    let from = start;
    while (from < end) {
      const day = Math.floor(from / DAY_MINUTES);
      const to = Math.min(end, (day + 1) * DAY_MINUTES);
      const list = week[DAYS[day % 7]];
      const block = { from: from - day * DAY_MINUTES, to: to - day * DAY_MINUTES };
      const before = list.find(
        (other) => other.to === block.from && blockTemperature(other) === temperature,
      );
      if (before) before.to = block.to;
      else list.push({ ...block, data: { temperature } });
      from = to;
    }
  });
  for (const key of DAYS) week[key].sort((a, b) => a.from - b.from);
  return { week, base };
}

/** Days that share the same blocks, in the order of the week; empty days are left out. */
export function weekGroups(week: Week): { days: number[]; blocks: Block[] }[] {
  const groups: { days: number[]; blocks: Block[] }[] = [];
  DAYS.forEach((key, day) => {
    const blocks = week[key] ?? [];
    if (!blocks.length) return;
    const same = groups.find((group) => sameDay(group.blocks, blocks));
    if (same) same.days.push(day);
    else groups.push({ days: [day], blocks: [...blocks].sort((a, b) => a.from - b.from) });
  });
  return groups;
}

export { clock as formatClock };
