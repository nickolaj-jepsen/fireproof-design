import { contract } from "../../contract.ts";

export default contract({
  name: "notice",
  title: "Notice",
  group: "feedback",
  summary: "Says something the reader should know before going on.",
  element: "div",
  parts: {
    title: "What it is about, in a few words. For a notice of more than two sentences.",
    actions: "What the reader can do about it.",
  },
  attributes: {
    "data-tone": {
      prop: "tone",
      values: ["info", "success", "warning", "danger"],
      about: "The color of the line. Without it the notice is a plain aside.",
    },
  },
  react: ["Notice"],
});
