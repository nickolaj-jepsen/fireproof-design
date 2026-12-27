Use contents in the rail of a long page (3 or more headings, at most 2 levels) to show its outline and reading position.
For links to other pages, use [nav](../nav/).

## Headings

Pass `headings` as `{ depth, slug, text }[]` (in Astro, from `render(entry)` or `getHeadings()`, with rich heading
markup in a slot named after `slug`; elsewhere, `rehype-slug` generates matching `id` values). Filter out deeper
headings and GFM's hidden `footnote-label`:

```astro
<Contents headings={headings.filter((h) => h.depth < 4 && h.slug !== "footnote-label")} />
```

Vite may warn about `:target-current` during CSS minification; the rule still ships intact.

## Placement and scroll spy

- **Never put contents before the title on a phone:** either place the [intro](../intro/) above both columns of
  [Page](../page/), or place `Contents` directly under the intro without a rail. On narrow screens it renders only top
  level links (or multi-column where wide enough).
- **Scroll padding:** the active mark extends `var(--fp-reach)` before the text, so any scrolling rail needs at least
  that much inline padding.
- **Active heading:** the script marks the last heading above a third of the viewport (shifting down near the bottom of
  the page); clicked links stay marked until further scroll.
