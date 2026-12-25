import { contract } from "../../contract.ts";

export default contract({
  name: "state",
  title: "State",
  group: "feedback",
  summary: "Says how a thing is, in a word.",
  element: "span",
  attributes: {
    "data-state": {
      prop: "state",
      values: ["done", "failed", "running", "waiting", "warning", "queued", "on", "off"],
      about:
        "Picks the color and the mark. `waiting` means it waits for a person. Without it, the state is a plain label.",
    },
    "data-variant": {
      prop: "variant",
      values: ["mark", "tag", "tint"],
      default: "mark",
      about:
        "`mark` in lists, `tag` where it stands alone, such as beside a title, `tint` when state is the main thing people scan for.",
    },
  },
  react: ["State"],
});
