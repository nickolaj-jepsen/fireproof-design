import { contract } from "../../contract.ts";

export default contract({
  name: "menu",
  title: "Menu",
  group: "controls",
  summary: "Opens a short list of actions from a button.",
  element: "div with an id and popover=auto, right after the button that opens it",
  parts: {
    group: "Items that belong together. A `ul` with `role=list`.",
    item: "One action, in a `li`. A `button`, or an `a` when it goes somewhere.",
  },
  attributes: {
    popovertarget: {
      prop: "popoverTarget",
      values: "text",
      about: "The id of the menu. On the button that opens it, and on each item that closes it.",
    },
    popovertargetaction: {
      prop: "popoverTargetAction",
      values: ["hide"],
      about: "On an item: choosing it closes the menu. `MenuItem` sets it.",
    },
    "aria-disabled": {
      values: ["true"],
      about:
        "On an item that is not available, but still in reach of the keyboard. The code that runs the action has to check it.",
    },
  },
  uses: ["icon"],
  scripts: ["commands"],
  react: ["Menu", "MenuGroup", "MenuItem"],
});
