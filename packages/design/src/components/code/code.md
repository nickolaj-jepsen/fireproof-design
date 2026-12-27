Use code for multi-line listings or program output. For a single shell line use [command](../command/); inline code uses
plain `<code>`.

- **Stands on the page ground (`--fp-bg`)** so syntax colors keep their contrast.
- **Add `copy`** when readers will paste the code (omit for short extracts or output).
- **Mark lines with `marks` (`data-mark`)** only when the text refers to them; changed lines also get `+` or `-`.
- **Let code scroll, and set `wrap` (`data-wrap`)** for logs, prompts and Markdown.

## Highlighting

Pass `code`, `lang` and a site-wide `highlight` function from `@fireproofed/design/shiki` (see
[Markdown](../../../docs/markdown.md#colors-in-code) for setup and the Next.js `cacheComponents` note). Without
`highlight`, or for an unloaded language, code renders plain. Never hand-write syntax spans; any highlighter that emits
`color: var(--fp-code-*)` works in both themes.

When generating HTML directly with Shiki, attach `listing()` so `<pre>` gets the Fireproof classes, role, label and line
elements:

```ts
import { fireproof, listing } from "@fireproofed/design/shiki";

codeToHtml(text, { lang, theme: fireproof, transformers: [listing("src/theme.ts")] });
```

In wrapped code, set `--fp-code-indent` on each line to its leading space count so wrapped continuations keep their
indent (`Code` does this automatically).

## Line numbers and localization

Code has no line numbers by default. To add them in CSS, pass `marks={{}}` so every line renders as `fp-code-line`, and
use `content: counter(line) / ""` so screen readers skip them. Do not combine with `+`/`-` marks, which share
`::before`.

Override the screen-reader prefixes for changed lines (keep the quotes):

```css
:root {
  --fp-code-added: "Tilføjet: ";
  --fp-code-removed: "Fjernet: ";
}
```
