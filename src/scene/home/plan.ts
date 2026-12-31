import { MathUtils, type Vector3 } from "three";
import { COLLAR, WORD_DEPTH } from "../constants";
import { createPlacer, type Placer } from "../space";
import { type Layout } from "./layout";

const WORD_GAP = 10;
const VALUE_GAP = 45;
const OFF_SCREEN = -260;

/** Every corner the pipe goes through. */
export interface Plan {
  radius: number;
  /** How far in front of the page the pipe is, when it isn't behind a word. */
  front: number;
  /** From the top of the page to where it splits. */
  feed: Vector3[];
  /** One for each program. */
  branches: Vector3[][];
  /** From where they join back up to the end. */
  out: Vector3[];
  /** The parts of the branches that aren't in the last one, so nothing gets drawn twice. */
  extra: Vector3[][];
  joints: Vector3[];
  valves: Vector3[];
}

function getRadius({ width, isPhone }: Layout): number {
  return isPhone ? 13 : MathUtils.clamp(width * 0.022, 20, 34);
}

/** On phones there's only room for the pipe to go around the name once. */
function planFeed(
  { width, isPhone, name }: Layout,
  at: Placer,
  behind: number,
  end: Vector3[],
  right: number,
): Vector3[] {
  const gap = isPhone ? 40 : 58;
  const below = name.box.bottom + gap;
  const above = name.box.top - gap * 0.62;

  if (isPhone) {
    return [
      at(width * 0.53, OFF_SCREEN),
      at(width * 0.53, above),
      at(width * 0.17, above),
      at(width * 0.17, below),
      at(right, below),
      ...end,
    ];
  }

  return [
    at(width * 0.21, OFF_SCREEN),
    at(width * 0.21, below),
    at(width * 0.55, below, behind),
    at(width * 0.55, above, behind),
    at(right, above),
    ...end,
  ];
}

function planOut(
  { width, isPhone, values, sections }: Layout,
  at: Placer,
  behind: number,
  start: Vector3,
  right: number,
): Vector3[] {
  const [first, second, third] = values.map(
    ({ box }) => box.bottom + VALUE_GAP,
  );
  const { quotes, end } = sections;
  const middle = width / 2;
  const spout = isPhone ? right : width * 0.75;

  // Down the middle, between the two columns
  const acrossPage = [
    at(right, quotes.top),
    at(middle, quotes.top),
    at(middle, end.top),
    at(spout, end.top),
  ];

  return [
    start,
    at(right, first),
    at(width * 0.3, first, behind),
    at(width * 0.3, second, behind),
    at(width * 0.55, second),
    at(width * 0.55, third),
    at(right, third),
    ...(isPhone ? [] : acrossPage),
    at(spout, end.top + (isPhone ? 260 : 210)),
  ];
}

export function planPipe(layout: Layout): Plan {
  const { width, isPhone, picks, picker } = layout;
  const radius = getRadius(layout);
  const reach = radius * COLLAR + WORD_GAP;
  const front = WORD_DEPTH + reach;
  const behind = WORD_DEPTH - reach;
  const at = createPlacer(width, front);
  const columns = picks.map((pick) => pick.left + pick.width / 2);
  const [left, middle, right] = columns;
  const split = picker.top - (isPhone ? 46 : 66);
  const merge = picker.bottom + (isPhone ? 30 : 40);
  const start = at(right, split - (isPhone ? 60 : 90));
  const finish = at(right, merge + (isPhone ? 50 : 90));

  const planBranch = (x: number): Vector3[] => [
    start,
    at(right, split),
    at(x, split),
    at(x, merge),
    at(right, merge),
    finish,
  ];

  return {
    radius,
    front,
    feed: planFeed(layout, at, behind, [start], right),
    branches: [planBranch(left), planBranch(middle), [start, finish]],
    out: planOut(layout, at, behind, finish, right),
    extra: [
      [at(right, split), at(left, split), at(left, merge), at(right, merge)],
      [at(middle, split), at(middle, merge)],
    ],
    joints: [middle, right].flatMap((x) => [at(x, split), at(x, merge)]),
    valves: columns.map((x) =>
      at(x, split + (isPhone ? 92 : 145), front + radius * 1.5),
    ),
  };
}
