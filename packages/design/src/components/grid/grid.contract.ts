import { contract } from "../../contract.ts";

export default contract({
  name: "grid",
  title: "Grid",
  group: "content",
  summary: "Shows many things at once, each with a picture and a name.",
  element: "ul with role=list",
  parts: {
    tile: "One thing. A `li`.",
    picture:
      "Around the picture: an `img` with an `alt`, a `video` or an `svg`. The `alt` is empty when the name says enough. The frame has the same shape in every tile.",
    name: "What it is called. As an `a` it makes the whole tile the target.",
    text: "One sentence, when the picture and the name don't say enough.",
    meta: "Short facts under the name. Give each its own element when there are 2.",
  },
  attributes: {
    "data-fit": {
      prop: "fit",
      values: ["cover", "contain"],
      default: "cover",
      about:
        "`cover` fills the frame and cuts off what is outside. `contain` shows the whole picture with space around it, for parts and drawings.",
    },
  },
  properties: {
    "--fp-grid-min": { prop: "min", about: "The least width of a tile. 16rem unless set." },
    "--fp-grid-ratio": { prop: "ratio", about: "The shape of the pictures. 3 / 2 unless set." },
  },
  react: ["Grid", "GridTile"],
});
