import { contract } from "../../contract.ts";

export default contract({
  name: "nav",
  title: "Nav",
  group: "page",
  summary:
    "Lists the pages of a site or a section, one under the other, and marks the current one.",
  element: "nav with aria-label, around a ul with role=list",
  parts: {
    link: "One page. An `a` in a `li`. An `fp-icon` may come first in it.",
    count: "How many there are, or a version, at the end of the link.",
    group: "A `li` around a title and a `ul` of its own, also with `role=list`.",
    title: "What the links in the group have in common. A `span`, and not a link.",
  },
  attributes: {
    "aria-current": {
      prop: "current",
      values: ["page", "true"],
      about:
        "On one link. `page` when it goes to the page being read, and `true` when that page is under it and not in the list.",
    },
  },
  properties: {
    "--fp-nav-inset": {
      about:
        "How far the fill of the current link reaches past the text, on both sides. `var(--fp-reach)` unless set.",
    },
  },
  uses: ["icon"],
  scripts: ["marks"],
  react: ["Nav", "NavGroup", "NavLink"],
});
