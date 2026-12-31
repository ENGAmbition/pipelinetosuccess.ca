import { PHONE } from "../constants";
import { type Box } from "../ground";
import { type PlacedWord } from "../words";

/** Where everything on the page is, so the pipe can go around it. */
export interface Layout {
  width: number;
  isPhone: boolean;
  name: PlacedWord;
  programs: PlacedWord[];
  values: PlacedWord[];
  picks: Box[];
  sections: Record<SectionName, Box>;
  picker: Box;
}

const SECTIONS = [
  "hero",
  "programs",
  "about",
  "quotes",
  "team",
  "end",
] as const;

type SectionName = (typeof SECTIONS)[number];

function measure(element: Element): Box {
  const { left, top, width, height } = element.getBoundingClientRect();
  const pageTop = top + scrollY;

  return {
    left,
    top: pageTop,
    width,
    height,
    right: left + width,
    bottom: pageTop + height,
  };
}

function find(root: Element, selector: string): Box {
  const element = root.querySelector(selector);

  if (!element) {
    throw new Error(`The pipe needs ${selector} on the page`);
  }

  return measure(element);
}

function findWords(root: Element, selector: string): PlacedWord[] {
  const words = root.querySelectorAll<HTMLElement>(`${selector} [data-word]`);

  return [...words].map((word) => ({
    text: (word.dataset.word ?? "").toUpperCase(),
    box: measure(word),
  }));
}

export function readLayout(page: Element): Layout {
  const sections = Object.fromEntries(
    SECTIONS.map((name) => [name, find(page, `.${name}`)]),
  ) as Layout["sections"];

  return {
    width: page.clientWidth,
    isPhone: innerWidth <= PHONE,
    name: findWords(page, ".hero")[0],
    programs: findWords(page, ".picker"),
    values: findWords(page, ".about"),
    picks: [...page.querySelectorAll(".picker button")].map(measure),
    picker: find(page, ".picker"),
    sections,
  };
}
