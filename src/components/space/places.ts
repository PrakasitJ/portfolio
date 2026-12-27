// Where each page sits in space: x to the right, y down, z forward.
export type Place = { x: number; y: number; z: number };

const HOME: Place = { x: 0, y: 0, z: 0 };

const PLACES: Record<string, Place> = {
  "/": HOME,
  "/about": { x: -1, y: 0, z: 0 },
  "/showcase": { x: 1, y: 0, z: 0 },
  "/showcase/national-telecom": { x: 1, y: 0, z: 1 },
  "/contact": { x: 0, y: 1, z: 0 },
};

export const isPlace = (path: string) => Object.hasOwn(PLACES, path);
export const placeOf = (path: string) => PLACES[path] ?? HOME;
