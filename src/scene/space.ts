import { Vector3 } from "three";
import { DISTANCE, PHONE } from "./constants";

/** Phones don't get perspective, because it makes the big letters drift when you scroll. */
export function isFlat(): boolean {
  return innerWidth <= PHONE;
}

/** Things closer to you look bigger, so they're made a bit smaller to line up with the page. */
export function getShrink(depth: number): number {
  return isFlat() ? 1 : (DISTANCE - depth) / DISTANCE;
}

export type Placer = (x: number, y: number, z?: number) => Vector3;

/** Turns a spot on the page into a spot in the scene. */
export function createPlacer(width: number, front: number): Placer {
  return (x, y, z = front) =>
    new Vector3((x - width / 2) * getShrink(z), -y, z);
}
