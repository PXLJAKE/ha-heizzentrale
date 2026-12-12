import assert from "node:assert/strict";
import { test } from "node:test";

import { groupRooms } from "../src/parts";

const circuits = [
  { id: "dg", name: "Dachgeschoss" },
  { id: "eg", name: "Erdgeschoss" },
];

test("rooms are listed below their circuit, by name", () => {
  const groups = groupRooms(
    circuits,
    [
      { id: "1", name: "Schlafzimmer", circuit: "dg" },
      { id: "2", name: "Küche", circuit: "eg" },
      { id: "3", name: "Bad", circuit: "dg" },
    ],
    "de",
  );
  assert.deepEqual(
    groups.map((group) => [group.circuit?.id, group.rooms.map((room) => room.name)]),
    [
      ["dg", ["Bad", "Schlafzimmer"]],
      ["eg", ["Küche"]],
    ],
  );
});

test("a circuit without rooms keeps its empty group", () => {
  const groups = groupRooms(circuits, [{ id: "1", name: "Bad", circuit: "dg" }]);
  assert.deepEqual(groups[1].rooms, []);
});

test("rooms without a circuit or with a deleted one are not lost", () => {
  const groups = groupRooms(circuits, [
    { id: "1", name: "Werkstatt", circuit: null },
    { id: "2", name: "Abstellraum", circuit: "gone" },
    { id: "3", name: "Bad", circuit: "dg" },
  ]);
  assert.equal(groups.length, 3);
  assert.equal(groups[2].circuit, undefined);
  assert.deepEqual(
    groups[2].rooms.map((room) => room.name),
    ["Abstellraum", "Werkstatt"],
  );
});

test("no extra group when every room has a circuit", () => {
  assert.equal(groupRooms(circuits, []).length, 2);
});
