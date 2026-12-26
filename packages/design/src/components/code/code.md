Use code for lines that people read or copy: a file, part of one, or what a program prints. For one line to run in a
shell, use a [command](../command/). Inside a sentence, a plain `<code>` is enough.

## Rules

- **Name the file when it has one.** It says where the code goes, so the text doesn't have to.
- **Show the lines that matter.** 10 lines people read are better than 100 they skip. Link to the rest.
- **Add the button, with `copy`, when people will use the code.** Output and short extracts don't need it. In HTML it's
  a [copy](../copy/) button without a value, and the `code` has `data-fp-copy-source`.
- **Mark a line only when the text is about it**, with its number in `marks`, or `data-mark` on a `fp-code-line`. The
  color isn't enough on its own: a changed line also has a `+` or a `-`, and every marked line has a bar at its start.
- **Let code scroll, and let text wrap.** Code lines up, and a wrapped line hides that. Set `wrap`, or `data-wrap`, for
  logs, prompts and Markdown.
- **It stands on the page's own ground.** The colors of the code are made for it, and some can't be read on a darker
  one.

## Colors

Give `Code` the text in `code`, the language in `lang`, and a `highlight`, and it colors the words.
[Shiki](https://shiki.style) finds them, with the theme from this package:

```ts
import { fireproof, highlighter } from "@fireproofed/design/shiki";
import { createHighlighter } from "shiki";

export const highlight = highlighter(
  await createHighlighter({ themes: [fireproof], langs: ["ts"] }),
);
```

Do that once for the whole site. In Next.js with `cacheComponents`, make the component that draws the code `async` and
put `"use cache"` in it, because Shiki reads the clock. Without a `highlight`, or in a language it hasn't loaded, the code is plain. For code in a
Markdown text, see [Markdown](../../../docs/markdown.md).

The colors you see in the HTML of the examples are what it writes. Never write them by hand.

Any other tool that can write a CSS value works as well: `color: var(--fp-code-keyword)`. The tokens have a light and a dark
value, so the code is highlighted once and follows the theme.

When you write the HTML yourself, add `listing()` as a transformer. The `<pre>` it gives goes in a `fp-code` as it is,
with the class, the role, a label and a class on each line:

```ts
import { fireproof, listing } from "@fireproofed/design/shiki";

codeToHtml(text, { lang, theme: fireproof, transformers: [listing("src/theme.ts")] });
```

In code that wraps, set `--fp-code-indent` on a line to the number of spaces it starts with. The rest of a long line is
then indented as well. `Code` does this for you.

## Line numbers

Code has none. To add them in your own CSS, set `marks={{}}`. Each line is then a `fp-code-line`, also when none is marked.
Write the number as `content: counter(line) / ""`, or a screen reader says it before each line. The `+` and the `-` of a
changed line are in the same `::before`, so don't number code that has them.

## For the keyboard and screen readers

Code that scrolls can take focus, and the arrow keys then scroll it. That needs `tabindex="0"`, `role="group"` and an
`aria-label`: the file name, or what the code is. Code that wraps needs none of it.

A changed line is read with "Added" or "Removed" before it. On a page in another language, set the words once, with
their quotes:

```css
:root {
  --fp-code-added: "Tilføjet: ";
  --fp-code-removed: "Fjernet: ";
}
```
