# Fireproof

A design system for quiet, readable sites and apps: hairlines, square corners, a serif for reading and a mono for what you
type. It has a light and a dark theme, and works as plain HTML and CSS, in React, and in anything else that writes HTML.

I made it because the same design had been copied into 3 of my sites, and each copy had started to drift.

## Use it

```bash
npm install @fireproofed/design
```

In React, Next.js or Astro:

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button } from "@fireproofed/design/react";

<Button variant="primary">Save</Button>;
```

In plain HTML:

```html
<link rel="stylesheet" href="css/fonts.css" />
<link rel="stylesheet" href="css/all.css" />

<button type="button" class="fp-button" data-variant="primary">Save</button>
```

Both give the same page. The React components are server components, and send no script to the browser.

## What is in it

- **Tokens** in the [DTCG](https://www.designtokens.org/) format, for both themes, 2 densities and panels
- **CSS** in one file for each component, or all in one
- **React components** that write the same HTML
- **Small scripts** for what HTML can't do alone: copying, filtering, tabs, the theme picker and a few more
- **A guide** with principles, patterns, templates and a tone of voice
- **`theme.json` and a Nix flake**, for a terminal, an editor or a desktop

[Read the guide on one page](packages/design/GUIDE.md), or run the docs with `pnpm dev`.

## Limits

- It's made for browsers from 2026, and works in those from late 2025, where a menu can open in the middle of the window.
  Pages can be read back to mid-2024.
- It's tested in Chromium and Firefox. It has not been tested in Safari or with a screen reader.
- There is no date picker, toast, searchable select or chart.
- Until 1.0, a new minor version can rename things. The [changelog](packages/design/CHANGELOG.md) says what to change.

## Work on it

You need Node 24 and pnpm, or `nix develop`.

```bash
pnpm install
pnpm dev     # the docs, at localhost:4321/fireproof-design/
pnpm check   # lint, types and tests
```

[Adding a component](packages/design/CONTRIBUTING.md) says how one is made.

## License

[GPL-3.0-or-later](LICENSE). The fonts keep their own, the SIL Open Font License, and the colors build on
[Flexoki](https://stephango.com/flexoki) by Steph Ango, which is MIT.
