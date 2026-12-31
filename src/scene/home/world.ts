import { type Group, Vector3 } from "three";
import { getPickedProgram } from "@/components/pickedProgram";
import { createBeads, getBeadColor, getBeadSize } from "../beads";
import { COLORS, SPEED, WORD_DEPTH } from "../constants";
import { addGround } from "../ground";
import { createPile, type Pile } from "../pile";
import { createTrack, layPipe } from "../pipe";
import { createGlass } from "../glass";
import { addCollars, addJoints, addTube } from "../plumbing";
import { type Pointer } from "../pointer";
import { type World } from "../runScene";
import { addSpheres, type Spheres } from "../spheres";
import { addStation, type Station } from "../stations";
import { addWord } from "../words";
import { type Layout, readLayout } from "./layout";
import { type Plan, planPipe } from "./plan";

const BEND = 2.6;
const PILE_SIZE = { phone: 62, desktop: 130 };
const PILE_GROWTH = 1.35;
const PILE_WAKES_UP = 400;
const PICK_SPEED = 9;
const PAST_THE_ENDS = 2000;

function addGrounds(group: Group, { sections, width }: Layout): void {
  const { hero, programs, about, quotes, team, end } = sections;

  addGround(group, hero, width, COLORS.royal);
  addGround(group, programs, width, COLORS.white);
  addGround(group, about, width, COLORS.blue);
  addGround(group, quotes, width, COLORS.cream);
  addGround(group, team, width, COLORS.light);
  addGround(group, end, width, COLORS.royal);

  // For when you scroll too far
  addGround(
    group,
    { top: 1 - PAST_THE_ENDS, height: PAST_THE_ENDS },
    width,
    COLORS.royal,
  );
  addGround(
    group,
    { top: end.bottom, height: PAST_THE_ENDS },
    width,
    COLORS.ink,
  );
}

/** Blue joints on white and cream, and white ones on the blues. */
function getCollarColor({ y }: Vector3, { sections }: Layout): string {
  const isOnWhite = [sections.programs, sections.quotes].some(
    ({ top, bottom }) => -y > top && -y < bottom,
  );

  return isOnWhite ? COLORS.royal : COLORS.white;
}

/** Draws the glass and the joints, and gives you the way through for the beads. */
function addPipes(group: Group, plan: Plan, layout: Layout) {
  const { radius } = plan;
  const lay = (points: Vector3[]) => layPipe(points, radius * BEND);
  const feed = lay(plan.feed);
  const branches = plan.branches.map(lay);
  const out = lay(plan.out);
  const drawn = [
    feed,
    branches[branches.length - 1],
    ...plan.extra.map(lay),
    out,
  ];
  const glass = createGlass();
  const rim = [out.path.getPoint(1), out.path.getPoint(0.99)] as const;

  drawn.forEach((pipe) => addTube(group, pipe, radius, glass));
  addCollars(
    group,
    [...drawn.flatMap(({ corners }) => corners), [...rim]],
    radius,
    (point) => getCollarColor(point, layout),
  );
  addJoints(group, plan.joints, radius);

  const start = createTrack(feed.path);
  const end = createTrack(out.path);
  const routes = branches.map(({ path }) => [start, createTrack(path), end]);

  return (branch: number) => routes[branch];
}

function addStations(group: Group, plan: Plan, layout: Layout): Station[] {
  const { width, isPhone, programs } = layout;

  return programs.map((word, index) =>
    addStation({
      group,
      word,
      valveAt: plan.valves[index],
      radius: plan.radius,
      front: plan.front,
      pageWidth: width,
      isPhone,
    }),
  );
}

function createEndPile({ radius, out }: Plan, layout: Layout): Pile {
  const { width, isPhone, sections } = layout;
  const size = getBeadSize(radius) * PILE_GROWTH;

  return createPile({
    count: isPhone ? PILE_SIZE.phone : PILE_SIZE.desktop,
    size,
    floor: size - sections.end.bottom,
    left: size - width / 2,
    right: width / 2 - size,
    spout: out[out.length - 1],
  });
}

export function buildHome(
  page: HTMLElement,
  group: Group,
  pointer: Pointer,
): World {
  const layout = readLayout(page);
  const plan = planPipe(layout);
  const { end } = layout.sections;
  const spot = new Vector3();

  addGrounds(group, layout);
  [layout.name, ...layout.values].forEach((word) => {
    addWord(group, word, WORD_DEPTH, layout.width);
  });

  const stations = addStations(group, plan, layout);
  const pile = createEndPile(plan, layout);
  const beads = createBeads({
    radius: plan.radius,
    getRoute: addPipes(group, plan, layout),
    getBranch: getPickedProgram,
    pointer,
    onFallOut: pile.drop,
  });
  const spheres = addSpheres(
    group,
    getBeadSize(plan.radius),
    beads.count + pile.balls.length,
  );

  const showPicked = (ease: number): void => {
    stations.forEach((station, index) => {
      station.show(index === getPickedProgram(), ease);
    });
  };

  const movePile = (seconds: number): void => {
    if (scrollY + innerHeight > end.top - PILE_WAKES_UP) {
      pile.step(seconds, pointer);
    }
  };

  const drawPile = (target: Spheres): void => {
    pile.balls.forEach(({ x, y }, index) => {
      target.add(
        spot.set(x, y, plan.front),
        PILE_GROWTH,
        getBeadColor(beads.count + index),
      );
    });
  };

  showPicked(1);

  return {
    update: (seconds, flow, view) => {
      movePile(seconds);
      beads.move(SPEED * flow * seconds);
      spheres.start(view);
      beads.draw(spheres);
      drawPile(spheres);
      spheres.finish();
      // It still has to change when nothing's allowed to move
      showPicked(seconds === 0 ? 1 : 1 - Math.exp(-seconds * PICK_SPEED));
    },
  };
}
