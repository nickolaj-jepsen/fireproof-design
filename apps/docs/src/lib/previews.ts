import type { Drawn } from "../components/Stage.tsx";
import type { Component } from "./content.ts";

interface Choice {
  /** What shows most of the component, where that isn't its first example. */
  example?: string;
  /** How wide it is laid out before it is made as small as the tile, where that isn't 24rem. */
  width?: string;
}
const CHOICES: Record<string, Choice> = {
  action: { width: "16rem" },
  breadcrumbs: { width: "16rem" },
  chart: { width: "36rem" },
  checkbox: { width: "18rem" },
  command: { width: "20rem" },
  copy: { width: "20rem" },
  dialog: { example: "Drawn in place", width: "32rem" },
  empty: { width: "22rem" },
  facts: { width: "30rem" },
  filter: { width: "30rem" },
  footer: { width: "28rem" },
  footnotes: { width: "30rem" },
  gallery: { width: "40rem" },
  grid: { width: "44rem" },
  icon: { example: "The whole set", width: "22rem" },
  input: { width: "18rem" },
  masthead: { width: "26rem" },
  menu: { example: "Drawn in place" },
  nav: { width: "18rem" },
  notice: { width: "22rem" },
  page: { example: "Facts in a rail" },
  panels: { example: "An app in panes" },
  plate: { width: "34rem" },
  popover: { example: "Drawn in place" },
  progress: { width: "20rem" },
  radio: { width: "18rem" },
  row: { width: "18rem" },
  segmented: { width: "18rem" },
  select: { width: "20rem" },
  slider: { width: "20rem" },
  split: { width: "34rem" },
  state: { width: "22rem" },
  switch: { width: "18rem" },
  theme: { width: "18rem" },
  timeline: { width: "36rem" },
};

const NAMES =
  /(\s(?:id|for|name|list|form|aria-(?:labelledby|describedby|controls)|popovertarget|commandfor|data-fp-filter)=")([^"]+)"/g;

/**
 * An example as a picture of the component: what it is drawn from, and the attributes of its stage. Many stand on one
 * page, so each gets names of its own. The page around it already is the `main`.
 */
export function preview({ name, examples }: Component): {
  html: string;
  attributes: Record<string, string | undefined>;
} {
  const { example: chosen, width } = CHOICES[name] ?? {};
  const example: Drawn | undefined = chosen ? examples.find((e) => e.name === chosen) : examples[0];
  if (!example) throw new Error(`${name} has no example ${chosen ?? "at all"}`);
  const own = (names: string): string =>
    names
      .split(" ")
      .map((n) => `${name}-${n}`)
      .join(" ");
  const html = example.html
    .replaceAll(NAMES, (_, start: string, names: string) => `${start}${own(names)}"`)
    .replaceAll(/<(\/?)main\b/g, "<$1div")
    // The masthead of the page makes room for an app that fills the window.
    .replaceAll(" data-fill", "");
  return {
    html,
    attributes: {
      ...example.frame,
      style: width && `--docs-width:${width}`,
    },
  };
}
