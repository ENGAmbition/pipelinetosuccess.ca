import {
  CubicBezierCurve3,
  type Curve,
  CurvePath,
  LineCurve3,
  MathUtils,
  type Vector3,
} from "three";

const SAMPLE = 5;
const ROUNDNESS = 0.55;

/** Where a joint goes, and a spot further along to point it at. */
export type Corner = [point: Vector3, toward: Vector3];

export interface Pipe {
  path: CurvePath<Vector3>;
  corners: Corner[];
}

/** Evenly spaced points, so beads can look up where they are. */
export interface Track {
  length: number;
  points: Vector3[];
}

/** Straight runs with round corners, like a real pipe. */
export function layPipe(points: Vector3[], radius: number): Pipe {
  const path = new CurvePath<Vector3>();
  const corners: Corner[] = [];
  let from = points[0].clone();

  for (let index = 1; index < points.length - 1; index++) {
    const corner = points[index];
    const before = points[index - 1].clone().sub(corner);
    const after = points[index + 1].clone().sub(corner);
    const bend = Math.min(radius, before.length() / 2, after.length() / 2);
    const start = corner.clone().add(before.setLength(bend));
    const end = corner.clone().add(after.setLength(bend));

    path.add(new LineCurve3(from, start));
    path.add(
      new CubicBezierCurve3(
        start,
        start.clone().lerp(corner, ROUNDNESS),
        end.clone().lerp(corner, ROUNDNESS),
        end,
      ),
    );
    corners.push([start, corner], [end, corner]);
    from = end;
  }

  path.add(new LineCurve3(from, points[points.length - 1].clone()));

  return { path, corners };
}

export function createTrack(path: Curve<Vector3>): Track {
  const length = path.getLength();

  return { length, points: path.getSpacedPoints(Math.ceil(length / SAMPLE)) };
}

export function readTrack(
  { length, points }: Track,
  along: number,
  target: Vector3,
): Vector3 {
  const place = MathUtils.clamp(along / length, 0, 1) * (points.length - 1);
  const index = Math.min(Math.floor(place), points.length - 2);

  return target.lerpVectors(points[index], points[index + 1], place - index);
}
