import { runScene, type StopScene } from "../runScene";
import { isFlat } from "../space";
import { loadFonts } from "../words";
import { createTiles } from "./tiles";
import { buildHome } from "./world";

/**
 * The canvas is taller than the screen and scrolls with the page, then catches up on the next frame.
 * That way the pipe never slides around next to the text.
 */
function getCanvasTop(canvas: HTMLCanvasElement, page: HTMLElement): number {
  const extra = (canvas.clientHeight - innerHeight) / 2;
  const lowest = page.clientHeight - canvas.clientHeight;

  const top = Math.max(0, Math.min(scrollY - extra, lowest));
  const ratio = canvas.height / canvas.clientHeight;

  // Between two pixels, everything would shimmer
  return Math.round(top * ratio) / ratio;
}

export async function startHome(canvas: HTMLCanvasElement): Promise<StopScene> {
  const page = canvas.closest<HTMLElement>(".pipe-page");

  if (!page) {
    throw new Error("The pipe needs a .pipe-page around it");
  }

  await loadFonts();

  const tiles = createTiles(canvas);
  const stop = runScene({
    canvas,
    watched: page,
    build: (group, pointer) => buildHome(page, group, pointer),
    placeCanvas: () => {
      const top = getCanvasTop(canvas, page);

      canvas.style.transform = isFlat() ? "" : `translateY(${top}px)`;

      return top;
    },
    onDraw: (top) => {
      if (isFlat()) {
        tiles.show(top);
      }
    },
    onReady: () => {
      page.dataset.live = "";
    },
  });

  return () => {
    delete page.dataset.live;
    stop();
    tiles.remove();
  };
}
