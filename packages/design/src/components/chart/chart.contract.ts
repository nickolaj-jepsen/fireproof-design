import { contract } from "../../contract.ts";

export default contract({
  name: "chart",
  title: "Chart",
  group: "charts",
  summary: "Draws amounts over time, with a sentence that says what they show, and a table.",
  element:
    "figure. Its figcaption has a heading and the sentence in a p. After it come the drawing, and a details with all the numbers",
  parts: {
    columns:
      "The drawing of amounts, with role=img and an aria-label. Each column is a div. In it, all optional: a p with what shows while someone points at it, a b with the number over it, and a span with the date under it. The p has a span for each piece, and an em for what failed. In the date, a small or an em starts a second line.",
    limit: "In the columns, as the first thing: a span with the words of a line across them.",
    lines:
      "The drawing of up to 4 lines, with role=img and an aria-label. In it: an svg with a g for each line, the last one first, so that the first lies on top. The g has the same path twice, and the first time it is the gap in the lines under it. Then a p for each name, with the number in a b and the name in a span, and 2 spans with the first and the last date. A b of its own is a number at a point of a line, and an i goes from the end of one that ends early to the edge.",
  },
  attributes: {
    "data-none": {
      prop: "value",
      values: "boolean",
      about:
        "On a column: nobody counted, which is not the same as 0. In React and Astro, a `null`.",
    },
    "data-open": {
      prop: "open",
      values: "boolean",
      about: "On a column: it is still being counted, such as today. Its square is hollow.",
    },
    "data-apart": {
      prop: "apart",
      values: "boolean",
      about: "On a column: a new group starts here, such as a week.",
    },
    "data-series": {
      prop: "rest",
      values: ["1", "2", "3", "4", "rest"],
      about:
        "On the g, the p and the i of a line: which color it has, in the order of the lines. `rest` is gray, for what the others are compared with.",
    },
    "data-early": {
      prop: "values",
      values: "boolean",
      about:
        "On the p of a line that ends before the others, because the rest is still to come. It has an i as well.",
    },
  },
  properties: {
    "--fp-chart-max": {
      prop: "max",
      about:
        "On the drawing: what its full height stands for, more than 0. In React and Astro, the largest value unless set.",
    },
    "--fp-chart-height": {
      prop: "height",
      about: "On the drawing: how tall it is, in lines of text. 7 unless set.",
    },
    "--fp-chart-value": {
      prop: "value",
      about:
        "How much: on a column, on the limit, on the p of a line for its last value, and on the b and the i of one.",
    },
    "--fp-chart-part": {
      prop: "part",
      about: "On a column: how many of them failed.",
    },
    "--fp-chart-x": {
      about:
        "On the b and the i in the drawing of lines: how far along it is, from 0 at the first date to 100 at the last. React and Astro work it out.",
    },
    "--fp-chart-shift": {
      about:
        "On the p of a line: how many lines of text its name is moved down, or up when it's less than 0, so that no 2 names touch. A thin line leads to it. React and Astro work it out.",
    },
    "--fp-chart-ground": {
      about:
        "The color behind the drawing, which is also in the gaps where 2 lines cross. `--fp-bg` unless set, or the ground of the dialog or popover it is in.",
    },
  },
  uses: ["details"],
  react: ["Chart", "ChartColumns", "ChartLines"],
});
