import { contract } from "../../contract.ts";

export default contract({
  name: "gallery",
  title: "Gallery",
  group: "content",
  summary: "Shows one picture of a thing at a time, with small ones under it to choose from.",
  element: "div with role=group and an aria-label",
  parts: {
    bar: "Above the pictures: a [segmented](../segmented/) choice between sets, and buttons for the whole gallery.",
    set: "Around the pictures. With a choice in the bar there is one for each answer, in the same order.",
    item: "Around the 3 parts of one picture.",
    picture:
      "The large picture: an `img`, a `video` or anything else. All of them have the same height.",
    caption:
      "A `p` with the words, and a link to the whole file, which opens it in the large view: a button with `data-variant=underline` and `data-fp-gallery-expand`.",
    thumb:
      "The small picture: a `label` around a radio, an `img` with an empty `alt`, and the name in a `span`. The checked radio decides which picture is on show, so each set has a name of its own for its radios.",
  },
  attributes: {
    "data-fit": {
      prop: "fit",
      values: ["contain", "cover"],
      default: "contain",
      about:
        "`contain` shows the whole picture with space around it. `cover` is for photos of one shape: the picture fills its place.",
    },
    "data-fp-gallery": { values: "boolean", about: "For the script, which adds the large view." },
    "data-fp-gallery-expand": {
      values: "boolean",
      about: "On the link that opens the large view.",
    },
    "data-fp-gallery-words": {
      prop: "words",
      values: "text",
      about:
        "The words of the large view in another language, as JSON: `previous`, `next`, `zoom`, `close`, and `count` for `{n} of {all}`.",
    },
  },
  properties: {
    "--fp-gallery-height": {
      prop: "height",
      about:
        "How tall the large picture is. A little over half the window unless set, and never taller than wide.",
    },
    "--fp-gallery-ratio": {
      prop: "ratio",
      about:
        "The shape of the small pictures, such as `3 / 2`, and with `cover` of the large one too. Square unless set.",
    },
  },
  uses: ["button", "icon", "segmented"],
  scripts: ["gallery"],
  react: ["Gallery", "GallerySet", "GalleryItem"],
});
