import { contract } from "../../contract.ts";

export default contract({
  name: "swatches",
  title: "Swatches",
  group: "content",
  summary: "Shows the few colors that a theme or a filament is made of.",
  element:
    "span with aria-hidden=true, or with role=img and an aria-label where no words say what it shows",
  parts: {
    color: "One color. An empty `span`.",
  },
  properties: {
    "--fp-swatches-color": {
      prop: "colors",
      about: "On each `fp-swatches-color`: any CSS color, also as a `var()` that changes later.",
    },
    "--fp-icon": { about: "How large a square is. 1rem unless set, as an icon." },
  },
  react: ["Swatches"],
});
