import { contract } from "../../contract.ts";

export default contract({
  name: "code",
  title: "Code",
  group: "content",
  summary: "Shows code or output that takes more than one line.",
  element: "div",
  parts: {
    head: "What the code is, and the button that copies it.",
    name: "The name of the file, or the language.",
    body: "The `pre` around the `code`. It scrolls sideways, so it has `tabindex=0`, `role=group` and an `aria-label`. With `data-wrap` it has none of them.",
    line: "One line. Needed when a line is marked, or when the code wraps.",
  },
  attributes: {
    "data-wrap": {
      prop: "wrap",
      values: "boolean",
      about:
        "Long lines wrap and don't scroll. For text, logs and prompts, where nothing lines up.",
    },
    "data-mark": {
      prop: "mark",
      values: ["marked", "added", "removed"],
      about: "On a line. `marked` is a line the text is about. The others are what changed.",
    },
    "data-fp-copy-source": {
      values: "boolean",
      about: "On the `code`: what the button copies.",
    },
  },
  properties: {
    "--fp-code-added": {
      about: 'What a screen reader says before an added line, in quotes. `"Added: "` unless set.',
    },
    "--fp-code-removed": { about: 'The same before a removed line. `"Removed: "` unless set.' },
    "--fp-code-indent": {
      prop: "indent",
      about:
        "On a line in code that wraps: how many characters it is indented, so that the rest of it is indented too. 0 unless set.",
    },
  },
  uses: ["copy"],
  scripts: ["copy"],
  react: ["Code", "CodeLine"],
});
