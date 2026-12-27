import { contract } from "../../contract.ts";

export default contract({
  name: "panels",
  title: "Panels",
  group: "page",
  summary: "Sets the parts of a page or an app beside each other, on panels or in panes.",
  element: "div, or main with the id main, with data-surface=panels or data-variant=panes",
  parts: {
    panel:
      "One part of the page. A `section`, an `aside` or a `div`. It can also be another `fp-panels`, which splits its place again.",
    head: "The title, then the actions for the whole panel. A `header`.",
    back: "A link to the one with `data-front`, or to a row in it, first in the head of the other. A `div` around it. It shows only where there is room for one of them.",
    title: "What the panel holds. A heading.",
    body: "Everything else. One that scrolls and holds only text has `tabindex=0`, `role=region` and `aria-labelledby` naming the title, or `aria-label`.",
  },
  attributes: {
    "data-surface": {
      values: ["panels"],
      about:
        "Always there, but not with `data-variant=panes`. It rounds the corners and gives the area its backdrop. On `html` it holds for the whole page.",
    },
    "data-variant": {
      prop: "variant",
      values: ["panels", "panes"],
      default: "panels",
      about:
        "`panes` stand on the ground of the page, with a hairline between them. An area inside another one has it too.",
    },
    "data-layout": {
      prop: "layout",
      values: ["stack", "sidebar", "grid"],
      default: "stack",
      about:
        "`stack` is one column. `sidebar` puts the first panel beside the second. `grid` gives as many equal columns as there is room for. Every layout is one column in a narrow place.",
    },
    "data-fill": {
      prop: "fill",
      values: "boolean",
      about:
        "The panels fill the window and each scrolls on its own, like an app. In a narrow window the page scrolls as usual.",
    },
    "data-span": {
      prop: "span",
      values: ["all"],
      about: "On a panel. It takes the whole width in `sidebar` and `grid`.",
    },
    "data-front": {
      prop: "front",
      values: "boolean",
      about:
        "On one panel of an area that has only panels in it. When the area is under 48rem, only that one shows. A link to the `id` of another one, or of something in it, shows that one instead.",
    },
    "data-reading": {
      prop: "reading",
      values: "boolean",
      about:
        "On a panel that is read from top to bottom. Its text is no wider than a line should be.",
    },
    "data-flush": {
      prop: "flush",
      values: "boolean",
      about:
        "On the body. What is in it reaches the edges of the panel, such as a picture, and a hairline sets it off from the head.",
    },
  },
  properties: {
    "--fp-panels-side": {
      prop: "side",
      about: "How wide the first panel is in `sidebar`. 13rem unless set.",
    },
    "--fp-panels-column": {
      prop: "column",
      about: "The least a column takes in `grid`. 20rem unless set.",
    },
    "--fp-panels-height": {
      prop: "height",
      about:
        "How tall the area is with `data-fill`. The window unless set, so take off what is above it.",
    },
  },
  react: ["Panels", "Panel"],
});
