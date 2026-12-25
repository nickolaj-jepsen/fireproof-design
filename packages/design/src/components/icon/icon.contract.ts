import { contract } from "../../contract.ts";
import { icons } from "../../icons.ts";

export default contract({
  name: "icon",
  title: "Icon",
  group: "content",
  summary: "Draws a small sign beside a word.",
  element: "span, empty",
  attributes: {
    "data-icon": { prop: "name", values: Object.keys(icons), about: "Which drawing." },
  },
  properties: {
    "--fp-icon": { prop: "size", about: "How large it is. 1rem unless set." },
    "--fp-icon-shape": {
      about: "A drawing of your own, as a url() to an SVG. Only its shape counts, not its colors.",
    },
  },
  react: ["Icon"],
});
