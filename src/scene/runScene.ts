import {
  DirectionalLight,
  Group,
  InstancedMesh,
  Mesh,
  type Material,
  type MeshBasicMaterial,
  PMREMGenerator,
  Scene,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createCamera } from "./camera";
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
  /** Runs after every frame. */
  onDraw?: (top: number) => void;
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

function addLight(scene: Scene, renderer: WebGLRenderer) {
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

  return {
    remove: () => {
      scene.remove(sun);
      target.dispose();
    },
  };
}

export function runScene({
  canvas,
  watched,
  build,
  placeCanvas,
  onDraw,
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
  const listeners = new AbortController();
  const pointer = watchPointer();
  const getFlow = createFlow(pointer);
  const checkQuality = createQuality(renderer);
  let light = addLight(scene, renderer);
  let camera = createCamera(canvas.clientWidth, canvas.clientHeight);
  let world: World;
  let pageSize = "";
  let canvasSize = "";
  let last = performance.now();

  scene.add(group);

  const fit = (): void => {
    const { clientWidth, clientHeight } = canvas;

    renderer.setSize(clientWidth, clientHeight, false);
    camera = createCamera(clientWidth, clientHeight);
  };

  const draw = (seconds: number): void => {
    const top = placeCanvas();

    camera.position.set(0, -top - canvas.clientHeight / 2, DISTANCE);
    world.update(isStill.matches ? 0 : seconds, getFlow(seconds), {
      top: -top,
      bottom: -top - canvas.clientHeight,
    });
    renderer.render(scene, camera);
    onDraw?.(top);
  };

  // Not the canvas itself, because that's still in its old spot when you jump down the page
  const isOnScreen = (): boolean => {
    const { top, bottom } = watched.getBoundingClientRect();

    return bottom > 0 && top < innerHeight;
  };

  /** The canvas can change on its own, like when a phone's address bar hides. That's no reason to start over. */
  const resize = (): void => {
    const nextPage = `${watched.clientWidth} ${watched.clientHeight}`;
    const nextCanvas = `${canvas.clientWidth} ${canvas.clientHeight}`;

    if (nextPage === pageSize && nextCanvas === canvasSize) {
      return;
    }

    fit();

    if (nextPage !== pageSize) {
      clear(group);
      world = build(group, pointer);
    }

    pageSize = nextPage;
    canvasSize = nextCanvas;
    // Drawing right away stops it from flashing
    draw(0);
  };

  /** Phones throw the reflections out when they need the memory back. */
  const relight = (): void => {
    light.remove();
    light = addLight(scene, renderer);
  };

  const observer = new ResizeObserver(resize);

  resize();
  observer.observe(watched);
  observer.observe(canvas);
  canvas.addEventListener("webglcontextrestored", relight, listeners);
  renderer.setAnimationLoop((now) => {
    const seconds = Math.min((now - last) / 1000, LONGEST_FRAME);

    last = now;

    if (isOnScreen()) {
      checkQuality(seconds);
      draw(seconds);
    }
  });
  onReady();

  return () => {
    renderer.setAnimationLoop(null);
    observer.disconnect();
    pointer.stop();
    clear(group);
    listeners.abort();
    light.remove();
    renderer.dispose();
  };
}
