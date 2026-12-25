import { contract } from "../../contract.ts";

export default contract({
  name: "page",
  title: "Page",
  group: "page",
  summary: "Holds what is between the masthead and the footer, with or without a rail.",
  element: "div, or main with the id main when a title stands above both columns",
  parts: {
    main: "What the page is about. A `main` with the id `main`, or a `div` when the page is the `main`. With a rail it is as wide as a line of text should be, and else as wide as the page.",
    rail: "What the reader may want while reading: facts, contents, other pages. An `aside` with `aria-label`, or a `div` around a nav and in a `main`.",
  },
  attributes: {
    "data-rail": {
      prop: "rail",
      values: ["start", "end"],
      default: "end",
      about: "The side the rail is on, where there is room for it.",
    },
  },
  react: ["Page", "PageMain", "PageRail"],
});
