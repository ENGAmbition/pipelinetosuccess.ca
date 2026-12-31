import { type Group, MathUtils } from "three";
import { createBeads, getBeadSize } from "../beads";
import { COLORS, PHONE, SPEED } from "../constants";
import { addGround } from "../ground";
import { type Corner, createTrack, layPipe } from "../pipe";
import { createGlass } from "../glass";
import { addCollars, addTube } from "../plumbing";
import { type Pointer } from "../pointer";
import { runScene, type StopScene, type World } from "../runScene";
import { createPlacer, type Placer } from "../space";
import { addSpheres } from "../spheres";

const FRONT = 60;
const JOINT_EVERY = 330;
const OFF_SCREEN = 200;
const FROM_THE_BOTTOM = 1.9;

/** Two points close together, which is all a joint on a straight pipe needs. */
function planJoints(width: number, y: number, at: Placer): Corner[] {
  const count = Math.max(2, Math.round(width / JOINT_EVERY));

  return Array.from({ length: count }, (_, index) => {
    const x = ((index + 0.5) * width) / count;

    return [at(x, y), at(x + 1, y)];
  });
}

/** One pipe along the bottom of the header, under the title. */
function buildHeader(
  header: HTMLElement,
  group: Group,
  pointer: Pointer,
): World {
  const { clientWidth: width, clientHeight: height } = header;
  const isPhone = innerWidth <= PHONE;
  const radius = isPhone ? 13 : MathUtils.clamp(width * 0.018, 18, 26);
  const at = createPlacer(width, FRONT);
  const y = height - radius * FROM_THE_BOTTOM;
  const start = at(-OFF_SCREEN, y);
  const end = at(width + OFF_SCREEN, y);
  const pipe = layPipe([start, end], radius);
  const track = createTrack(pipe.path);

  addGround(group, { top: 0, height }, width, COLORS.royal);
  addTube(group, pipe, radius, createGlass());
  addCollars(group, planJoints(width, y, at), radius, () => COLORS.white);

  const beads = createBeads({
    radius,
    getRoute: () => [track],
    getBranch: () => 0,
    pointer,
  });

  const spheres = addSpheres(group, getBeadSize(radius), beads.count);

  return {
    update: (seconds, flow, view) => {
      beads.move(SPEED * flow * seconds);
      spheres.start(view);
      beads.draw(spheres);
      spheres.finish();
    },
  };
}

export async function startHeader(
  canvas: HTMLCanvasElement,
): Promise<StopScene> {
  const header = canvas.parentElement;

  if (!header) {
    throw new Error("The pipe needs a header around it");
  }

  return runScene({
    canvas,
    watched: header,
    build: (group, pointer) => buildHeader(header, group, pointer),
    placeCanvas: () => 0,
    onReady: () => {
      canvas.dataset.live = "";
    },
  });
}
