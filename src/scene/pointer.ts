const FAR_AWAY = 1e6;
const SMOOTHING = 3;

/** Where the mouse is in the scene, and how fast it's going. */
export interface Pointer {
  x: number;
  y: number;
  speed: number;
  stop: () => void;
}

interface Last {
  x: number;
  y: number;
  time: number;
}

export function watchPointer(): Pointer {
  const page = document.documentElement;
  const controls = new AbortController();
  const { signal } = controls;
  const pointer: Pointer = {
    x: 0,
    y: FAR_AWAY,
    speed: 0,
    stop: () => controls.abort(),
  };
  let last: Last | null = null;

  const getSpeed = (now: Last): number => {
    if (!last) {
      return 0;
    }

    const seconds = Math.max(now.time - last.time, 8) / 1000;

    return Math.hypot(now.x - last.x, now.y - last.y) / seconds / SMOOTHING;
  };

  addEventListener(
    "pointermove",
    ({ clientX, clientY, timeStamp }) => {
      const now = { x: clientX, y: clientY, time: timeStamp };

      pointer.speed = Math.max(pointer.speed, getSpeed(now));
      pointer.x = clientX - page.clientWidth / 2;
      pointer.y = -clientY - scrollY;
      last = now;
    },
    { signal },
  );

  const forget = (): void => {
    pointer.y = FAR_AWAY;
    last = null;
  };

  page.addEventListener("pointerleave", forget, { signal });
  addEventListener("pointercancel", forget, { signal });

  return pointer;
}
