import { contract } from "../../contract.ts";

export default contract({
  name: "progress",
  title: "Progress",
  group: "feedback",
  summary: "Shows how far along something is.",
  element: "div around a label whose for is the id of the bar, the value and the bar",
  parts: {
    value: "How far it is, in words or a number.",
    bar: "The `progress` element. It also works alone, in a table or a row, with an `aria-label`.",
  },
  attributes: {
    value: {
      values: "text",
      about: "On the bar: how much is done. Without it the bar shows only that something happens.",
    },
    max: {
      values: "text",
      about: "On the bar: how much there is, more than 0. Leave both out while that isn't known.",
    },
  },
  react: ["Progress", "ProgressBar"],
});
