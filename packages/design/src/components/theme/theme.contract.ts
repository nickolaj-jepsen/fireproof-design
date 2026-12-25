import { contract } from "../../contract.ts";

export default contract({
  name: "theme",
  title: "Theme picker",
  group: "page",
  summary: "Lets the reader choose the light theme, the dark one, or the one their system uses.",
  element: "fieldset with a hidden legend, around a segmented choice between radios",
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
  scripts: ["theme"],
  react: ["ThemePicker"],
});
