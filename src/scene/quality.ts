import { type WebGLRenderer } from "three";

const SHARPEST = 2;
const LEAST = 0.75;
const STEP = 0.8;
const FRAMES = 40;
const SLOW = 1 / 40;

/** Draws fewer pixels when the computer can't keep up. */
export function createQuality(renderer: WebGLRenderer) {
  let ratio = Math.min(devicePixelRatio, SHARPEST);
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
