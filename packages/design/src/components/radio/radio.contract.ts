import { contract } from "../../contract.ts";

export default contract({
  name: "radio",
  title: "Radio",
  group: "controls",
  summary: "Picks one of a few, with all of them in view.",
  element:
    "label around an input of type radio and its text. Without text, the input has an aria-label",
  parts: {
    hint: "What it means, or what it costs, under the text. Part of the label, so it is read out with it.",
  },
  react: ["Radio", "RadioGroup"],
});
