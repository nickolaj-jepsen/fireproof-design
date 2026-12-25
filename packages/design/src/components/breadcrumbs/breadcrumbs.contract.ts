import { contract } from "../../contract.ts";

export default contract({
  name: "breadcrumbs",
  title: "Breadcrumbs",
  group: "page",
  summary: "Shows where a page is on the site, and leads back up.",
  element: "nav with aria-label, around an ol with role=list and a li for each step",
  attributes: {
    "aria-current": {
      prop: "current",
      values: ["page"],
      about:
        "On the last step, when it is the page being read. A `span`, or an `a` to the page itself.",
    },
  },
  react: ["Breadcrumbs", "Breadcrumb"],
});
