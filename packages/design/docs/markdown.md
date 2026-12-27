Write the text in Markdown, and let the tool you use already read it. This package draws the result: code gets its colors,
its name and a copy button, a wide table scrolls inside itself, and a link to another site says so. It has no parser of its
own.

| Markdown                                | Becomes                                                                                 |
| --------------------------------------- | --------------------------------------------------------------------------------------- |
| A block of code with a language         | [Code](../src/components/code/code.md) with the language as its name, and a copy button |
| The same with `title="src/theme.ts"`    | Code with that name                                                                     |
| A block without a language, or `text`   | Code without a head                                                                     |
| One line of `sh`                        | [Command](../src/components/command/command.md)                                         |
| A table                                 | [Table](../src/components/table/table.md), with right-aligned numbers at the end        |
| A link that starts with `http`          | [Link](../src/components/link/link.md) to another site                                  |
| A heading                               | The same, or lower with `level`                                                         |
| Text, lists, quotes, pictures and notes | What it was. [Prose](../src/components/prose/prose.md) styles it                        |

## In React

Use [react-markdown](https://github.com/remarkjs/react-markdown), and give it these components:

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

Call `markdownComponents` once, outside of your component. Inside, React would draw all of the text again each time. Leave
the stylesheet out when the text has no footnotes. In a server component none of this goes to the browser, apart from the
script that copies.

MDX takes the same ones, `<Post components={components} />`, but doesn't pass on the `title` of a block of code. For titles
use `rehypeFireproof` from below, as one of the `rehypePlugins`, and no components. Next.js can't pass a function to a
plugin: put `export default () => rehypeFireproof({ highlight })` in a file, and give it the full path of that file. In Astro, use it for `.mdx` too. With
both the plugin and the components, everything gets 2 frames.

To draw something in your own way, add it after them: `components={{ ...components, img: Photo }}`.

## In Astro, and without React

`rehypeFireproof` does the same to the HTML, in every tool that takes rehype plugins. For Astro, also install
`@astrojs/markdown-remark`:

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

In Astro, put the text in a `MarkdownProse`. It is [`Prose`](../src/components/prose/prose.md) with the styles for all of
this, and the script for the copy button:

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

For HTML that you have as text, write `<MarkdownProse set:html={html} />`.

Elsewhere, put the text in a `fp-prose`, and [start the scripts](frameworks.md) for the copy button. The page needs
`css/core.css` and `css/prose.css`, and `code.css`, `copy.css`, `command.css`, `table.css`, `link.css` and `footnotes.css`
for what the text has. `all.css` has them all.

Code that another plugin has colored before this one keeps its colors, and gets the frame. Some drop the `title` on the way,
and so does rehype-raw.

## Colors in code

[Shiki](https://shiki.style) finds the words, and the theme in this package gives them colors from the page. They are right
in both themes, so the code is read once. Make `highlight` once for the whole site, with the languages you use:

```ts
import { fireproof, highlighter } from "@fireproofed/design/shiki";
import { createHighlighter } from "shiki";

export const highlight = highlighter(
  await createHighlighter({ themes: [fireproof], langs: ["ts", "sh", "json"] }),
);
```

The same function goes in a [Code](../src/components/code/code.md) that you write yourself. Do it in the build or on the
server: in the browser, Shiki alone is about 100 kB. In Next.js with `cacheComponents`, make the component that
draws the code `async` and put `"use cache"` in it, because Shiki reads the clock and the build stops there.

## Options

Both take the first 3.

| Option         | What it does                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `highlight`    | Colors the code. Without it, the code is plain                                                        |
| `level`        | The level a `##` gets. 3 when the text stands under a heading of the page. 2 unless set               |
| `words`        | "Copy", "Copied" and what a screen reader says, for a text in another language                        |
| `link`         | Only in React. Draws the links that stay on the site, such as [the one of your router](frameworks.md) |
| `urlTransform` | Only in the plugin. Gives a link or a picture another address. react-markdown has its own             |

With `urlTransform`, files can link to each other as files, and the site shows them as pages. It gets the address, and `href`
for a link or `src` for a picture:

```js
rehypeFireproof({ urlTransform: (url) => url.replace(/^([\w-]+)\.md(?=#|$)/, "/$1/") });
```

Astro looks for the pictures beside a text before this runs. The file has to be at the address in the text, and the new one
is for something in `public/` or on another site. Links and pictures written as HTML in the text stay as they are.

## What to watch for

- **Text from strangers.** react-markdown leaves out raw HTML and dangerous addresses. Another tool may not, and the rehype
  plugin only adds what is in the table above. Clean the HTML before it.
- **The top heading.** The page has one already. Leave a `#` at the start of the text out before you draw it.
- **Ids on headings.** Add [rehype-slug](https://github.com/rehypejs/rehype-slug) for links and for
  [contents](../src/components/contents/contents.md), before `rehypeFireproof`. Astro makes ids by itself, but only after
  the plugins, and a heading with a link to another site then gets "external-site" in its id. `rehypeHeadingIds` before
  `rehypeFireproof`, as above, makes them first.
