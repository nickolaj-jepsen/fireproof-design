import { contract } from "../../contract.ts";

export default contract({
  name: "link",
  title: "Link",
  group: "content",
  summary: "Goes to another page, from a sentence or a list of links.",
  element: "a",
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["underline", "quiet"],
      default: "underline",
      about:
        "`quiet` has no underline until the pointer is on it. For a list of links, where the place already says what they are.",
    },
    rel: {
      prop: "external",
      values: ["external"],
      about:
        "`external` adds the icon for another site. Say it in words too, in a span with `fp-visually-hidden` at the end of the link.",
    },
  },
  react: ["Link"],
});
