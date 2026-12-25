import { contract } from "../../contract.ts";

export default contract({
  name: "footnotes",
  title: "Footnotes",
  group: "content",
  summary: "Keeps a side remark or a source out of the sentence, at the end of the text.",
  element:
    "section with an id and aria-labelledby, around a heading with the class fp-visually-hidden and an ol. Each note is an li with an id",
  parts: {
    ref: "The number in the text. A `sup` around the link, whose id is the note's id and `-ref`. The `aria-label` of the link says that it is a note.",
    back: "The link at the end of a note, back to the number. Its words are in a `span` with the class `fp-visually-hidden`, and the arrow is drawn.",
  },
  react: ["Footnotes", "Footnote", "FootnoteRef"],
});
