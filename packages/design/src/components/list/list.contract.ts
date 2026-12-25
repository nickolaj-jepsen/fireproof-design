import { contract } from "../../contract.ts";

export default contract({
  name: "list",
  title: "List",
  group: "content",
  summary: "Shows things of one kind, a line each, in columns that line up.",
  element: "ul with role=list",
  parts: {
    row: "One thing. A `li`.",
    name: "What it is called. As an `a` it makes the whole row the target.",
    text: "A few words about it. In a narrow list they go under the name.",
    end: "A count, a size or a date, at the end of the row.",
  },
  properties: {
    "--fp-list-columns":
      "Grid tracks, one per cell of a row. `minmax(0, 12rem) minmax(0, 1fr) auto` unless set.",
  },
  react: ["List", "ListRow", "ListText", "ListEnd"],
});
