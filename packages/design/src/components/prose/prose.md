Put prose around running text (articles, READMEs, help pages) so plain HTML and Markdown output get styled without
classes. Short UI copy uses its enclosing component's styles instead.

- **Scope:** wrap running text, not a whole page (`Prose` caps line length at `--fp-measure`).
- **Headings start at `h2`** (the page `h1` belongs in [Intro](../intro/)). Do not add margins to children: prose owns
  vertical spacing.
- **Embedded components:** any Fireproof component can sit between paragraphs and keeps its own styles. Wrap wide tables
  in [Table](../table/) (handled automatically by [`rehypeFireproof`](../../../docs/markdown.md)) so keyboard users can
  scroll them.
- **Element:** defaults to `<div>`; use `as="article"` for standalone posts unless an outer `<article>` already wraps
  title and text.
- **Footnotes:** requires the [footnotes](../footnotes/) stylesheet (brought automatically in Astro).

## From Markdown (Astro)

Wrap rendered Markdown or HTML strings in `MarkdownProse`, which adds the styles and copy script for
[`rehypeFireproof`](../../../docs/markdown.md) output (`Prose` alone suffices for plain text; in React,
`markdownComponents` brings them):

```astro
<MarkdownProse as="article">
  <Content />
</MarkdownProse>
<MarkdownProse size="small" set:html={html} />
```
