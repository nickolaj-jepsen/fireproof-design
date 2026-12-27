import { contract } from "../../contract.ts";

export default contract({
  name: "list",
  title: "List",
  group: "content",
  summary: "Shows things of one kind, a line each, in columns that line up.",
  element: "ul with role=list",
  parts: {
    row: "One thing. A `li`.",
    name: "What it is called. As an `a` it makes the whole row the target. A name that is typed is a `code`, or has one in the `a`.",
    text: "A few words about it. In a narrow list they go under the name.",
    end: "A count, a size or a date, at the end of the row.",
  },
  attributes: {
    "aria-current": {
      prop: "current",
      values: ["true"],
      about:
        "On the name: this is the one that is open beside the list. `page` when the rows are pages and it is this one.",
    },
  },
  properties: {
    "--fp-list-columns": {
      prop: "columns",
      about:
        "Grid tracks, one per cell of the fullest row. Unless set, a name beside a text gets 12rem and the text the rest, a name without one gets the rest, and every other cell is as wide as what is in it.",
    },
  },
  react: ["List", "ListRow"],
});
