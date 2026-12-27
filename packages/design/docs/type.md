2 typefaces, each with a job. Source Serif 4 is for reading. OpenMono is for what is typed, counted or copied:
commands, files, versions, sizes, states, and the labels of controls.

## Sizes

| Step       | Size / line | For                                      |
| ---------- | ----------- | ---------------------------------------- |
| `h1`       | 40 / 48     | The title of a page                      |
| `h1-mono`  | 36 / 48     | A title that is typed, such as a package |
| `title`    | 28 / 40     | The head of a section                    |
| `lead`     | 24 / 32     | The sentence under a title               |
| `h2`, `h3` | 24, 20 / 32 | Headings in running text                 |
| `prose`    | 19 / 32     | Reading                                  |
| `ui`       | 16 / 24     | Lists, tables, forms                     |
| `small`    | 15 / 24     | Hints and captions                       |
| `code`     | 16 / 24     | Mono: listings and commands              |
| `label`    | 15 / 24     | Mono: controls, states, facts            |
| `tag`      | 13 / 20     | Mono: tags                               |

Each is a pair, `--fp-size-ui` and `--fp-line-ui`. Use both, or the rhythm breaks. On a phone the large ones get smaller.

## Rules

- **A heading is stronger by size and weight,** never by color or capitals. Page titles and section heads use `--fp-weight-display` (`550`) with slight negative tracking (`--fp-track-h1`, `--fp-track-title`, `--fp-track-h2`) so the optical size carries the form.
- **Keep reading text within `--fp-measure`,** 42rem. Longer lines are hard to follow back.
- **Use italic for quotes, captions and credits,** not for whole sections of UI.
- **Mono in a sentence is made a little smaller** by the base styles, so both faces look the same height.
- **Numbers in a column are mono**, lined up on the right.
- **Don't use small caps or all capitals.** They are harder to read, and the size already says it's a label.

## Other fonts

A site can bring its own. Set these 3 properties, and leave `fonts.css` out:

```css
:root {
  --fp-serif: "Atkinson Hyperlegible Next", sans-serif;
  --fp-mono: "Atkinson Hyperlegible Mono", monospace;
  --fp-mono-ratio: 0.95;
}
```

`--fp-mono-ratio` is the x-height of the serif divided by that of the mono. It makes them look the same height in a
sentence.

## Loading

The fonts use `font-display: optional`: when one is late, the visit goes on in the fallback, and the text doesn't change
shape while someone reads it. Preload the 3 files that the first screen needs: the serif, the mono, and the bold mono for
the link in the masthead to where the reader is:

```html
<link
  rel="preload"
  href="/fireproof/fonts/source-serif-4-latin-opsz-normal.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
<link
  rel="preload"
  href="/fireproof/fonts/openmono-regular.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
<link
  rel="preload"
  href="/fireproof/fonts/openmono-bold.woff2"
  as="font"
  type="font/woff2"
  crossorigin
/>
```

A bundler gives the files other names. With Vite and Astro, import the address and use that as the `href`:

```ts
import serif from "@fireproofed/design/fonts/source-serif-4-latin-opsz-normal.woff2?url";
import mono from "@fireproofed/design/fonts/openmono-regular.woff2?url";
import monoBold from "@fireproofed/design/fonts/openmono-bold.woff2?url";
```

In Next.js, ask for it like this:

```ts
const serif = new URL(
  "@fireproofed/design/fonts/source-serif-4-latin-opsz-normal.woff2",
  import.meta.url,
).href;
```

A test that takes pictures starts without a cache, so a font can be late each time, and waiting for
`document.fonts.ready` doesn't help. Serve the CSS with `font-display: block` there.
