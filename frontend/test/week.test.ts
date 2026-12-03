// Tests for the pure week logic. Run with `npm test` (bundled by esbuild,
// executed by the test runner built into Node).
import assert from "node:assert/strict";
import { test } from "node:test";
import { DAYS, emptyWeek, type Week } from "../src/vendor/schedule-painter/model";
import { pointsToWeek, weekGroups, weekToPoints, type Point } from "../src/week";

const block = (from: number, to: number, temperature: number) => ({
  from,
  to,
  data: { temperature },
});

const weekOf = (days: Partial<Week>): Week => ({ ...emptyWeek(), ...days });

/** The same rule as action_at in scheduling.py. */
function actionAt(points: Point[], day: number, minute: number): string | undefined {
  const now = day * 1440 + minute;
  let best: string | undefined;
  let bestAge: number | undefined;
  for (const point of points) {
    const [hours, mins] = point.time.split(":").map(Number);
    for (const on of point.days) {
      const age = (((now - (on * 1440 + hours * 60 + mins)) % 10080) + 10080) % 10080;
      if (bestAge === undefined || age < bestAge) [best, bestAge] = [point.action, age];
    }
  }
  return best;
}

function wanted(week: Week, base: string, day: number, minute: number): string {
  const inside = week[DAYS[day]].find((item) => item.from <= minute && minute < item.to);
  return inside ? `temperature:${inside.data.temperature}` : base;
}

function assertSame(points: Point[], week: Week, base: string): void {
  for (let day = 0; day < 7; day++) {
    for (let minute = 0; minute < 1440; minute++) {
      const expected = wanted(week, base, day, minute);
      const got = actionAt(points, day, minute);
      if (got !== expected) assert.fail(`${DAYS[day]} ${minute}: ${got} instead of ${expected}`);
    }
  }
}

test("points of a week match scheduling.py", () => {
  const week = weekOf({
    monday: [block(360, 480, 21), block(1020, 1320, 21.5)],
    tuesday: [block(360, 480, 21)],
  });
  assert.deepEqual(weekToPoints(week, "preset:eco"), [
    { days: [0, 1], time: "06:00", action: "temperature:21" },
    { days: [0, 1], time: "08:00", action: "preset:eco" },
    { days: [0], time: "17:00", action: "temperature:21.5" },
    { days: [0], time: "22:00", action: "preset:eco" },
  ]);
});

test("points do what the week says, minute by minute", () => {
  const week = weekOf({
    monday: [block(0, 15, 18), block(15, 30, 19), block(900, 1440, 21)],
    tuesday: [block(0, 300, 21), block(301, 302, 23)],
    thursday: [block(1425, 1440, 16)],
    friday: [block(0, 1440, 20)],
    saturday: [block(0, 1440, 20)],
    sunday: [block(720, 721, 25), block(1380, 1440, 19)],
  });
  assertSame(weekToPoints(week, "preset:away"), week, "preset:away");
  assert.deepEqual(weekToPoints(emptyWeek(), "off"), [
    { days: [0], time: "00:00", action: "off" },
  ]);
});

test("a week survives the way to points and back", () => {
  const week = weekOf({
    monday: [block(360, 480, 21), block(1020, 1320, 21.5)],
    wednesday: [block(1200, 1440, 22)],
    thursday: [block(0, 120, 22)],
    sunday: [block(1380, 1440, 19)],
  });
  const back = pointsToWeek(weekToPoints(week, "preset:eco"));
  assert.ok(back);
  assert.equal(back.base, "preset:eco");
  assert.deepEqual(back.week, week);
});

test("switch points become blocks when one other action is the base", () => {
  const points: Point[] = [
    { days: [0, 1, 2, 3, 4, 5, 6], time: "05:30", action: "temperature:23" },
    { days: [0, 1, 2, 3, 4, 5, 6], time: "08:00", action: "preset:eco" },
    { days: [4], time: "22:00", action: "temperature:20" },
  ];
  const result = pointsToWeek(points);
  assert.ok(result);
  assert.equal(result.base, "preset:eco");
  assert.deepEqual(result.week.monday, [block(330, 480, 23)]);
  // Friday night runs on until Saturday 05:30, where the next point starts.
  assert.deepEqual(result.week.friday, [block(330, 480, 23), block(1320, 1440, 20)]);
  assert.deepEqual(result.week.saturday, [block(0, 330, 20), block(330, 480, 23)]);
  assertSame(points, result.week, result.base);
  assertSame(weekToPoints(result.week, result.base), result.week, result.base);
});

test("only temperatures: the lowest one is the base", () => {
  const points: Point[] = [
    { days: [0, 1, 2, 3, 4], time: "06:00", action: "temperature:21" },
    { days: [0, 1, 2, 3, 4], time: "22:00", action: "temperature:17" },
  ];
  const result = pointsToWeek(points);
  assert.ok(result);
  assert.equal(result.base, "temperature:17");
  assert.deepEqual(result.week.friday, [block(360, 1320, 21)]);
  assert.deepEqual(result.week.saturday, []);
  assertSame(points, result.week, result.base);
});

test("several presets cannot be drawn as blocks", () => {
  assert.equal(
    pointsToWeek([
      { days: [0], time: "06:00", action: "preset:comfort" },
      { days: [0], time: "22:00", action: "preset:eco" },
    ]),
    undefined,
  );
  assert.equal(pointsToWeek([]), undefined);
  // One action all week is a week without blocks.
  const always = pointsToWeek([{ days: [2], time: "10:00", action: "off" }]);
  assert.deepEqual(always, { week: emptyWeek(), base: "off" });
});

test("days with the same blocks are listed together", () => {
  const day = [block(360, 480, 21)];
  const groups = weekGroups(weekOf({ monday: day, tuesday: day, saturday: [block(480, 1380, 21)] }));
  assert.deepEqual(
    groups.map((group) => group.days),
    [[0, 1], [5]],
  );
});
