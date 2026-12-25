import { contract } from "../../contract.ts";

export default contract({
  name: "files",
  title: "Files",
  group: "content",
  summary: "Lists files to download or look at, in folders when there are some.",
  element: "ul with role=list and the class `fp-list`, around rows with the class `fp-list-row`",
  parts: {
    name: "The name of the file, beside the class `fp-list-name`. As an `a` it makes the whole row the target.",
    end: "The size and the actions, beside the class `fp-list-end`.",
    folder:
      "A `li` with the name of a folder, in a `div` with the class `fp-list-row`, and the files in it.",
    title: "The name of the folder, beside the class `fp-list-name`.",
    inside: "The files of the folder. A `ul` with `role=list`.",
  },
  attributes: {
    "aria-current": {
      prop: "current",
      values: ["page"],
      about: "On the name of the file that is on this page.",
    },
  },
  uses: ["list"],
  react: ["Files", "FileRow", "FileFolder"],
});
