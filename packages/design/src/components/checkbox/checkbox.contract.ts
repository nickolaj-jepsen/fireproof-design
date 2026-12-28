import { contract } from "../../contract.ts";

export default contract({
  name: "checkbox",
  title: "Checkbox",
  group: "controls",
  summary: "Says yes or no to one thing, or picks any number from a short list.",
  element:
    "label around an input of type checkbox and its text. Without text, the input has an aria-label",
  parts: {
    count:
      "How many things it stands for, after the text and before an error or a hint. The row is then as wide as its place, with the count at the end. Part of the label, so it is read out with it.",
    error: "What is wrong and how to fix it, under the text. Part of the label as well.",
    hint: "What to know before checking it, under the text. Part of the label, so it is read out with it.",
  },
  attributes: {
    "aria-invalid": {
      values: ["true"],
      about:
        "On the input, for as long as there is an error. The text of the error is under the box, or in the field set around a few of them.",
    },
  },
  react: ["Checkbox"],
});
