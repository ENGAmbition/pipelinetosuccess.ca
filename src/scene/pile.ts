import { MathUtils, type Vector3 } from "three";
import { SPEED } from "./constants";
import { type Pointer } from "./pointer";

const GRAVITY = 1500;
const ROUNDS = 6;
const PUSH = 90;
const BOUNCE = 0.62;
const DROP_SPREAD = 160;
const ROW = 7;

interface Ball {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface PileOptions {
  count: number;
  size: number;
  floor: number;
  left: number;
  right: number;
  spout: Vector3;
}

export interface Pile {
  balls: Ball[];
  drop: () => void;
  step: (seconds: number, pointer: Pointer) => void;
}

/** Pushes two balls apart if they're touching. */
function separate(first: Ball, second: Ball, size: number): void {
  const dx = second.x - first.x;
  const dy = second.y - first.y;
  const distance = Math.hypot(dx, dy) || 0.01;
  const push = size - distance / 2;

  if (push <= 0) {
    return;
  }

  const nx = dx / distance;
  const ny = dy / distance;
  const closing = (second.vx - first.vx) * nx + (second.vy - first.vy) * ny;

  first.x -= nx * push;
  first.y -= ny * push;
  second.x += nx * push;
  second.y += ny * push;

  if (closing < 0) {
    const bounce = closing * BOUNCE;

    first.vx += nx * bounce;
    first.vy += ny * bounce;
    second.vx -= nx * bounce;
    second.vy -= ny * bounce;
  }
}

function pushAway(ball: Ball, { x, y }: Pointer, reach: number): void {
  const dx = ball.x - x;
  const dy = ball.y - y;
  const distance = Math.hypot(dx, dy) || 1;

  if (distance < reach) {
    ball.vx += (dx / distance) * PUSH;
    ball.vy += (dy / distance) * PUSH;
  }
}

/** The beads that already fell out of the pipe. */
export function createPile({
  count,
  size,
  floor,
  left,
  right,
  spout,
}: PileOptions): Pile {
  const balls = Array.from({ length: count }, (_, index): Ball => ({
    x: left + ((index * 97) % Math.max(1, right - left)),
    y: floor + (index % ROW) * size * 2.2,
    vx: 0,
    vy: 0,
  }));
  let next = 0;

  const fall = (ball: Ball, seconds: number): void => {
    ball.vy -= GRAVITY * seconds;
    ball.vx *= 0.99;
    ball.x += ball.vx * seconds;
    ball.y += ball.vy * seconds;
  };

  const keepInside = (ball: Ball): void => {
    if (ball.y < floor) {
      ball.y = floor;
      ball.vy = Math.abs(ball.vy) > 60 ? Math.abs(ball.vy) * 0.35 : 0;
      ball.vx *= 0.94;
    }

    if (ball.x < left || ball.x > right) {
      ball.x = MathUtils.clamp(ball.x, left, right);
      ball.vx *= -0.4;
    }
  };

  const separateAll = (): void => {
    for (let first = 0; first < balls.length; first++) {
      for (let second = first + 1; second < balls.length; second++) {
        separate(balls[first], balls[second], size);
      }
    }
  };

  return {
    balls,
    drop: () => {
      Object.assign(balls[next], {
        x: spout.x,
        y: spout.y - size,
        vx: (Math.random() - 0.5) * DROP_SPREAD,
        vy: -SPEED,
      });
      next = (next + 1) % balls.length;
    },
    step: (seconds, pointer) => {
      balls.forEach((ball) => {
        pushAway(ball, pointer, size * 5);
        fall(ball, seconds);
      });

      for (let round = 0; round < ROUNDS; round++) {
        separateAll();
        balls.forEach(keepInside);
      }
    },
  };
}
