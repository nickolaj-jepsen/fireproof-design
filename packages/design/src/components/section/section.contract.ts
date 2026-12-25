import { contract } from "../../contract.ts";

export default contract({
  name: "section",
  title: "Section",
  group: "page",
  summary: "Sets a part of a page apart, under a heading and a line.",
  element: "section with an id, and aria-labelledby naming the title",
  parts: {
    head: "The first thing in the section: the title and what stands beside it, on a line.",
    title: "What the section is about. An `h2`, whose id is the section's id and `-title`.",
    count: "How many things the section holds.",
    end: "One link, a few words or one tool, at the end of the line.",
  },
  react: ["Section"],
});
