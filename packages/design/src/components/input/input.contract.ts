import { contract } from "../../contract.ts";

export default contract({
  name: "input",
  title: "Input",
  group: "controls",
  summary: "Takes text, in one line or many.",
  element: "input or textarea",
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["frame", "underline"],
      default: "frame",
      about: "`underline` is for reading pages with few controls.",
    },
    "aria-invalid": {
      values: ["true"],
      about: "For as long as there is an error.",
    },
  },
  react: ["Input", "Textarea"],
});
