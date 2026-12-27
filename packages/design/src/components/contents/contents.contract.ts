import { contract } from "../../contract.ts";

export default contract({
  name: "contents",
  title: "Contents",
  group: "page",
  summary: "Lists the headings of a long page, and marks the one the reader is at.",
  element: "nav with aria-label",
  parts: {
    title:
      'What the list is: "On this page". A `p` with `aria-hidden=true`, because the label of the nav says the same.',
    link: "One heading. An `a` in a `li`, whose `href` is `#` and the id of the heading. The lists are a `ul` with `role=list`, and a second level is one in the same `li`.",
  },
  attributes: {
    "data-fp-contents": {
      values: "text",
      about:
        "Always there. The script finds the list by it, and sets `aria-current=true` on the link of the heading that is being read. It sets the value to `on` when it does.",
    },
  },
  scripts: ["contents", "marks"],
  react: ["Contents"],
});
