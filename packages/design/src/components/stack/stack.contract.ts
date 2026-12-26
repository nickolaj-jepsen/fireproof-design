import { contract } from "../../contract.ts";

export default contract({
  name: "stack",
  title: "Stack",
  group: "page",
  summary: "Puts blocks under each other, with the space a section has.",
  element: "div, or on the form itself",
  react: ["Stack"],
});
