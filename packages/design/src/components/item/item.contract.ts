import { contract } from "../../contract.ts";

export default contract({
  name: "item",
  title: "Item",
  group: "content",
  summary: "Shows one thing with its name and a line of details under it.",
  element: "li",
  parts: {
    list: "Around the items. A `ul` with `role=list`.",
    name: "What it is called. As an `a` it makes the whole item the target.",
    text: "A sentence about it.",
    details: "Short facts under the name, each in its own element.",
    actions: "Buttons for this one item, beside the name.",
  },
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["plain", "card"],
      default: "plain",
      about:
        "`card` gives each one a ground of its own. For items that stand alone, on a page without panels.",
    },
  },
  properties: {
    "--fp-item-detail":
      "The least a detail takes, so that details line up from one item to the next.",
  },
  react: ["Item", "ItemList"],
});
