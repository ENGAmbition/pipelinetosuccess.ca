import { type WebGLRenderer } from "three";

const SHARPEST = 2;
const LEAST = 1;
const STEP = 0.8;
const FRAMES = 30;
const SLOW = 1 / 50;

/** Fewer pixels have to make it at least this much faster to be worth it. */
const WORTH_IT = 0.9;

/** Big screens have way more pixels than you'd notice here, so this is the most it draws. */
const MOST_PIXELS = 4_000_000;

/**
 * Draws fewer pixels when the computer can't keep up. Phones that are saving battery only do
 * 30 frames a second no matter what, so if fewer pixels didn't help, it goes back.
 */
export function createQuality(renderer: WebGLRenderer) {
  const { clientWidth, clientHeight } = renderer.domElement;
  const affordable = Math.sqrt(MOST_PIXELS / (clientWidth * clientHeight));
  let ratio = Math.min(devicePixelRatio, SHARPEST, Math.max(affordable, LEAST));
  let sharper = ratio;
  let slowest = Infinity;
  let isDone = false;
  // The first ones are always slow, so they don't count
  let frames = -FRAMES;
  let time = 0;

  const apply = (next: number): void => {
    ratio = next;
    renderer.setPixelRatio(ratio);
  };

  const decide = (average: number): void => {
    if (average > slowest * WORTH_IT) {
      apply(sharper);
      isDone = true;
    } else if (average > SLOW && ratio > LEAST) {
      slowest = average;
      sharper = ratio;
      apply(Math.max(ratio * STEP, LEAST));
    } else {
      slowest = Infinity;
    }
  };

  apply(ratio);

  /** Call it before you draw, because changing the size wipes the canvas. */
  return (seconds: number): void => {
    if (isDone) {
      return;
    }

    frames += 1;
    time = frames > 0 ? time + seconds : 0;

    if (frames < FRAMES) {
      return;
    }

    decide(time / frames);
    frames = 0;
    time = 0;
  };
}
