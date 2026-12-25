import { contract } from "../../contract.ts";

export default contract({
  name: "filter",
  title: "Filter",
  group: "controls",
  summary: "Searches a list that is already on the page, as the reader types.",
  element: "div with data-fp-script, right before the list or in the head of its section",
  parts: {
    field:
      "Around the icon, the input, the key and the button that clears it, in that order. The input has `type=search`, `autocomplete=off`, an `aria-label` and a `placeholder`, which tells the CSS when the field is empty.",
    clear:
      "The button that clears it, with `data-fp-filter-clear`. Its name is in its `title` and in a hidden text.",
    key: "The `/` at the end of an empty field, when that key goes to it. A `kbd` with `aria-hidden=true`.",
    count:
      'How many match: "12 of 40". A `span` with `data-fp-filter-count`, empty until there is something in the field.',
    none: "What it says when nothing matches. A `p` with `data-fp-filter-none` and `hidden`, last in the filter. After the list instead when the filter is in a head.",
  },
  attributes: {
    "data-fp-filter": {
      prop: "list",
      values: "text",
      about:
        "On the input: the id of the list, grid or table. Its items are its children, or the rows in the body of a table.",
    },
    "data-fp-filter-url": {
      prop: "url",
      values: "text",
      about: "On the input: keeps the search in the address, under this name.",
    },
    "aria-keyshortcuts": {
      prop: "slash",
      values: ["/"],
      about: "On the input: the key `/` goes to it. As a React prop it is there or not.",
    },
    "data-fp-filter-count": {
      prop: "count",
      values: "text",
      default: "{shown} of {all}",
      about: "On what shows the count: its wording, for a page in another language.",
    },
    "data-fp-filter-none": { values: "boolean", about: "On what shows when nothing matches." },
    "data-fp-filter-term": {
      values: "boolean",
      about: "On an empty `span` in that text, which repeats the search.",
    },
    "data-fp-filter-clear": { values: "boolean", about: "On a button that clears the search." },
    "data-fp-filter-item": {
      values: "boolean",
      about:
        "On each item, when they are not the children of the list, such as in groups. A group without a match is hidden.",
    },
    "data-fp-filter-words": {
      values: "text",
      about: "On an item: more words that find it, which are not in its text.",
    },
  },
  uses: ["button", "icon", "input"],
  scripts: ["filter"],
  react: ["Filter", "FilterNone", "matches"],
});
