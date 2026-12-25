import { contract } from "../../contract.ts";

export default contract({
  name: "input",
  title: "Input",
  group: "controls",
  summary: "Takes text, in one line or several.",
  element: "input or textarea",
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["frame", "underline"],
      default: "frame",
      about: "`underline` is for reading pages with few controls.",
    },
  },
  react: ["Input", "Textarea"],
});
