import { contract } from "../../contract.ts";

export default contract({
  name: "item",
  title: "Item",
  group: "content",
  summary: "Shows one thing with its name and a line of facts under it.",
  element: "li",
  parts: {
    list: "Around the items. A `ul` with `role=list`.",
    name: "What it is called. As an `a` it makes the whole item the target.",
    text: "A sentence about it.",
    meta: "Short facts under the name, each in an element of its own.",
    actions: "Buttons for this one item, beside the name.",
  },
  attributes: {
    "aria-current": {
      prop: "current",
      values: ["true"],
      about:
        "On the name: this is the one that is open beside the list. `page` when the items are pages and it is this one.",
    },
    "data-variant": {
      prop: "variant",
      values: ["plain", "card"],
      default: "plain",
      about:
        "`card` gives each one a ground of its own. For items that stand alone, on a page without panels.",
    },
  },
  properties: {
    "--fp-item-meta": {
      prop: "metaWidth",
      about:
        "On the list: the least width of each fact, so that they line up from one item to the next.",
    },
  },
  react: ["Item", "ItemList"],
});
