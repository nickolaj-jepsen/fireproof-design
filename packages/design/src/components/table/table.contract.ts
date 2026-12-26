import { contract } from "../../contract.ts";

export default contract({
  name: "table",
  title: "Table",
  group: "content",
  summary: "Lets people compare things by the same few facts.",
  element:
    "div with role=group, tabindex=0 and aria-labelledby, around one table. The label is the id of its caption, or of the heading above it",
  attributes: {
    "data-align": {
      values: ["end"],
      about: "On a cell: `end` is for numbers. They are set in mono and line up on the last digit.",
    },
    "aria-current": {
      values: ["true"],
      about: "On a row: this is the one that is open beside the table.",
    },
  },
  properties: {
    "--fp-table-min": {
      prop: "minWidth",
      about:
        "How narrow the table gets before it scrolls sideways, such as 40rem. Unless set, a column of text keeps room for a few words.",
    },
  },
  react: ["Table"],
});
