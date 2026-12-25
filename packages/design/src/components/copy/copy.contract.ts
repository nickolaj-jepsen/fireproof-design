import { contract } from "../../contract.ts";

export default contract({
  name: "copy",
  title: "Copy",
  group: "controls",
  summary: "Copies a value, and says so where it stands.",
  element: "button",
  parts: {
    label: "What it copies. With `icon` it is hidden, and it is still the name of the button.",
    done: "What it says for 2 seconds after. It has `aria-hidden`, because the script reads it out.",
  },
  attributes: {
    "data-variant": {
      prop: "variant",
      values: ["underline", "icon"],
      default: "underline",
      about: "`icon` hides the label, for a row of many.",
    },
    "data-fp-copy": {
      prop: "value",
      values: "text",
      about:
        "What to copy. When it is empty, the button copies the text of the `data-fp-copy-source` nearest to it.",
    },
    "data-fp-copy-source": {
      values: "boolean",
      about: "On the element whose text is copied, and not on the button.",
    },
    "data-fp-copy-failed": {
      prop: "failed",
      values: "text",
      about:
        "What a screen reader says when the browser doesn't allow it. It asks to select the text and copy it by hand unless set.",
    },
    "data-fp-copied": {
      values: "boolean",
      about: "There for 2 seconds after it copied. The script sets it.",
    },
    "data-fp-script": {
      values: "boolean",
      about: "Always there. It hides the button where there is no script.",
    },
  },
  properties: {
    "--fp-copy-align": {
      about:
        "`end` when the button stands at the end of a row, so that the shorter label is at the edge.",
    },
  },
  scripts: ["copy"],
  react: ["CopyButton"],
});
