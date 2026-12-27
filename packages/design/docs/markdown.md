Write text in Markdown and let your existing tool parse it. This package draws the result with the design system's
components and has no parser of its own.

| Markdown                                | Becomes                                                                                 |
| --------------------------------------- | --------------------------------------------------------------------------------------- |
| A block of code with a language         | [Code](../src/components/code/code.md) with the language as its name, and a copy button |
| The same with `title="src/theme.ts"`    | Code with that name                                                                     |
| A block without a language, or `text`   | Code without a head                                                                     |
| One line of `sh`                        | [Command](../src/components/command/command.md)                                         |
| A table                                 | [Table](../src/components/table/table.md), with right-aligned numbers at the end        |
| A link that starts with `http`          | [Link](../src/components/link/link.md) to another site                                  |
| A heading                               | The same, or lower with `level`                                                         |
| Text, lists, quotes, pictures and notes | Plain HTML, styled by [Prose](../src/components/prose/prose.md)                         |

## In React

Use [react-markdown](https://github.com/remarkjs/react-markdown) with `markdownComponents`:

```tsx
import "@fireproofed/design/css/footnotes.css";
import { Prose } from "@fireproofed/design/react";
import { markdownComponents } from "@fireproofed/design/react/markdown";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { highlight } from "./highlight";

const components = markdownComponents({ highlight });

export const Text = ({ children }: { children: string }) => (
  <Prose>
    <Markdown remarkPlugins={[remarkGfm]} components={components}>
      {children}
    </Markdown>
  </Prose>
);
```

Call `markdownComponents` once outside your component (inside, React re-renders all text each time). Omit
`footnotes.css` when there are no footnotes. Override individual tags after spreading:
`components={{ ...components, img: Photo }}`.

MDX takes the same `components` prop, but drops code block `title` metadata. For titles, use `rehypeFireproof` alone
(using both doubles every frame). In Next.js, plugins cannot take inline functions: export
`export default () => rehypeFireproof({ highlight })` from a file and pass its path. In Astro, use `rehypeFireproof` for
`.mdx` too.

## In Astro, and without React

`rehypeFireproof` works in any rehype pipeline. In Astro, install `@astrojs/markdown-remark`:

```js
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import { rehypeFireproof } from "@fireproofed/design/rehype";
import { defineConfig } from "astro/config";
import { highlight } from "./src/highlight.ts";

export default defineConfig({
  markdown: {
    syntaxHighlight: false,
    processor: unified({ rehypePlugins: [rehypeHeadingIds, [rehypeFireproof, { highlight }]] }),
  },
});
```

Wrap rendered content in `MarkdownProse`, which brings the styles and copy script:

```astro
---
import MarkdownProse from "@fireproofed/design/astro/MarkdownProse.astro";
import { render } from "astro:content";

const { Content } = await render(Astro.props.entry);
---

<MarkdownProse as="article">
  <Content />
</MarkdownProse>
```

For an HTML string, write `<MarkdownProse set:html={html} />`.

Outside Astro, wrap in `fp-prose`, [start the scripts](frameworks.md), and load `core.css`, `prose.css`, plus `code.css`,
`copy.css`, `command.css`, `table.css`, `link.css`, and `footnotes.css` (or `all.css`). Code already highlighted by
another plugin keeps its colors and gets the frame; some plugins (and `rehype-raw`) drop `title`.

## Colors in code

[Shiki](https://shiki.style) tokenizes code using the Fireproof theme, which outputs CSS custom properties so code is
highlighted once for both themes. Create `highlight` once for the whole site:

```ts
import { fireproof, highlighter } from "@fireproofed/design/shiki";
import { createHighlighter } from "shiki";

export const highlight = highlighter(
  await createHighlighter({ themes: [fireproof], langs: ["ts", "sh", "json"] }),
);
```

The same function goes into [`Code`](../src/components/code/code.md). Run it at build time or on the server (Shiki is
about 100 kB in the browser). In Next.js with `cacheComponents`, mark the code-rendering component `async` with
`"use cache"`, because Shiki reads the clock.

## Options

Both `markdownComponents` and `rehypeFireproof` take the first 3:

| Option         | What it does                                                                          |
| -------------- | ------------------------------------------------------------------------------------- |
| `highlight`    | Colors code blocks. Without it, code is plain                                         |
| `level`        | Heading level for `##` (default 2; pass 3 when under a page heading)                  |
| `words`        | Localized "Copy", "Copied" and screen-reader labels                                   |
| `link`         | React only. Draws internal links with [your router's link](frameworks.md#in-a-router) |
| `urlTransform` | Plugin only. Rewrites link `href` and image `src` (`react-markdown` has its own)      |

With `urlTransform`, Markdown files can link to each other as files and render as site URLs:

```js
rehypeFireproof({ urlTransform: (url) => url.replace(/^([\w-]+)\.md(?=#|$)/, "/$1/") });
```

Astro resolves relative images beside a Markdown file before rehype runs, so `urlTransform` on images only works for
`public/` or external URLs. Raw HTML links and images are untouched.

## What to watch for

- **Untrusted input:** `react-markdown` strips raw HTML and unsafe URLs; `rehypeFireproof` does not. Sanitize before it.
- **Top heading:** strip any leading `#` heading when the page already draws an `<h1>` in `Intro`.
- **Heading ids:** run [rehype-slug](https://github.com/rehypejs/rehype-slug) (or `rehypeHeadingIds` in Astro, as above)
  before `rehypeFireproof`; otherwise Astro generates ids after `rehypeFireproof` and appends `"external-site"` to
  headings that hold external links.
