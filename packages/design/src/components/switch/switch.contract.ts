import { contract } from "../../contract.ts";

export default contract({
  name: "switch",
  title: "Switch",
  group: "controls",
  summary: "Turns one thing on or off, at once.",
  element:
    "label around an input of type checkbox with role=switch, and its text. Without text, the input has an aria-label",
  parts: {
    hint: "What to know before turning it on, under the text. Part of the label, so it is read out with it.",
  },
  attributes: {
    "data-layout": {
      prop: "layout",
      values: ["inline", "row"],
      default: "inline",
      about:
        "`row` is for a page of settings: the text at the start, the switch at the end, and a hairline under it. It is as tall as a field in the same group. Set it on the group, and every switch in it has it.",
    },
    switch: {
      values: "boolean",
      about: "On the input, always there. Safari makes a switch of it by this.",
    },
  },
  react: ["Switch"],
});
