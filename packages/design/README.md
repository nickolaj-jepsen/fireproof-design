# Fireproof

A design system for sites and tools that stay quiet until something matters: tokens for a light and a dark theme, a
stylesheet for each component, and Astro and React components that write the same HTML.

```sh
pnpm add @fireproofed/design
```

[Docs, components and templates](https://nickolaj-jepsen.github.io/fireproof-design/).

## In Astro

```astro
---
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import Button from "@fireproofed/design/astro/Button.astro";
---

<Button href="/start">Read the install steps</Button>
```

Each component brings its own stylesheet and, when needed, its own script. Written for Astro 7, with no React.

## In React

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, Notice } from "@fireproofed/design/react";
```

Server components. Each brings its own stylesheet, and only interactive components send their own small script. Other
frameworks call `start()` from `@fireproofed/design/scripts`.

## In plain HTML

Copy `dist/` to where your site serves it from, keeping `css/` and `fonts/` beside each other:

```html
<link rel="stylesheet" href="/fireproof/css/fonts.css" />
<link rel="stylesheet" href="/fireproof/css/all.css" />
<script type="module" src="/fireproof/scripts/auto.js"></script>

<a class="fp-button" href="/start">Read the install steps</a>
```

Preload the 3 fonts so the first visit does not fall back; see `dist/docs/type.md`.

## What's inside

| Path                             | What it is                                                      |
| -------------------------------- | --------------------------------------------------------------- |
| `css/*`                          | `core.css`, one file for each component, or all in `all.css`    |
| `astro/*`                        | Astro components, one file for each                             |
| `react`, `react/*`               | React server components                                         |
| `scripts`, `scripts/*`           | What HTML and CSS can't do, for any framework                   |
| `react/markdown`, `rehype`       | Markdown drawn with the components, with or without React       |
| `shiki`                          | A theme for code blocks, and what colors them                   |
| `tokens/*`, `theme.json`         | The tokens in the DTCG format, and the colors as plain data     |
| `components.json`, `tokens.json` | Every component and token as data: markup, attributes, contrast |
| `AGENTS.md`, `docs/*`            | The guides, and a short index for agents                        |

Browsers from 2026 get everything. In those from late 2025, a menu or a popover can open in the middle of the window.
Older ones, back to mid-2024, can read every page.

GPL-3.0-or-later. Source Serif 4 and OpenMono keep their own licenses, in `dist/fonts/`.
