import { contract } from "../../contract.ts";

export default contract({
  name: "gallery",
  title: "Gallery",
  group: "content",
  summary: "Shows one picture of a thing at a time, with small ones under it to choose from.",
  element: "div with role=group and an aria-label",
  parts: {
    bar: "Above the pictures: buttons for the whole gallery, and the set choice added by the script.",
    set: "Around a named group of pictures when there are 2 or more sets.",
    item: "One picture, a `figure` with `data-name`.",
    picture: "The large picture, an `img`, `video` or drawing. All of them have the same height.",
    caption: "A `figcaption` with a `p`. The script adds the link that opens the large view.",
  },
  attributes: {
    "data-fit": {
      prop: "fit",
      values: ["contain", "cover"],
      default: "contain",
      about:
        "`contain` shows the whole picture with space around it. `cover` is for photos of one shape: the picture fills its place.",
    },
    "data-name": {
      prop: "name",
      values: "text",
      about: "On each item and set: 1 or 2 words for the small picture or the choice.",
    },
    "data-fp-gallery": { values: "boolean", about: "For the script." },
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
  scripts: ["gallery"],
  react: ["Gallery", "GallerySet", "GalleryItem"],
});
