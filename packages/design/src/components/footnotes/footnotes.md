Use footnotes for sources or side remarks that only some readers want. Warnings belong in a [notice](../notice/).

- **Astro spacing trap:** place `FootnoteRef` right after punctuation with no space; in Astro, keep the sentence inside
  a `<p>` or a line break before `FootnoteRef` turns into a space.
- **Stable ids:** use semantic note ids (such as `ferry`, with ref id `ferry-ref`) rather than numbers so inserting an
  earlier note does not break links.
- **Markdown:** GitHub-flavored Markdown footnotes get the same styling automatically with no extra classes.
- **Localization:** set `aria-label` on `FootnoteRef`, `title` on `Footnotes`, and `backLabel` on `Footnote`.
