import { MathUtils, OrthographicCamera, PerspectiveCamera } from "three";
import { DISTANCE } from "./constants";
import { isFlat } from "./space";

const NEAR = DISTANCE / 2;
const FAR = DISTANCE * 2;

export type Camera = OrthographicCamera | PerspectiveCamera;

/** One unit is one pixel on the page, with either kind. */
export function createCamera(width: number, height: number): Camera {
  if (isFlat()) {
    return new OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      NEAR,
      FAR,
    );
  }

  const angle = 2 * Math.atan(height / 2 / DISTANCE);

  return new PerspectiveCamera(
    MathUtils.radToDeg(angle),
    width / height,
    NEAR,
    FAR,
  );
}
