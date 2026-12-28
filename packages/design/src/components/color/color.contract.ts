import { contract } from "../../contract.ts";

export default contract({
  name: "color",
  title: "Color input",
  group: "controls",
  summary: "Takes a color as a hex code, typed or picked.",
  element:
    "span around the swatch and an `fp-input` of type text, in that order. The input has the name and the value that a form sends, a `pattern` for the code, and a `placeholder`, which tells the CSS when it is empty",
  parts: {
    swatch:
      "Shows the color and opens the browser's color picker. An input of type color without a name, with an `aria-label` and `data-fp-script`, because without script it could not change the code.",
  },
  attributes: {
    "data-fp-color": {
      values: "boolean",
      about:
        "The script keeps the code and the swatch in step. A color that is picked comes as `input` and `change` events on the text input. React leaves it out when your state holds the value.",
    },
    "data-variant": {
      prop: "variant",
      values: ["frame", "underline"],
      default: "frame",
      about: "On the text input. `underline` is for reading pages with few controls.",
    },
    "aria-invalid": {
      values: ["true"],
      about: "On the text input, for as long as there is an error.",
    },
  },
  uses: ["input"],
  scripts: ["color"],
  react: ["ColorInput"],
});
