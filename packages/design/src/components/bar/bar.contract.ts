import { contract } from "../../contract.ts";

export default contract({
  name: "bar",
  title: "Bar",
  group: "charts",
  summary: "Compares the rows of a list or a table at a glance, with a bar on the line under each.",
  element:
    "span with aria-hidden=true, because the number stands in the row. In a list it is in the row, before the end. In a table it is in the first cell, after the name",
  properties: {
    "--fp-bar-value": {
      prop: "value",
      about: "The number of this row, without a unit. Left out where nobody counted.",
    },
    "--fp-bar-max": {
      prop: "max",
      about:
        "What a bar as wide as the row stands for, mostly the highest value. In HTML you can set it once, on the list or the table. 100 unless set.",
    },
    "--fp-bar-before": {
      prop: "before",
      about: "An earlier value. A mark stands at it, with a thin line from the bar.",
    },
  },
  react: ["Bar"],
});
