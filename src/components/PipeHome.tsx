"use client";

import { useScene } from "./useScene";

const loadScene = async () => (await import("@/scene/home")).startHome;

/** The pipe that runs down the whole page. It draws on a canvas behind the text. */
export function PipeHome() {
  const canvas = useScene(loadScene);

  return (
    <div className="pipe-track" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  );
}
