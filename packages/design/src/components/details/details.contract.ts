import { contract } from "../../contract.ts";

export default contract({
  name: "details",
  title: "Details",
  group: "content",
  summary: "Keeps something out of the way until the reader opens it.",
  element: "details",
  parts: {
    summary: "What is inside, in a few words. A `summary`.",
    body: "What opens.",
  },
  attributes: {
    open: {
      values: "boolean",
      about: "It starts open. The browser adds and removes it as the reader opens and closes.",
    },
    name: {
      values: "text",
      about: "Those with the same name close each other, so that only one is open.",
    },
  },
  react: ["Details"],
});
