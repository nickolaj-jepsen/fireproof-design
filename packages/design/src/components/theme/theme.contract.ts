import { contract } from "../../contract.ts";

export default contract({
  name: "theme",
  title: "Theme picker",
  group: "page",
  summary: "Lets the reader choose the light theme, the dark one, or the one their system uses.",
  element: "segmented choice between 3 radios",
  attributes: {
    "data-fp-theme": {
      values: "boolean",
      about:
        "Connects the radios inside to the theme of the page. Always there. Their values are `system`, `light` and `dark`.",
    },
    "data-fp-script": {
      values: "boolean",
      about: "Hides it when script is off, because it can't work then. Always there.",
    },
  },
  uses: ["segmented"],
  scripts: ["marks", "theme"],
  react: ["ThemePicker"],
});
