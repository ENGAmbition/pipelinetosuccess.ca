import { type RefObject, useEffect, useRef } from "react";
import { type StopScene } from "@/scene/runScene";

type StartScene = (canvas: HTMLCanvasElement) => Promise<StopScene>;

/** Starts a 3D scene on a canvas, and cleans it up when you leave the page. */
export function useScene(
  loadScene: () => Promise<StartScene>,
): RefObject<HTMLCanvasElement | null> {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const target = canvas.current;
    let stop: StopScene | null = null;
    let hasLeft = false;

    if (!target) {
      return;
    }

    const start = async (): Promise<void> => {
      const startScene = await loadScene();

      if (hasLeft) {
        return;
      }

      stop = await startScene(target);

      if (hasLeft) {
        stop();
      }
    };

    // Without 3D it's still a normal page
    start().catch((error: unknown) => {
      console.warn("The pipe couldn't be drawn", error);
      target
        .closest<HTMLElement>(".pipe-page")
        ?.setAttribute("data-failed", "");
    });

    return () => {
      hasLeft = true;
      stop?.();
    };
  }, [loadScene]);

  return canvas;
}
