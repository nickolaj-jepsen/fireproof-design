import { contract } from "../../contract.ts";

export default contract({
  name: "action",
  title: "Action",
  group: "controls",
  summary: "Offers the one thing a page is for.",
  element:
    "a when it goes somewhere or saves a file, or button with type=button. An icon comes first in it",
  parts: {
    label: "The words. The accent line is under them only.",
    note: "What to know before choosing, such as the size of a file.",
    row: "Around the action and quieter ones beside it.",
  },
  attributes: {
    "aria-disabled": {
      values: ["true"],
      about:
        "On a button that is not available, but still in reach of the keyboard. The code that runs the action has to check it.",
    },
  },
  uses: ["icon"],
  react: ["Action", "ActionRow"],
});
