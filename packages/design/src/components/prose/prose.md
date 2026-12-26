Put prose around text that people read from start to end, such as an article, a README or a help page. It styles plain
HTML, so what Markdown gives needs no classes. For a few words in a panel, use the text of the component that is there.

## Rules

- **Prose goes around text, not around a page.** It holds lines at a width that is easy to read, and a list or a table
  of things often needs more.
- **Begin at `h2`.** The title of the page is outside, in the [intro](../intro/). An `h2` starts a section and gets a
  line above it. Skip no level, because a screen reader lists the headings as an outline.
- **Lead with the answer.** The first sentence of a section says the thing, and the rest explains it.
- **Use a list for 3 or more things of the same kind.** Fewer read better as a sentence.
- **Use `strong` for the word a reader looks for**, once or twice in a section. When everything is strong, nothing is.
- **Don't add margins to what is inside.** All the space comes from prose, so the rhythm is the same on every page.

## Components inside

Any component can go between the paragraphs. It keeps its own look, and prose sets only the space above it. Plain HTML
inside a component is not touched.

A plain table scrolls by itself on a phone, but the keyboard can't reach that everywhere. Put a wide one in a
[table](../table/), and let [`rehypeFireproof`](../../../docs/markdown.md) do that for the ones in Markdown.

## Which element

It's a `div`. Use `as="article"`, or an `article`, for a text that makes sense on its own, such as a post. When the page
already has an `article` around the title and the text, prose stays a `div`.

## Which size

Set `size`, or `data-size`.

| Size                 | Use it for                                       |
| -------------------- | ------------------------------------------------ |
| Regular, the default | A page people came to read                       |
| `small`              | Text in a panel, a dialog, a changelog or an app |

## Footnotes

Prose needs the stylesheet of [footnotes](../footnotes/), which also styles the ones that GitHub-flavored Markdown
makes. In Astro it comes along.

## From Markdown

In Astro, use `MarkdownProse` around the `<Content />` of an entry, or give it the HTML that you have as text:

```astro
<MarkdownProse as="article">
  <Content />
</MarkdownProse>
<MarkdownProse size="small" set:html={html} />
```

It is `Prose` with the styles and the script for what [`rehypeFireproof`](../../../docs/markdown.md) makes of the code, the
tables and the links. `Prose` by itself is enough for text without any. In React the components for Markdown bring them.
