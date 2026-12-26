import { contract } from "../../contract.ts";

export default contract({
  name: "row",
  title: "Row",
  group: "page",
  summary: "Puts small things side by side, and wraps when they don't fit.",
  element: "div",
  attributes: {
    "data-gap": {
      prop: "gap",
      values: ["tight", "regular", "wide"],
      default: "regular",
      about:
        "`tight` is for drawings: an icon and its word, a value and its icon button, or icon buttons together. `wide` is for things without a frame, such as states, links and underlined buttons.",
    },
  },
  react: ["Row"],
});
