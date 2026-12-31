import {
  CanvasTexture,
  type Group,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  SRGBColorSpace,
} from "three";
import { COLORS } from "./constants";
import { type Box } from "./ground";
import { getShrink } from "./space";

const STRETCHES = [
  "extra-condensed",
  "condensed",
  "semi-condensed",
  "normal",
  "semi-expanded",
  "expanded",
];
const FONT_SIZE = 200;
const LARGEST_PICTURE = 4096;

export interface PlacedWord {
  text: string;
  box: Box;
}

/** Only the first one. The next is Arial, and loading that fails on phones that don't have it. */
function getFontFamily(): string {
  return getComputedStyle(document.body).fontFamily.split(",")[0];
}

function getFonts(): string[] {
  const family = getFontFamily();

  // Browsers drop the width when you read context.font back, so keep our own copy
  return STRETCHES.map((stretch) => `900 ${stretch} ${FONT_SIZE}px ${family}`);
}

export async function loadFonts(): Promise<void> {
  await Promise.allSettled(getFonts().map((font) => document.fonts.load(font)));
}

function measureWord(
  context: CanvasRenderingContext2D,
  text: string,
  font: string,
) {
  context.font = font;

  const box = context.measureText(text);

  return {
    font,
    left: box.actualBoundingBoxLeft,
    up: box.actualBoundingBoxAscent,
    wide: box.actualBoundingBoxLeft + box.actualBoundingBoxRight,
    tall: box.actualBoundingBoxAscent + box.actualBoundingBoxDescent,
  };
}

/** Draws the word in whichever width of the font fits the box best, so it barely has to stretch. */
function drawWord(text: string, { width, height }: Box): CanvasTexture {
  const picture = document.createElement("canvas");
  const context = picture.getContext("2d")!;
  const ratio = Math.min(2, LARGEST_PICTURE / width);
  const getStretch = ({ wide, tall }: { wide: number; tall: number }) =>
    Math.abs(Math.log(wide / tall / (width / height)));
  const { font, left, up, wide, tall } = getFonts()
    .map((option) => measureWord(context, text, option))
    .reduce((best, option) =>
      getStretch(option) < getStretch(best) ? option : best,
    );

  picture.width = width * ratio;
  picture.height = height * ratio;
  context.scale(picture.width / wide, picture.height / tall);
  context.font = font;
  context.fillStyle = COLORS.white;
  context.fillText(text, left, up);

  const texture = new CanvasTexture(picture);

  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
}

export function addWord(
  group: Group,
  { text, box }: PlacedWord,
  depth: number,
  pageWidth: number,
): Mesh<PlaneGeometry, MeshBasicMaterial> {
  const shrink = getShrink(depth);
  const word = new Mesh(
    new PlaneGeometry(box.width * shrink, box.height * shrink),
    new MeshBasicMaterial({
      map: drawWord(text, box),
      alphaTest: 0.35,
      alphaToCoverage: true,
    }),
  );

  word.position.set(
    (box.left + box.width / 2 - pageWidth / 2) * shrink,
    -box.top - box.height / 2,
    depth,
  );
  group.add(word);

  return word;
}
