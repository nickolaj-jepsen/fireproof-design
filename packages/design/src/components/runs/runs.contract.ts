import { contract } from "../../contract.ts";

export default contract({
  name: "runs",
  title: "Runs",
  group: "charts",
  summary: "Shows how the last runs of a job ended, and when one failed.",
  element: "div around the head, the text, the strip, the dates and the key",
  parts: {
    head: "The title, and after it a state when there is one to tell.",
    title: "The name of the job. A heading.",
    text: "How many of the runs passed, in a sentence.",
    strip:
      "A span with an empty `i` for each run, the oldest first. It also works alone, in a table or a line of text, with a name of its own.",
    dates: "When the first and the last of the runs were, a span each.",
    key: "A `dl` with a div for each kind of tick that needs words. The `dd` has links to those runs, with commas between them.",
  },
  attributes: {
    "data-state": {
      prop: "runs",
      values: ["failed", "waiting", "running", "off"],
      about:
        "On an `i` of the strip, for a run that didn't simply pass, and on the div in the key that explains it. `waiting` means it waits for a person, and `off` was skipped and leaves a gap.",
    },
    role: {
      values: ["img"],
      about: "On a strip with an `aria-label`.",
    },
    "aria-label": {
      values: "text",
      about: "On a strip that stands alone: how many passed, and when the others were.",
    },
    "aria-hidden": {
      values: ["true"],
      about: "On a strip where the words beside it say the same, as in `fp-runs`.",
    },
  },
  react: ["Runs", "RunsKey", "RunsStrip"],
});
