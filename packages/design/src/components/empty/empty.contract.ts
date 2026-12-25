import { contract } from "../../contract.ts";

export default contract({
  name: "empty",
  title: "Empty",
  group: "feedback",
  summary: "Stands where a list would be, and says how to fill it.",
  element: "div",
  parts: {
    title: "What isn't here.",
    text: "What will be here, and how to start.",
    actions: "The one thing that fills it: an underlined button or link.",
  },
  react: ["Empty"],
});
