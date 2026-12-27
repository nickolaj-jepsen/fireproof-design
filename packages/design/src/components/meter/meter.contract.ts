import { contract } from "../../contract.ts";

export default contract({
  name: "meter",
  title: "Meter",
  group: "charts",
  summary: "Shows one amount against its limit.",
  element: "div around the parts, in the order they have here",
  parts: {
    label: "What it is. A `p`.",
    value:
      "The number in a `b`, and after it what it is measured against: `<b>$43.10</b> of $40`. A `p`.",
    status: "How that is, in words: a state such as “$3.10 over”. A `p`.",
    mark: "The words for a second amount, over the rule. A `p`, and `--fp-meter-mark` says where it is.",
    bar: "The rule and the line on it. A `span` that also works alone, in a fact, a row or a table. It then has the properties itself.",
    scale:
      "The numbers under the rule, from 0 to the limit and the same distance apart. A `p` with a `span` for each.",
  },
  attributes: {
    "data-state": {
      prop: "state",
      values: ["warning", "failed"],
      about:
        "On the bar. `failed` draws what is past the limit in red. React and Astro set it when the value is over the limit. `warning` is for close to it: the line is yellow from the mark on, or in the last tenth.",
    },
    "aria-hidden": {
      values: ["true"],
      about:
        "On the bar and on the scale, because the words say the same. In a table it goes on the cells of that column too.",
    },
  },
  properties: {
    "--fp-meter-value": {
      prop: "value",
      about: "The amount, without a unit. Left out when nobody counted.",
    },
    "--fp-meter-max": { prop: "max", about: "The limit, in the same unit." },
    "--fp-meter-ticks": {
      prop: "ticks",
      about: "How many small parts the rule has. 4 unless set, or as many as the scale.",
    },
    "--fp-meter-scale": {
      prop: "scale",
      about:
        "In how many parts the numbers under the rule divide it: 4 for 5 numbers. The ticks over them are longer.",
    },
    "--fp-meter-mark": {
      prop: "mark",
      about: "Where a second amount is, such as an even pace. In the same unit.",
    },
  },
  react: ["Meter", "MeterBar"],
});
