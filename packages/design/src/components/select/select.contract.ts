import { contract } from "../../contract.ts";

export default contract({
  name: "select",
  title: "Select",
  group: "controls",
  summary: "Picks one of many known answers from a list that opens.",
  element: "span around a select",
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["frame", "underline"],
      default: "frame",
      about: "`underline` is for reading pages with few controls.",
    },
    "aria-invalid": {
      values: ["true"],
      about: "On the select, for as long as there is an error.",
    },
  },
  react: ["Select"],
});
