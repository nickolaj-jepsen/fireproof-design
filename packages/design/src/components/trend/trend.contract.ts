import { contract } from "../../contract.ts";

export default contract({
  name: "trend",
  title: "Trend",
  group: "charts",
  summary: "Shows which way a number goes, in a drawing the size of a word.",
  element:
    'svg with viewBox="0 0 100 100" and preserveAspectRatio="none", around 2 paths: a stroke for each value but the last, and the last one. In a sentence it is in a span without a class, with its number',
  parts: {
    last: "The path of the last value, which is the number beside it.",
  },
  attributes: {
    role: {
      values: ["img"],
      about: "Always `img`, unless it has `aria-hidden`.",
    },
    "aria-label": {
      values: "text",
      about: "How many values there are and what shape they have: “12 weeks, rising”.",
    },
    "aria-hidden": {
      values: ["true"],
      about: "In place of a role and a name, when the words around it say the same.",
    },
  },
  properties: {
    "--fp-trend-count": {
      prop: "values",
      about: "How many values there are, also those that are not known. It sets the width.",
    },
  },
  react: ["Trend"],
});
