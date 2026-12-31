import {
  type BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  type Group,
  InstancedMesh,
  LessDepth,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { COLLAR, COLORS } from "./constants";
import { type Corner, type Pipe } from "./pipe";

const TUBE_STEP = 9;
const TUBE_SIDES = 28;
const SHADOW_DEPTH = 3;
const PLASTIC = { roughness: 0.45, envMapIntensity: 0.7 };

export function createGlass(radius: number): MeshPhysicalMaterial {
  return new MeshPhysicalMaterial({
    color: COLORS.white,
    transmission: 1,
    thickness: radius * 0.5,
    ior: 1.22,
    roughness: 0.02,
    envMapIntensity: 1.1,
    attenuationColor: new Color("#8fc1ff"),
    attenuationDistance: radius * 5,
  });
}

/** Flattens a shape onto the page, a bit down and to the right. */
export function addShadow(
  group: Group,
  geometry: BufferGeometry,
  radius: number,
  offset = new Vector3(),
): void {
  const flat = geometry.clone();
  const { position } = flat.attributes;

  for (let index = 0; index < position.count; index++) {
    position.setXYZ(
      index,
      position.getX(index) + offset.x + radius * 0.7,
      position.getY(index) + offset.y - radius * 0.9,
      SHADOW_DEPTH,
    );
  }

  const material = new MeshBasicMaterial({
    color: COLORS.navy,
    transparent: true,
    opacity: 0.2,
    // Where shadows cross, only the first one shows
    depthFunc: LessDepth,
    side: DoubleSide,
  });

  group.add(new Mesh(flat, material));
}

export function addTube(
  group: Group,
  { path }: Pipe,
  radius: number,
  glass: MeshPhysicalMaterial,
): void {
  const steps = Math.ceil(path.getLength() / TUBE_STEP);
  const geometry = new TubeGeometry(path, steps, radius, TUBE_SIDES);

  group.add(new Mesh(geometry, glass));
  addShadow(group, geometry, radius);
}

export function addCollars(
  group: Group,
  corners: Corner[],
  radius: number,
  getColor: (point: Vector3) => string,
): void {
  const wide = radius * COLLAR;
  const collars = new InstancedMesh(
    new CylinderGeometry(wide, wide, radius * 0.62, 36),
    new MeshStandardMaterial(PLASTIC),
    corners.length,
  );
  const up = new Vector3(0, 1, 0);
  const place = new Object3D();
  const color = new Color();

  corners.forEach(([point, toward], index) => {
    place.position.copy(point);
    place.quaternion.setFromUnitVectors(
      up,
      toward.clone().sub(point).normalize(),
    );
    place.updateMatrix();
    collars.setMatrixAt(index, place.matrix);
    collars.setColorAt(index, color.set(getColor(point)));
  });
  group.add(collars);
}

/** The balls where three pipes meet. */
export function addJoints(
  group: Group,
  joints: Vector3[],
  radius: number,
): void {
  const geometry = new SphereGeometry(radius * 1.45, 36, 24);
  const material = new MeshStandardMaterial({ ...PLASTIC, color: COLORS.blue });

  joints.forEach((point) => {
    const joint = new Mesh(geometry, material);

    joint.position.copy(point);
    group.add(joint);
  });
}
