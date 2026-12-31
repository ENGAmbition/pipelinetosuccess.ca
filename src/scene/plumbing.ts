import {
  type BufferGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  type Group,
  InstancedMesh,
  LessDepth,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three";
import { COLLAR, COLORS } from "./constants";
import { type Corner, type Pipe } from "./pipe";

const TUBE_STEP = 14;
const TUBE_SIDES = 20;
const SHADOW_DEPTH = 3;
const PLASTIC = { roughness: 0.45 };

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
    color: COLORS.ink,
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
  glass: Material,
): void {
  const steps = Math.ceil(path.getLength() / TUBE_STEP);
  const geometry = new TubeGeometry(path, steps, radius, TUBE_SIDES);

  const tube = new Mesh(geometry, glass);

  // Before the shadows, so you don't see them through the glass
  tube.renderOrder = -1;
  group.add(tube);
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
  const material = new MeshStandardMaterial({
    ...PLASTIC,
    color: COLORS.royal,
  });

  joints.forEach((point) => {
    const joint = new Mesh(geometry, material);

    joint.position.copy(point);
    group.add(joint);
  });
}
