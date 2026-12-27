# Fireproof

A design system for sites and tools that stay quiet until something matters: tokens for a light and a dark theme, a
stylesheet for each component, and Astro and React components that write the same HTML.

```sh
pnpm add @fireproofed/design
```

## In Astro

```astro
---
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import Button from "@fireproofed/design/astro/Button.astro";
---

<Button href="/start">Read the install steps</Button>
```

Each component brings its own stylesheet, and the few that need a script bring that too. A page gets those of the components
it uses, and nothing else. They are written for Astro 7 and need no React.

## In React

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, Notice } from "@fireproofed/design/react";
```

Each component brings its own stylesheet, and the ones you don't use are left out. None of them sends script to the
browser, apart from the few interactive components, which each bring only their own small script. Other frameworks start
all of them with `start()` from `@fireproofed/design/scripts`.

## In plain HTML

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
<link rel="stylesheet" href="/fireproof/css/fonts.css" />
<link rel="stylesheet" href="/fireproof/css/all.css" />
<script type="module" src="/fireproof/scripts/auto.js"></script>

<a class="fp-button" href="/start">Read the install steps</a>
```

Copy `dist/` to where your site serves it from. Without the 3 preloads, the first visit is in the fallback fonts. For
bundlers, see `dist/docs/type.md`.

## What's inside

| Path                              | What it is                                                      |
| --------------------------------- | --------------------------------------------------------------- |
| `css/*`                           | `core.css`, one file for each component, or all in `all.css`    |
| `astro/*`                         | Astro components, one file for each                             |
| `react`, `react/*`                | React server components                                         |
| `scripts`, `scripts/*`            | What HTML and CSS can't do, for any framework                   |
| `react/markdown`, `rehype`        | Markdown drawn with the components, with or without React       |
| `shiki`                           | A theme for code blocks, and what colors them                   |
| `tokens/*`, `theme.json`          | The tokens in the DTCG format, and the colors as plain data     |
| `components.json`, `tokens.json`  | Every component and token as data: markup, attributes, contrast |
| `AGENTS.md`, `GUIDE.md`, `docs/*` | The guides, and a short index for agents                        |

Browsers from 2026 get everything. In those from late 2025, a menu or a popover can open in the middle of the window.
Older ones, back to the middle of 2024, can read every page.

GPL-3.0-or-later. Source Serif 4 and OpenMono come with their own licenses, in `dist/fonts/`.
