import { contract } from "../../contract.ts";

export default contract({
  name: "prose",
  title: "Prose",
  group: "content",
  summary: "Sets running text, such as the HTML that Markdown gives.",
  element: "div, or article",
  attributes: {
    "data-size": {
      prop: "size",
      values: ["regular", "small"],
      default: "regular",
      about: "`small` is for text in a panel or an app, at the size of the interface around it.",
    },
  },
  uses: ["footnotes"],
  react: ["Prose"],
  astro: ["MarkdownProse"],
});
