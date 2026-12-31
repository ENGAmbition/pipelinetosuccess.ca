import {
  Color,
  type Group,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  type Vector3,
} from "three";

/** The part of the page that's on the canvas, in the scene's numbers. */
export interface View {
  top: number;
  bottom: number;
}

export interface Spheres {
  start: (view: View) => void;
  add: (position: Vector3, scale: number, color: Color) => void;
  finish: () => void;
}

/** Draws a lot of balls at once, and skips the ones you can't see. */
export function addSpheres(
  group: Group,
  radius: number,
  most: number,
): Spheres {
  const mesh = new InstancedMesh(
    new SphereGeometry(radius, 20, 12),
    new MeshStandardMaterial({ roughness: 0.3 }),
    most,
  );
  const holder = new Object3D();
  let view: View = { top: 0, bottom: 0 };

  // Makes room for the colours
  mesh.setColorAt(0, new Color());
  mesh.frustumCulled = false;
  group.add(mesh);

  const isInView = ({ y }: Vector3): boolean =>
    y < view.top + radius * 2 && y > view.bottom - radius * 2;

  return {
    start: (next) => {
      view = next;
      mesh.count = 0;
    },
    add: (position, scale, color) => {
      if (!isInView(position)) {
        return;
      }

      holder.position.copy(position);
      holder.scale.setScalar(scale);
      holder.updateMatrix();
      mesh.setMatrixAt(mesh.count, holder.matrix);
      mesh.setColorAt(mesh.count, color);
      mesh.count += 1;
    },
    finish: () => {
      mesh.instanceMatrix.needsUpdate = true;

      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    },
  };
}
