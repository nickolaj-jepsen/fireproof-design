import { contract } from "../../contract.ts";

export default contract({
  name: "button",
  title: "Button",
  group: "controls",
  summary: "Runs an action where it stands.",
  element: "button, or a when it goes somewhere",
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["frame", "primary", "underline", "icon"],
      default: "frame",
      about:
        "How much it stands out. `primary` is for the one action a form or dialog is for, `underline` for rows and notices, `icon` for a well-known icon on its own.",
    },
  },
  uses: ["icon"],
  react: ["Button", "buttonProps"],
});
