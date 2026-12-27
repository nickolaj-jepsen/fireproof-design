import { contract } from "../../contract.ts";

export default contract({
  name: "masthead",
  title: "Masthead",
  group: "page",
  summary: "Names the site at the top of every page, and links to its main parts.",
  element: "header",
  parts: {
    skip: "The first thing in it: an `a` to the main content, `#main`. It shows when the keyboard gets to it.",
    brand: "The name of the site, as a link to its front page. A logo goes before the name in it.",
    nav: "Links to the main parts, each an `a` without a class. A `nav` with `aria-label`. Up to 5 fit on a phone.",
    end: "One tool for the whole site, such as a search field or an icon button.",
  },
  attributes: {
    "aria-current": {
      values: ["page", "true"],
      about:
        "On one link in the nav. `page` when it goes to the page being read, and `true` when that page is further down in the same part.",
    },
    "data-position": {
      prop: "position",
      values: ["sticky", "static"],
      default: "sticky",
      about:
        "`static` lets it scroll away. For a page with a bar of its own that has to stay in view.",
    },
  },
  react: ["Masthead"],
});
