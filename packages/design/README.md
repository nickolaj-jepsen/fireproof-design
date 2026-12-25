# Fireproof

A design system for sites and tools that stay quiet until something matters: tokens for a light and a dark theme, a
stylesheet for each component, and React server components that write the same HTML.

```sh
pnpm add @fireproofed/design
```

## In React or Astro

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, Notice } from "@fireproofed/design/react";
```

Each component brings its own stylesheet, and the ones you don't use are left out. None of them sends script to the
browser. Copying, filtering, tabs and the theme picker need the small shared scripts: render `<Scripts />` once, or call
`start()` from `@fireproofed/design/scripts`.

## In plain HTML

```html
<link rel="stylesheet" href="/fireproof/css/fonts.css" />
<link rel="stylesheet" href="/fireproof/css/all.css" />
<script type="module" src="/fireproof/scripts/auto.js"></script>

<a class="fp-button" href="/start">Read the install steps</a>
```

Copy `dist/` to where your site serves it from.

## What's inside

| Path                           | What it is                                                   |
| ------------------------------ | ------------------------------------------------------------ |
| `css/*`                        | `core.css`, one file for each component, or all in `all.css` |
| `react`, `react/*`             | React server components                                      |
| `scripts`, `scripts/*`         | What HTML and CSS can't do, for any framework                |
| `shiki`                        | A theme for code blocks                                      |
| `tokens/*`, `theme.json`       | The tokens in the DTCG format, and the colors as plain data  |
| `components.json`              | Every component as data: markup, attributes, examples        |
| `dist/AGENTS.md`, `dist/docs/` | The guides, and a short index for agents                     |

Browsers from late 2025 get everything. Older ones, back to the middle of 2024, can read every page.

GPL-3.0-or-later. Source Serif 4 and OpenMono come with their own licenses, in `dist/fonts/`.
