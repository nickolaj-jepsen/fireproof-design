import { contract } from "../../contract.ts";

export default contract({
  name: "dialog",
  title: "Dialog",
  group: "feedback",
  summary: "Asks for something before anything else can go on.",
  element: "dialog, with an id, and aria-labelledby naming the title",
  parts: {
    head: "The title, and an icon button that closes it.",
    title: "What it asks. An `h2` whose id is the dialog's id and `-title`.",
    body: "What it says or asks for. This is the part that scrolls. With `tabindex=0` the keyboard can scroll it too.",
    actions:
      "The main action first, then the way out. A `form` with `method=dialog` may stand around this and the body: a submit button then closes the dialog.",
  },
  attributes: {
    closedby: {
      values: ["any"],
      about:
        "A click beside it closes it as well. Only where nothing is lost: not around a form, and not for a question.",
    },
    command: {
      values: ["show-modal", "close"],
      about:
        "On a button: what it does to the dialog. Without `commandfor`, `close` closes the nearest dialog.",
    },
    commandfor: { values: "text", about: "On a button: the id of the dialog." },
  },
  properties: {
    "--fp-dialog-width": { prop: "width", about: "The widest it gets. 32rem unless set." },
  },
  uses: ["button", "icon"],
  scripts: ["commands"],
  react: ["Dialog"],
});
