import { contract } from "../../contract.ts";

export default contract({
  name: "timeline",
  title: "Timeline",
  group: "charts",
  summary: "Shows where the time of one run went, and what ran at the same time.",
  element:
    "div with the class `fp-table` and all that a table needs, around one table. It has 3 columns, a row for each step, and the times in a `tfoot`",
  parts: {
    name: "The name of the step, a span in the first cell. It draws the bar on the line under the row. With an `a` around it and its state, the whole row is the target.",
    scale:
      "The times under the last row. A td that spans the 3 columns, in a `tfoot` with `aria-hidden=true`, with a span for each time.",
  },
  attributes: {
    "data-state": {
      prop: "state",
      values: ["failed", "running", "waiting"],
      about:
        "On the row of a step that didn't simply end. The bar then has a color and another shape, and an `fp-state` after the name says it in a word. `waiting` means it waits for a person.",
    },
    "aria-current": {
      prop: "current",
      values: ["true"],
      about: "On a row: this is the step that is open beside the table.",
    },
    "aria-hidden": {
      values: ["true"],
      about: "On the `tfoot`, because the cells of each row say when it was.",
    },
  },
  properties: {
    "--fp-timeline-max": {
      prop: "max",
      about:
        "How long the run took, in seconds or any other unit. The number has none, and all the others are in the same one.",
    },
    "--fp-timeline-every": {
      prop: "scale",
      about:
        "How far apart the marks on each line are, such as 60 for a minute. React and Astro take it from the times in `scale`. Without it, only the scale has marks.",
    },
    "--fp-timeline-start": {
      prop: "start",
      about: "On a row: when the step started, counted from the start of the run.",
    },
    "--fp-timeline-took": {
      prop: "took",
      about:
        "On a row: how long it took, or how long it has been going. Left out for a step that hasn't started, which has no bar.",
    },
    "--fp-timeline-at": {
      prop: "scale",
      about: "On each span of the scale: which time it is.",
    },
  },
  uses: ["table", "state"],
  react: ["Timeline", "TimelineStep"],
});
