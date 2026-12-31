import { type Group, Mesh, MeshBasicMaterial, PlaneGeometry } from "three";

export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

const EXTRA = 400;

/** A flat colour behind part of the page, wide enough that you never see the sides. */
export function addGround(
  group: Group,
  { top, height }: Pick<Box, "top" | "height">,
  pageWidth: number,
  color: string,
): void {
  const ground = new Mesh(
    new PlaneGeometry(pageWidth + EXTRA * 2, height),
    new MeshBasicMaterial({ color }),
  );

  ground.position.set(0, -top - height / 2, 0);
  group.add(ground);
}
