The HTML is the design system. The stylesheets, the scripts and the React components are all written against it, so a page
in any language that gives the same HTML looks and works the same.

## Plain HTML

```html
<!doctype html>
<html lang="en">
  <head>
    <script>
      /* themeInit, only with the theme picker */
    </script>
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
    <link rel="stylesheet" href="/fireproof/css/fonts.css" />
    <link rel="stylesheet" href="/fireproof/css/all.css" />
    <script type="module" src="/fireproof/scripts/auto.js"></script>
  </head>
```

Copy `dist/` to where your site serves it from, and keep `css/` and `fonts/` beside each other. `all.css` holds everything.
To send less, use `core.css` and a file for each component you use, such as `button.css`. The 2 fonts are
[loaded first](type.md), or the first visit is in the fallback.

## React

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, Notice } from "@fireproofed/design/react";
import { Scripts } from "@fireproofed/design/react/scripts";
```

Each component brings its own stylesheet, and the bundler leaves out the ones you don't use. All of them are server
components. They have no state and send no script to the browser. `<Scripts />` is the one exception: put it once in the
layout, for copying, filtering, tabs, the theme, the contents marker, the value of a slider, the small pictures of a
gallery, the focus around a menu, and dialogs in older browsers. Also [load the fonts first](type.md).

Next.js follows imports from the index well. If your bundler keeps too much, import from the component:
`@fireproofed/design/react/button`.

### In a router

Give `link` the link of your router, and it's drawn with that and not with an `<a>`. Everything that is a link takes it:

```tsx
import Link from "next/link";

<ListRow name="Bag comb" href="/parts/bag-comb" link={Link} />;
```

A link that wants something else than `href`, such as `to`, needs a small component around it.

## Astro

Use the React components without a `client:` directive. They become plain HTML in the build:

```astro
---
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button } from "@fireproofed/design/react";
---

<Button href="/start">Read the install steps</Button>
<script>
  import { start } from "@fireproofed/design/scripts";
  start();
</script>
```

Markup for a prop goes in a slot with the name of the prop:

```astro
<Item name="spellfix" href="/spellfix" text="Suggests fixes for misspelled words.">
  <State slot="meta" state="done">Installed</State>
</Item>
```

A prop that takes a list can't hold markup in Astro. `Tabs` has `TabList`, `Tab` and `TabPanel` for that.

Or write the classes yourself, and import `@fireproofed/design/css/all.css`. For code blocks:

```js
import { fireproof } from "@fireproofed/design/shiki";

export default defineConfig({ markdown: { shikiConfig: { theme: fireproof } } });
```

## Svelte, Solid, Vue and others

Write the HTML from the examples with your framework's own components. Import the stylesheet of each component, and call
`start()` once in the browser. A button in Svelte:

```svelte
<script>
  import "@fireproofed/design/css/button.css";
  let { variant, children, ...rest } = $props();
</script>

<button type="button" class="fp-button" data-variant={variant} {...rest}>
  {@render children()}
</button>
```

`components.json` has all of it as data: the element, parts, attributes with their values and defaults, scripts, and every
example as HTML. A wrapper is right when it gives the HTML of the examples, and that can be a test.

## The contract

These are public. A change to one is breaking, and comes with a new minor version until 1.0:

- **Class names,** `fp-<component>` and `fp-<component>-<part>`.
- **Attributes:** `data-variant` for a look, others by their meaning, such as `data-state` and `data-tone`.
- **Hooks for scripts,** `data-fp-*`.
- **Tokens,** `--fp-*`, and the properties each component lists.
- **The markup** each component needs.

A changed color or size is not breaking. Properties that start with `--_` are private.

## Changing something

All of the CSS is in layers, and your own is outside them, so it always wins without `!important`:

```css
.fp-button {
  border-radius: 2px;
}
```

Change a token before you change a component. Everything then changes with it:

```css
:root {
  --fp-serif: "Atkinson Hyperlegible Next", sans-serif;
}
:root,
[data-theme] {
  --fp-accent: light-dark(#2f6fb1, #6ba3dc);
}
```

A color goes on `[data-theme]` too, because a part of a page with a theme of its own sets all of its colors again. A size or
a space goes on `[data-density]` too, for the same reason.

## Nix

The flake gives the colors and font names as data:

```nix
{
  inputs.fireproof.url = "github:nickolaj-jepsen/fireproof-design";
  # inputs.fireproof.lib.theme.dark.colors.accent == "CF6A4C"
}
```

`theme.dark` and `theme.light` each have `colors`, `roles`, `syntax` and the 16 terminal colors in `ansi`.
