Use contents on a page long enough to scroll through, in the rail beside it. It shows what the page holds before anyone
reads it, and where they are while they do. For links to other pages, use a [nav](../nav/).

## Rules

- **From 3 headings.** With fewer, the page shows them itself.
- **The same words as the headings, in the same order.** People look for what they just read here. If a heading is too
  long for the list, it's also too long for the page.
- **2 levels at most.** A third makes the list as long as the page it should save people from.
- **One list in a page.** Leave it out when a [nav](../nav/) beside it already lists the same headings.

## The headings

Give `headings` what a Markdown tool gives: a list of `{ depth, slug, text }`. In Astro that is
`headings` from `render(entry)`, or `getHeadings()` of a Markdown file. There a heading with markup goes in a slot named
after its `slug`. With another tool, rehype-slug puts an `id` on each heading, and that `id` is the `slug`.

Leave out the depths you don't want in the list, and in a text with footnotes also the hidden heading above them:

```astro
<Contents headings={headings.filter((h) => h.depth < 4 && h.slug !== "footnote-label")} />
```

Vite can warn about `:target-current` when it makes the CSS smaller. The rule arrives as it should.

## In a narrow page

It is a plain list, open from the start, and it belongs above the text it lists. In a rail that comes before the main
part, it would also come before the title of the page on a phone. So use a [page](../page/) with the title above both
columns, or leave the rail out and put the list right after the [intro](../intro/).

On a phone it shows only the first level, so that the text isn't pushed too far down. Where there is room, the list
splits into columns. None of this needs script, and there is nothing to open.

The mark stands `var(--fp-reach)` before the words, so a rail that scrolls needs that much padding, or the mark is cut
off.

## The mark

It is on the last heading above a line a third of the way down the window. That follows what fills the screen, and not
what has just left it. The line moves down at the end of the page, so short sections there are marked too. A link that
was clicked stays marked until the reader scrolls on. Before the first heading, nothing is marked. The mark moves along the hairline to the next link.

## For screen readers

The nav has a name, in `label`, or `aria-label` in HTML, and `aria-current="true"` says which heading the reader is at. The title
is hidden from them, because the name already says it.
