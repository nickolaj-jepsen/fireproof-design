import { contract } from "../../contract.ts";

export default contract({
  name: "steps",
  title: "Steps",
  group: "content",
  summary: "Shows what was done one step at a time, with what each step gave folded under it.",
  element: "div",
  parts: {
    bar: "How far it is, while it runs. A `progress` before the first step.",
    step: "One step. A `details`, or a `div` when it gave nothing.",
    head: "Its name and how it went. A `summary`, or a `div` in a `div`.",
    name: "What was done, or to what: a file, a command.",
    end: "How it went, in a word or a number, after the name. Also a word or a number after a line that the step gave.",
    lines:
      "What the step gave. A `ul` with `role=list`, and a `li` for each line, with its words in a `span`.",
  },
  attributes: {
    open: {
      values: "boolean",
      about:
        "On a step: it starts open. For the one that runs, or that needs someone. The browser adds and removes it as the reader opens and closes.",
    },
    value: {
      values: "text",
      about: "On the bar: how much is done. In Astro and React the bar is only there with it.",
    },
    max: { values: "text", about: "On the bar: how much there is." },
    "aria-label": {
      prop: "barLabel",
      values: "text",
      about: 'On the bar: what it counts, such as "Checks done".',
    },
  },
  react: ["Steps", "Step", "StepLine"],
});
