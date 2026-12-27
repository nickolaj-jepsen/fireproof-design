import { contract } from "../../contract.ts";

export default contract({
  name: "segmented",
  title: "Segmented",
  group: "controls",
  summary: "Picks one of 2 to 5 short choices, side by side.",
  element: "div with role=radiogroup and a label around radios, or nav around links",
  parts: {
    item: "One choice. A `label` around a radio and its text, or an `a` to a view with an address of its own.",
  },
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["frame", "underline"],
      default: "frame",
      about:
        "`underline` drops the frame, for a bar that already has one and for reading pages with few controls.",
    },
    "aria-label": {
      values: "text",
      about:
        "What is being chosen, or what the links switch between. `aria-labelledby` with the id of a heading does the same. In a fieldset the radios need neither of them, and no role, because the legend says it.",
    },
    "aria-current": {
      prop: "current",
      values: ["page"],
      about: "On the link to the view the reader is on.",
    },
  },
  scripts: ["marks"],
  react: ["Segmented", "SegmentedNav", "SegmentedLink"],
});
