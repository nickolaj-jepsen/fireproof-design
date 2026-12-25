import { contract } from "../../contract.ts";

export default contract({
  name: "tabs",
  title: "Tabs",
  group: "controls",
  summary: "Shows one of a few parts at a time, in the same place.",
  element: "div",
  parts: {
    list: "The row of tabs. A `ul` with an `aria-label`, and the first element in the tabs.",
    tab: "An `a` in a `li`, whose `href` is the id of its panel.",
    panel: "What the tab shows. A `section` with an id.",
    title:
      "A heading at the start of the panel, with the words of the tab. It shows where there is no script.",
  },
  attributes: {
    "data-fp-tabs": {
      prop: "url",
      values: ["url"],
      about:
        "Always there, also without a value: the script finds the tabs by it. With `url` the script keeps the chosen tab in the address.",
    },
    "data-variant": {
      prop: "variant",
      values: ["rule", "underline"],
      default: "rule",
      about:
        "`rule` has a hairline under the whole row. `underline` has only the mark of the chosen tab, for a small choice inside something else.",
    },
  },
  scripts: ["tabs"],
  react: ["Tabs", "TabList", "Tab", "TabPanel"],
});
