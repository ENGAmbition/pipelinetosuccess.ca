import { useSyncExternalStore } from "react";
import { FIRST_PROGRAM } from "@/content/home";

/** The program that's open. The page and the pipe both need to know. */
const listeners = new Set<() => void>();
let picked = FIRST_PROGRAM;

export function getPickedProgram(): number {
  return picked;
}

export function pickProgram(index: number): void {
  picked = index;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  return () => listeners.delete(listener);
}

export function usePickedProgram(): number {
  return useSyncExternalStore(subscribe, getPickedProgram, () => FIRST_PROGRAM);
}
