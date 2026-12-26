import { contract } from "../../contract.ts";

export default contract({
  name: "button",
  title: "Button",
  group: "controls",
  summary: "Runs an action where it stands.",
  element: "button with type=button, or a when it goes somewhere",
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["frame", "primary", "underline", "icon"],
      default: "frame",
      about:
        "How much it stands out. `primary` is for the one action a form or dialog is for, `underline` for the rows of a list or a table and for notices, `icon` for a well-known icon on its own. The label of that one is in a span with `fp-visually-hidden`, after the icon.",
    },
    "aria-disabled": {
      values: ["true"],
      about:
        "Not available, but still in reach of the keyboard. The code that runs the action has to check it.",
    },
    "aria-pressed": {
      values: ["true", "false"],
      about: "On a button that turns something on and off: whether it is on.",
    },
    "aria-busy": {
      values: ["true"],
      about:
        "The action is running. Keeps the button in reach of the keyboard; the code that runs the action ignores a second press.",
    },
  },
  uses: ["icon"],
  react: ["Button"],
});
