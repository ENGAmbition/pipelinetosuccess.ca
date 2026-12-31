import { Color, Vector3 } from "three";
import { COLORS } from "./constants";
import { readTrack, type Track } from "./pipe";
import { type Pointer } from "./pointer";
import { type Spheres } from "./spheres";

const BEAD_COLORS = [
  COLORS.white,
  COLORS.gold,
  COLORS.light,
  COLORS.ink,
  COLORS.gold,
  COLORS.blue,
].map((color) => new Color(color));
const BEAD_SIZE = 0.6;
const SPACING = 3.6;
const GROWTH = 0.42;
const REACH = 7;

/** The tracks a bead goes through, one after another. */
export type Route = Track[];

interface Bead {
  stage: number;
  along: number;
  /** Goes from 0 to 1 when it shows up. */
  size: number;
  color: Color;
}

interface BeadOptions {
  radius: number;
  routes: Route[];
  /** Which one of the routes they're going through right now. */
  getPicked: () => number;
  pointer: Pointer;
  onFallOut?: () => void;
}

export interface Beads {
  /** How many there are when the longest route is full. */
  most: number;
  /** `ease` is how much closer new ones get to their full size. */
  move: (distance: number, ease: number) => void;
  draw: (spheres: Spheres) => void;
}

export function getBeadSize(radius: number): number {
  return radius * BEAD_SIZE;
}

export function getBeadColor(index: number): Color {
  return BEAD_COLORS[(index * 7 + (index % 5)) % BEAD_COLORS.length];
}

function countBeads(route: Route, spacing: number): number {
  const total = route.reduce((sum, { length }) => sum + length, 0);

  return Math.floor(total / spacing);
}

function fillRoute(route: Route, spacing: number): Bead[] {
  return Array.from({ length: countBeads(route, spacing) }, (_, index) => ({
    stage: 0,
    along: index * spacing + ((index * 37) % 11),
    size: 1,
    color: getBeadColor(index),
  }));
}

/** The beads that are in the pipe. */
export function createBeads({
  radius,
  routes,
  getPicked,
  pointer,
  onFallOut,
}: BeadOptions): Beads {
  const spacing = radius * SPACING;
  const spot = new Vector3();
  let route = routes[getPicked()];
  let beads = fillRoute(route, spacing);

  /** Moves a bead on to the next track once it's at the end of this one. */
  const settle = (bead: Bead): void => {
    const { length } = route[bead.stage];

    if (bead.along <= length) {
      return;
    }

    bead.along -= length;
    bead.stage += 1;

    if (bead.stage === route.length) {
      bead.stage = 0;
      onFallOut?.();
    }

    settle(bead);
  };

  /** Spreads new beads out between the last one before the split and the first one after it. */
  const fillBranch = (before: Bead[], after: Bead[]): Bead[] => {
    const [feed, branch] = route;
    const last = Math.max(0, ...before.map(({ along }) => along));
    const first = Math.min(spacing, ...after.map(({ along }) => along));
    const gap = feed.length - last + branch.length + first;
    const spaces = Math.max(1, Math.round(gap / spacing));

    return Array.from({ length: spaces - 1 }, (_, index) => {
      const bead = {
        stage: 0,
        along: last + ((index + 1) * gap) / spaces,
        size: 0,
        color: getBeadColor(index),
      };

      settle(bead);

      return bead;
    });
  };

  /** Puts beads in the new branch right away, so you don't have to wait for them to get there. */
  const switchRoute = (next: Route): void => {
    const before = beads.filter(({ stage }) => stage === 0);
    const after = beads.filter(({ stage }) => stage === next.length - 1);

    route = next;
    beads = [...before, ...fillBranch(before, after), ...after];
  };

  /** The ones next to your mouse grow a bit. */
  const getScale = ({ x, y }: Vector3): number => {
    const distance = Math.hypot(x - pointer.x, y - pointer.y);

    return 1 + GROWTH * Math.max(0, 1 - distance / (radius * REACH));
  };

  return {
    most: Math.max(...routes.map((each) => countBeads(each, spacing))),
    move: (distance, ease) => {
      const next = routes[getPicked()];

      if (next !== route) {
        switchRoute(next);
      }

      beads.forEach((bead) => {
        bead.along += distance;
        bead.size += (1 - bead.size) * ease;
        settle(bead);
      });
    },
    draw: (spheres) => {
      beads.forEach(({ stage, along, size, color }) => {
        readTrack(route[stage], along, spot);
        spheres.add(spot, getScale(spot) * size, color);
      });
    },
  };
}
