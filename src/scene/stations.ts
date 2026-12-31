import {
  Color,
  CylinderGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
  type Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { COLORS } from "./constants";
import { addShadow } from "./plumbing";
import { getShrink } from "./space";
import { addWord, type PlacedWord } from "./words";

/** The name takes up 80% of the box, the same as .picker .word in the CSS. */
const SIDE_PADDING = 0.125;
const TOP_PADDING = 0.3;
const OPEN_TURN = Math.PI / 4;

const BLUE = new Color(COLORS.blue);
const YELLOW = new Color(COLORS.yellow);
const NAVY = new Color(COLORS.navy);
const WHITE = new Color(COLORS.white);

/** One of the boxes with a program's name on it. */
export interface Station {
  show: (isPicked: boolean, ease: number) => void;
}

interface StationOptions {
  group: Group;
  word: PlacedWord;
  valveAt: Vector3;
  radius: number;
  /** How far in front of the page the pipe is. */
  front: number;
  pageWidth: number;
  isPhone: boolean;
}

function addBox({ group, word, radius, front, pageWidth }: StationOptions) {
  const { left, top, width, height } = word.box;
  const depth = radius * 2 + 28;
  const face = front + depth / 2;
  const shrink = getShrink(face);
  const geometry = new RoundedBoxGeometry(
    width * (1 + SIDE_PADDING * 2) * shrink,
    height * (1 + TOP_PADDING * 2) * shrink,
    depth,
    6,
    radius * 0.7,
  );
  const box = new Mesh(
    geometry,
    new MeshStandardMaterial({
      color: COLORS.blue,
      roughness: 0.6,
      envMapIntensity: 0.32,
    }),
  );

  box.position.set(
    (left + width / 2 - pageWidth / 2) * shrink,
    -top - height / 2,
    front,
  );
  group.add(box);
  addShadow(group, geometry, radius, box.position);

  return { box, name: addWord(group, word, face + 1.5, pageWidth) };
}

/** The wheel that turns when you open or close that branch. */
function addValve({ group, valveAt, radius, isPhone }: StationOptions): Group {
  const size = radius * (isPhone ? 1.9 : 1.75);
  const valve = new Group();
  const material = new MeshStandardMaterial({
    color: COLORS.red,
    roughness: 0.32,
  });
  const spokeShape = new CylinderGeometry(size * 0.11, size * 0.11, size * 2);

  valve.add(
    new Mesh(new TorusGeometry(size, size * 0.17, 16, 48), material),
    new Mesh(new SphereGeometry(size * 0.3, 24, 16), material),
  );

  [0, Math.PI / 2].forEach((angle) => {
    const spoke = new Mesh(spokeShape, material);

    spoke.rotation.z = angle;
    valve.add(spoke);
  });
  valve.position.copy(valveAt);
  group.add(valve);

  return valve;
}

export function addStation(options: StationOptions): Station {
  const { box, name } = addBox(options);
  const valve = addValve(options);

  return {
    show: (isPicked, ease) => {
      const angle = isPicked ? OPEN_TURN : 0;

      valve.rotation.z = MathUtils.lerp(valve.rotation.z, angle, ease);
      box.material.color.lerp(isPicked ? YELLOW : BLUE, ease);
      name.material.color.lerp(isPicked ? NAVY : WHITE, ease);
    },
  };
}
