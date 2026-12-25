import { contract } from "../../contract.ts";

export default contract({
  name: "gallery",
  title: "Gallery",
  group: "content",
  summary: "Shows a few pictures of one thing, side by side in a row that scrolls.",
  element: "div",
  parts: {
    row: "Around the pictures, each one a plate. It has an id when a small picture goes to it. The row has `role=group`, an `aria-label` and `tabindex=0`, so the arrow keys scroll it.",
    thumbs: "Small versions of the pictures. A `ul` with `role=list`.",
    thumb:
      "A link to the id of a picture, around a small `img`, whose `alt` is the name of the link.",
  },
  attributes: {
    "data-fp-gallery": {
      values: "boolean",
      about: "On the small pictures. A click then moves only the row, and not the page.",
    },
  },
  uses: ["plate"],
  scripts: ["gallery"],
  react: ["Gallery"],
});
