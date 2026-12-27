import { contract } from "../../contract.ts";

export default contract({
  name: "facts",
  title: "Facts",
  group: "content",
  summary: "Lists what is known about one thing, a label and a value at a time.",
  element:
    "dl, with a div around each dt and its dd. A list of values in one dd is a ul with role=list",
  attributes: {
    "data-layout": {
      prop: "layout",
      values: ["row", "stack", "columns"],
      default: "row",
      about:
        "`stack` puts the label over the value, for a rail. `row` does the same by itself where it is narrow. `columns` puts a few of those side by side, under a title.",
    },
    "data-size": {
      prop: "size",
      values: ["regular", "large"],
      default: "regular",
      about:
        "`large` is for the 2 to 4 numbers a page is about. The value is then a number as tall as 2 lines, and a second dd says how it changed. `data-layout` does nothing then.",
    },
    "data-mono": {
      prop: "mono",
      values: "boolean",
      about: "On a dd whose value is typed, counted or copied: a version, a size, a date.",
    },
  },
  properties: {
    "--fp-facts-label": {
      prop: "labelWidth",
      about: "How wide the label is beside the value. 10rem unless set.",
    },
  },
  react: ["Facts", "Fact"],
});
