import {
  DirectionalLight,
  Group,
  InstancedMesh,
  MathUtils,
  Mesh,
  type Material,
  type MeshBasicMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { DISTANCE } from "./constants";
import { createFlow } from "./flow";
import { type Pointer, watchPointer } from "./pointer";
import { createQuality } from "./quality";
import { type View } from "./spheres";

const LONGEST_FRAME = 0.05;

/** Any brighter and the colours stop matching the ones on the page. */
const ROOM_LIGHT = 0.45;

export type StopScene = () => void;

export interface World {
  /** Moves everything. `flow` is how fast the beads are going, where 1 is normal. */
  update: (seconds: number, flow: number, view: View) => void;
}

interface SceneOptions {
  canvas: HTMLCanvasElement;
  /** The world gets built again when the size of this changes. */
  watched: HTMLElement;
  build: (group: Group, pointer: Pointer) => World;
  /** Puts the canvas where it needs to be, and says how far down the page that is. */
  placeCanvas: () => number;
  onReady: () => void;
}

function disposeMaterial(material: Material): void {
  (material as MeshBasicMaterial).map?.dispose();
  material.dispose();
}

function clear(group: Group): void {
  group.traverse((part) => {
    if (part instanceof Mesh) {
      part.geometry.dispose();
      [part.material].flat().forEach(disposeMaterial);
    }

    if (part instanceof InstancedMesh) {
      part.dispose();
    }
  });
  group.clear();
}

function addLight(scene: Scene, renderer: WebGLRenderer): () => void {
  const maker = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = maker.fromScene(room, 0.03);
  const sun = new DirectionalLight("#ffffff", 1.1);

  scene.environment = target.texture;
  scene.environmentIntensity = ROOM_LIGHT;
  sun.position.set(-500, 900, 1200);
  scene.add(sun);
  room.dispose();
  maker.dispose();

  return () => target.dispose();
}

export function runScene({
  canvas,
  watched,
  build,
  placeCanvas,
  onReady,
}: SceneOptions): StopScene {
  const isStill = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  const scene = new Scene();
  const group = new Group();
  const camera = new PerspectiveCamera(40, 1, DISTANCE / 2, DISTANCE * 2);
  const disposeLight = addLight(scene, renderer);
  const pointer = watchPointer();
  const getFlow = createFlow(pointer);
  const checkQuality = createQuality(renderer);
  let world: World;
  let size = "";
  let last = performance.now();

  scene.add(group);

  const fit = (): void => {
    const { clientWidth, clientHeight } = canvas;

    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.fov = MathUtils.radToDeg(2 * Math.atan(clientHeight / 2 / DISTANCE));
    camera.updateProjectionMatrix();
  };

  const draw = (seconds: number): void => {
    const top = placeCanvas();

    camera.position.set(0, -top - canvas.clientHeight / 2, DISTANCE);
    world.update(isStill.matches ? 0 : seconds, getFlow(seconds), {
      top: -top,
      bottom: -top - canvas.clientHeight,
    });
    renderer.render(scene, camera);
  };

  // Not the canvas itself, because that's still in its old spot when you jump down the page
  const isOnScreen = (): boolean => {
    const { top, bottom } = watched.getBoundingClientRect();

    return bottom > 0 && top < innerHeight;
  };

  const rebuild = (): void => {
    const now = `${watched.clientWidth} ${watched.clientHeight} ${canvas.clientHeight}`;

    if (now === size) {
      return;
    }

    size = now;
    fit();
    clear(group);
    world = build(group, pointer);
    // Drawing right away stops it from flashing
    draw(0);
  };

  const observer = new ResizeObserver(rebuild);

  rebuild();
  observer.observe(watched);
  renderer.setAnimationLoop((now) => {
    const seconds = Math.min((now - last) / 1000, LONGEST_FRAME);

    last = now;

    if (isOnScreen()) {
      draw(seconds);
      checkQuality(seconds);
    }
  });
  onReady();

  return () => {
    renderer.setAnimationLoop(null);
    observer.disconnect();
    pointer.stop();
    clear(group);
    disposeLight();
    renderer.dispose();
  };
}
