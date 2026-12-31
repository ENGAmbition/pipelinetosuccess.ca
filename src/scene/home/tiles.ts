const COUNT = 2;

/** Shows what's on the 3D canvas, which starts this far down the page. */
export interface Tiles {
  show: (top: number) => void;
  remove: () => void;
}

/**
 * Phones scroll on their own and don't wait for us, so a canvas that keeps moving shakes.
 * These never move while you can see them. The scene gets copied onto whichever two you're looking at.
 */
export function createTiles(source: HTMLCanvasElement): Tiles {
  const tiles = Array.from({ length: COUNT }, () => {
    const tile = document.createElement("canvas");

    tile.className = "tile";
    source.after(tile);

    return { tile, context: tile.getContext("2d")!, index: -1 };
  });

  /** Changing the size or the spot also wipes it. */
  const place = (index: number, ratio: number) => {
    const spot = tiles[index % COUNT];
    const { tile } = spot;
    const isSameSize =
      tile.width === source.width && tile.height === source.height;

    if (spot.index !== index || !isSameSize) {
      const height = source.height / ratio;

      tile.width = source.width;
      tile.height = source.height;
      tile.style.height = `${height}px`;
      tile.style.transform = `translateY(${index * height}px)`;
      spot.index = index;
    }

    return spot.context;
  };

  return {
    show: (top) => {
      const ratio = source.height / source.clientHeight;
      const start = Math.round(top * ratio);
      const first = Math.floor(start / source.height);

      [first, first + 1].forEach((index) => {
        const context = place(index, ratio);

        context.drawImage(source, 0, start - index * source.height);
      });
    },
    remove: () => {
      tiles.forEach(({ tile }) => tile.remove());
    },
  };
}
