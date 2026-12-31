import { type WebGLRenderer } from "three";

const SHARPEST = 2;
const LEAST = 1;
const STEP = 0.8;
const FRAMES = 30;
const SLOW = 1 / 50;

/** Big screens have way more pixels than you'd notice here, so this is the most it draws. */
const MOST_PIXELS = 4_000_000;

/** Draws fewer pixels when the computer can't keep up. */
export function createQuality(renderer: WebGLRenderer) {
  const { clientWidth, clientHeight } = renderer.domElement;
  const affordable = Math.sqrt(MOST_PIXELS / (clientWidth * clientHeight));
  let ratio = Math.min(devicePixelRatio, SHARPEST, Math.max(affordable, LEAST));
  let frames = 0;
  let time = 0;

  renderer.setPixelRatio(ratio);

  return (seconds: number): void => {
    frames += 1;
    time += seconds;

    if (frames < FRAMES) {
      return;
    }

    if (time / frames > SLOW && ratio > LEAST) {
      ratio = Math.max(ratio * STEP, LEAST);
      renderer.setPixelRatio(ratio);
    }

    frames = 0;
    time = 0;
  };
}
