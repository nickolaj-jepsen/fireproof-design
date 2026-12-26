import { contract } from "../../contract.ts";

export default contract({
  name: "gallery",
  title: "Gallery",
  group: "content",
  summary: "Shows one picture of a thing at a time, with small ones under it to choose from.",
  element: "div",
  parts: {
    bar: "Above the pictures: a [segmented](../segmented/) choice between sets, and buttons for the whole gallery.",
    set: "Around the pictures. With a choice in the bar there is one for each answer, in the same order.",
    item: "Around the 3 parts of one picture.",
    picture: "The large picture, an `img` or a `video`. All of them have the same height.",
    caption:
      "A `p` with the words, and a link to the whole file, which opens it in the large view: a button with `data-variant=underline` and `data-fp-gallery-expand`.",
    thumb:
      "The small picture: a `label` around a radio, an `img` with an empty `alt`, and the name in a `span`. The checked radio decides which picture is on show. Leave it out when there is only one.",
    view: "The large view: a closed `dialog` at the end, with an `aria-label`. The script fills it and opens it.",
    head: "The row at the top of it: a `p` for the caption, the count, and the buttons.",
    count: "Which of them it is.",
    large: "Around the picture, an `img` with an empty `alt`. A click on it shows it in full size.",
  },
  attributes: {
    "data-fit": {
      prop: "fit",
      values: ["contain", "cover"],
      default: "contain",
      about:
        "`contain` shows the whole picture with space around it. `cover` is for photos of one shape: the picture fills its place.",
    },
    "data-fp-gallery": { values: "boolean", about: "For the script." },
    "data-fp-gallery-expand": {
      values: "boolean",
      about: "On the link that opens the large view.",
    },
    "data-fp-gallery-step": {
      values: ["-1", "1"],
      about: "On the 2 buttons in the large view that go to the previous and the next picture.",
    },
    "data-fp-gallery-zoom": {
      values: "boolean",
      about:
        "On the button in the large view that shows the picture in full size. It can only be seen when the file is larger than its place.",
    },
    "data-fp-gallery-count": {
      values: "text",
      about: "On the count. The words for it, or nothing for `{n} of {all}`.",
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
  react: ["Gallery"],
});
