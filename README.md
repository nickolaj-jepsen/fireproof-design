<img src="apps/docs/public/favicon.svg" width="96" height="96" alt="Fireproof logo: a flame on top of a square and a circle">

# Fireproof

A design system for quiet, readable sites and apps: hairlines, square corners, a serif for reading and a mono for what you
type. It has a light and a dark theme, and works as plain HTML and CSS, in Astro, in React, and in anything else that writes HTML.

I made it because the same design had been copied into 3 of my sites, and each copy had started to drift.

## Use it

```bash
npm install @fireproofed/design
```

In Astro:

```astro
---
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import Button from "@fireproofed/design/astro/Button.astro";
---

<Button variant="primary">Save</Button>
```

In React or Next.js:

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button } from "@fireproofed/design/react";

<Button variant="primary">Save</Button>;
```

Plain HTML and other frameworks are in [the setup guide](packages/design/docs/frameworks.md). All of them give the same
HTML: components draw on the server, and only the few that need a script send one to the browser.

[See every component, guide and template](https://nickolaj-jepsen.github.io/fireproof-design/). The package also ships
`AGENTS.md`, `docs/*`, `components.json`, `tokens.json`, `theme.json`, and a Nix flake (`lib.theme`).

## Limits

- Made for browsers from 2026, and works in those from late 2025 (where a menu or popover can open in the middle of the
  window). Pages can be read back to mid-2024.
- Tested in Chromium and Firefox. Not tested in Safari or with a screen reader.
- There is no date picker, toast, searchable select or chart.
- Until 1.0, a new minor version can rename things. The [changelog](packages/design/CHANGELOG.md) says what to change.

## Work on it

You need Node 24 and pnpm, or `nix develop`.

```bash
pnpm install
pnpm dev     # the docs, at localhost:4321/fireproof-design/, built again when you save
pnpm check   # lint, types and tests
```

[Adding a component](packages/design/CONTRIBUTING.md) says how one is made.

## License

[GPL-3.0-or-later](LICENSE). The fonts keep their own (SIL Open Font License), and the colors build on
[Flexoki](https://stephango.com/flexoki) by Steph Ango (MIT).
