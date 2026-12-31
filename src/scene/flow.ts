import { type Pointer } from "./pointer";

const SCROLL = { slowness: 420, most: 5 };
const MOUSE = { slowness: 500, most: 2.5 };

/** Scrolling and moving your mouse both make the beads go faster. */
export function createFlow(pointer: Pointer) {
  let flow = 1;
  let lastScroll = scrollY;

  return (seconds: number): number => {
    const scrolled = Math.abs(scrollY - lastScroll) / Math.max(seconds, 0.008);
    const wanted =
      1 +
      Math.min(scrolled / SCROLL.slowness, SCROLL.most) +
      Math.min(pointer.speed / MOUSE.slowness, MOUSE.most);

    lastScroll = scrollY;
    pointer.speed *= Math.exp(-seconds * 5);
    flow += (wanted - flow) * (1 - Math.exp(-seconds * 4));

    return flow;
  };
}
