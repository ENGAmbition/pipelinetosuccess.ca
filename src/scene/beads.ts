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
export type GetRoute = (branch: number) => Track[];

interface Bead {
  stage: number;
  along: number;
  branch: number;
}

interface BeadOptions {
  radius: number;
  getRoute: GetRoute;
  getBranch: () => number;
  pointer: Pointer;
  onFallOut?: () => void;
}

export interface Beads {
  count: number;
  move: (distance: number) => void;
  draw: (spheres: Spheres) => void;
}

export function getBeadSize(radius: number): number {
  return radius * BEAD_SIZE;
}

export function getBeadColor(index: number): Color {
  return BEAD_COLORS[(index * 7 + (index % 5)) % BEAD_COLORS.length];
}

function fillPipe(getRoute: GetRoute, branch: number, spacing: number): Bead[] {
  const total = getRoute(branch).reduce((sum, { length }) => sum + length, 0);

  return Array.from({ length: Math.floor(total / spacing) }, (_, index) => ({
    stage: 0,
    along: index * spacing + ((index * 37) % 11),
    branch,
  }));
}

/** The beads that are in the pipe. */
export function createBeads({
  radius,
  getRoute,
  getBranch,
  pointer,
  onFallOut,
}: BeadOptions): Beads {
  const beads = fillPipe(getRoute, getBranch(), radius * SPACING);
  const spot = new Vector3();

  /** Moves a bead on to the next track once it's at the end of this one. */
  const settle = (bead: Bead): void => {
    const route = getRoute(bead.branch);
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

    if (bead.stage <= 1) {
      bead.branch = getBranch();
    }

    settle(bead);
  };

  /** The ones next to your mouse grow a bit. */
  const getScale = ({ x, y }: Vector3): number => {
    const distance = Math.hypot(x - pointer.x, y - pointer.y);

    return 1 + GROWTH * Math.max(0, 1 - distance / (radius * REACH));
  };

  return {
    count: beads.length,
    move: (distance) => {
      beads.forEach((bead) => {
        bead.along += distance;
        settle(bead);
      });
    },
    draw: (spheres) => {
      beads.forEach(({ branch, stage, along }, index) => {
        readTrack(getRoute(branch)[stage], along, spot);
        spheres.add(spot, getScale(spot), getBeadColor(index));
      });
    },
  };
}
