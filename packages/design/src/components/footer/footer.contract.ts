import { contract } from "../../contract.ts";

export default contract({
  name: "footer",
  title: "Footer",
  group: "page",
  summary: "Ends a page: a few links, a line about the site, and the choice of theme.",
  element: "footer",
  parts: {
    links: "Links that matter on every page, each an `a`. A `nav` with `aria-label`.",
    text: "A line of small text: the license, or what the page was built from. A `p`.",
    end: "The place for the theme picker.",
  },
  react: ["Footer"],
});
