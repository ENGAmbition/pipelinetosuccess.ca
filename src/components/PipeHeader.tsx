"use client";

import { useScene } from "./useScene";

const loadScene = async () => (await import("@/scene/header")).startHeader;

export function PipeHeader() {
  const canvas = useScene(loadScene);

  return <canvas ref={canvas} className="header-pipe" aria-hidden="true" />;
}
