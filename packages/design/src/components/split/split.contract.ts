import { contract } from "../../contract.ts";

export default contract({
  name: "split",
  title: "Split",
  group: "charts",
  summary: "Shows how one whole divides into 2 to 5 parts.",
  element:
    "dl, with a div for each part around its dt and dd. The dt is the name, and the dd its number. The largest part comes first",
  attributes: {
    "data-state": {
      prop: "state",
      values: ["failed", "warning"],
      about:
        "On a part that needs attention. It is then taller and has a color, and its name is an `fp-state`. Leave both out when its number is 0.",
    },
    "data-main": {
      prop: "main",
      values: "boolean",
      about: "On the part that the sentence above is about. It is in ink, and the rest is gray.",
    },
  },
  properties: {
    "--fp-split-value": {
      prop: "value",
      about: "On each part: how much it is, as a number without a unit. No total is needed.",
    },
    "--fp-split-number": {
      prop: "numberWidth",
      about: "How wide the numbers are: `5ch` for 1,284. 3ch unless set.",
    },
  },
  uses: ["state"],
  react: ["Split", "SplitPart"],
});
