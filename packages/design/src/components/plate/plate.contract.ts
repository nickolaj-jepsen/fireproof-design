import { contract } from "../../contract.ts";

export default contract({
  name: "plate",
  title: "Plate",
  group: "content",
  summary: "Shows a picture in a hairline frame, with a caption when it needs one.",
  element: "figure",
  parts: {
    frame:
      "Around the picture: a `div`, or an `a` that goes to the full size. An `img` in it has an `alt` and its `width` and `height`. An `svg` has `role=img` and an `aria-label`.",
    caption: "What the picture shows. A `figcaption`.",
    credit: "Who made it, at the end of the caption.",
  },
  attributes: {
    "data-ground": {
      prop: "ground",
      values: ["none", "raised"],
      about:
        "For a drawing or a picture without a background. It gets space around it and the width of the column. `none` leaves it on the ground of the page, and `raised` sets it off.",
    },
  },
  properties: {
    "--fp-plate-height": {
      prop: "maxHeight",
      about:
        "The most height a picture takes, such as `70svh`. No limit unless set. The frame keeps its width.",
    },
  },
  react: ["Plate"],
});
