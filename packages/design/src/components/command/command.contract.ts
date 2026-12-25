import { contract } from "../../contract.ts";

export default contract({
  name: "command",
  title: "Command",
  group: "content",
  summary: "Shows one shell command, ready to copy.",
  element: "div",
  parts: {
    text: "The command. A `code`. The `$` before it is drawn, so it is never copied.",
    word: "Around a word with a hyphen, such as `--output`, so that a long command doesn't break inside it. The components add it.",
  },
  attributes: {
    "data-fp-copy-source": {
      values: "boolean",
      about: "On the `code`: what the button copies.",
    },
  },
  uses: ["copy"],
  scripts: ["copy"],
  react: ["Command"],
});
