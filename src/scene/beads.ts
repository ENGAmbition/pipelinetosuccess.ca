import {
  Color,
  type Group,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  Vector3,
} from "three";
import { COLORS } from "./constants";
import { readTrack, type Track } from "./pipe";
import { type Pointer } from "./pointer";

const BEAD_COLORS = [
  COLORS.white,
  COLORS.yellow,
  COLORS.red,
  COLORS.navy,
  COLORS.yellow,
  COLORS.sky,
];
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
  group: Group;
  radius: number;
  getRoute: GetRoute;
  getBranch: () => number;
  pointer: Pointer;
  /** Beads that aren't in the pipe. Something else moves those. */
  loose?: number;
  onFallOut?: () => void;
}

export interface Beads {
  move: (distance: number) => void;
  placeLoose: (index: number, position: Vector3, scale: number) => void;
}

export function getBeadSize(radius: number): number {
  return radius * BEAD_SIZE;
}

function getColor(index: number): string {
  return BEAD_COLORS[(index * 7 + (index % 5)) % BEAD_COLORS.length];
}

function createBeads(getRoute: GetRoute, branch: number, spacing: number) {
  const total = getRoute(branch).reduce((sum, { length }) => sum + length, 0);

  return Array.from(
    { length: Math.floor(total / spacing) },
    (_, index): Bead => ({
      stage: 0,
      along: index * spacing + ((index * 37) % 11),
      branch,
    }),
  );
}

export function addBeads({
  group,
  radius,
  getRoute,
  getBranch,
  pointer,
  loose = 0,
  onFallOut,
}: BeadOptions): Beads {
  const beads = createBeads(getRoute, getBranch(), radius * SPACING);
  const mesh = new InstancedMesh(
    new SphereGeometry(getBeadSize(radius), 24, 16),
    new MeshStandardMaterial({ roughness: 0.3 }),
    beads.length + loose,
  );
  const color = new Color();
  const spot = new Vector3();
  const holder = new Object3D();

  for (let index = 0; index < mesh.count; index++) {
    mesh.setColorAt(index, color.set(getColor(index)));
  }

  mesh.frustumCulled = false;
  group.add(mesh);

  const place = (index: number, position: Vector3, scale: number): void => {
    holder.position.copy(position);
    holder.scale.setScalar(scale);
    holder.updateMatrix();
    mesh.setMatrixAt(index, holder.matrix);
  };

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
    move: (distance) => {
      beads.forEach((bead, index) => {
        bead.along += distance;
        settle(bead);
        readTrack(getRoute(bead.branch)[bead.stage], bead.along, spot);
        place(index, spot, getScale(spot));
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
    placeLoose: (index, position, scale) => {
      place(beads.length + index, position, scale);
    },
  };
}
