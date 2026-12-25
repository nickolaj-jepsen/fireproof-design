import { contract } from "../../contract.ts";

export default contract({
  name: "intro",
  title: "Intro",
  group: "page",
  summary: "Opens a page: its title, a sentence about it, and the first thing to do.",
  element: "header. The breadcrumbs, if there are any, are the first thing in it",
  parts: {
    title:
      "The name of the page. The one `h1` on it. A name that is typed, such as a package, a command or a file, is in a `code` in it.",
    lead: "One or two sentences that say what this is.",
    meta: "Short facts, each in its own element: a state, a version, a date.",
    actions: "What the page is for: an action, and underlined buttons beside it.",
  },
  react: ["Intro"],
});
