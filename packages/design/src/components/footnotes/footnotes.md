Use a footnote for a source, or a remark that only some readers want. If everyone needs it, put it in the sentence. If
it is a warning, use a [notice](../notice/).

## Rules

- **The text has to make sense without it.** Most people never open a note.
- **Put the number after the comma or the period**, with no space before it. It then stays with the word when the line
  breaks. In Astro, keep the sentence in a `<p>`, or a line break before `FootnoteRef` becomes a space.
- **Never put it right after a number.** "40" with a small 1 looks like "401".
- **Number them in the order they appear**, from 1. The list counts by itself, and the number in the text has to match.
- **Keep a note to 1 or 2 sentences.** A longer one is a section that wants a heading.
- **One note, one place.** When a second sentence needs the same note, name the source there again.

## Going there and back

The number is a link to the note, and the arrow at its end is a link back. Both work without script. The note the reader
went to has an accent line beside it, and so has the number after the way back.

The id of a note is a short name, such as `ferry`, and the number in the text has the same name and `-ref`. Links to a
note then still work when another one is added before it.

## From Markdown

The footnotes of GitHub-flavored Markdown look the same, with no classes to add.

## For screen readers

The number is read as "Note 1", and the arrow as "Back to the text". The list is a section with the hidden heading
"Footnotes", so it can be found from anywhere. On a page in another language, set `aria-label` on
`FootnoteRef`, `title` on `Footnotes` and `backLabel` on `Footnote`.
