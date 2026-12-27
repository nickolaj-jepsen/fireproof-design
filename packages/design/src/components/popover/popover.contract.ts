import { contract } from "../../contract.ts";

export default contract({
  name: "popover",
  title: "Popover",
  group: "controls",
  summary: "Opens something to read or copy in a panel under a button.",
  element:
    "div with an id, popover=auto, role=group and an aria-label, right after the button that opens it",
  attributes: {
    popovertarget: {
      values: "text",
      about: "The id of the panel. On the button that opens it. In React it is `popoverTarget`.",
    },
    "aria-label": {
      values: "text",
      about:
        "What is in it, and of which thing. `aria-labelledby` with the id of words that say it does the same.",
    },
  },
  properties: {
    "--fp-popover-width": {
      prop: "width",
      about: "How wide it is, as far as the window has the room. 24rem unless set.",
    },
  },
  scripts: ["commands"],
  react: ["Popover"],
});
