2 typefaces, each with a job: Source Serif 4 for reading, and OpenMono for what is typed, counted or copied (commands,
files, versions, sizes, states, control labels).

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

Always pair `--fp-size-*` with its matching `--fp-line-*` to keep the 8px rhythm. Large steps shrink on phones.

- Headings use size, `--fp-weight-display` (`550`), and negative tracking (`--fp-track-h1`, `--fp-track-title`,
  `--fp-track-h2`), never color, small caps or all capitals.
- Keep reading text within `--fp-measure` (42rem). Numbers in columns are mono and right-aligned.
- Base styles scale inline mono by `--fp-mono-ratio` so both faces match in x-height.

## Other fonts

Leave `fonts.css` out and override these 3 tokens (`--fp-mono-ratio` is the serif x-height divided by the mono x-height):

```css
:root {
  --fp-serif: "Atkinson Hyperlegible Next", sans-serif;
  --fp-mono: "Atkinson Hyperlegible Mono", monospace;
  --fp-mono-ratio: 0.95;
}
```

## Loading

The fonts use `font-display: optional` so late fonts never reflow text mid-read. Preload the 3 files needed on first
paint (serif, regular mono, and bold mono for the active masthead link):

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

With Vite and Astro, import the hashed URLs:

```ts
import serif from "@fireproofed/design/fonts/source-serif-4-latin-opsz-normal.woff2?url";
import mono from "@fireproofed/design/fonts/openmono-regular.woff2?url";
import monoBold from "@fireproofed/design/fonts/openmono-bold.woff2?url";
```

In Next.js:

```ts
const serif = new URL(
  "@fireproofed/design/fonts/source-serif-4-latin-opsz-normal.woff2",
  import.meta.url,
).href;
```

In visual tests with an empty cache, `font-display: optional` can miss even after `document.fonts.ready`. Serve
`fonts.css` with `font-display: block` there.
