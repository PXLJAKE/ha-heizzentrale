/** Sorts the rooms of a plant below the circuit they hang on. */

export interface PartRoom {
  id: string;
  name: string;
  circuit?: string | null;
}

export interface PartCircuit {
  id: string;
  name: string;
}

export interface CircuitGroup<C extends PartCircuit, R extends PartRoom> {
  /** Undefined for the rooms that hang on no (known) circuit. */
  circuit?: C;
  rooms: R[];
}

/**
 * One group per circuit, in the order of the plant, each with its rooms by
 * name. Rooms without a circuit, or with one that no longer exists, come last
 * in a group of their own, so no room can disappear from the list.
 */
export function groupRooms<C extends PartCircuit, R extends PartRoom>(
  circuits: C[],
  rooms: R[],
  language?: string,
): CircuitGroup<C, R>[] {
  const byName = (a: R, b: R) =>
    a.name.localeCompare(b.name, language, {
      numeric: true,
      sensitivity: "base",
    });
  const known = new Set(circuits.map((circuit) => circuit.id));
  const groups: CircuitGroup<C, R>[] = circuits.map((circuit) => ({
    circuit,
    rooms: rooms.filter((room) => room.circuit === circuit.id).sort(byName),
  }));
  const loose = rooms.filter((room) => !room.circuit || !known.has(room.circuit)).sort(byName);
  if (loose.length) groups.push({ rooms: loose });
  return groups;
}
