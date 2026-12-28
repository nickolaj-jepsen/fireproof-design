The HTML is the design system. The stylesheets, scripts, and Astro and React components are all written against it, so
a page in any language that gives the same HTML looks and works the same.

## Plain HTML

Copy `dist/` to where your site serves it from, keeping `css/` and `fonts/` beside each other:

```html
<!doctype html>
<html lang="en">
  <head>
    <script>
      /* themeInit, only with the theme picker */
    </script>
    <!-- Preload the 3 fonts here; see docs/type.md -->
    <link rel="stylesheet" href="/fireproof/css/fonts.css" />
    <link rel="stylesheet" href="/fireproof/css/all.css" />
    <script type="module" src="/fireproof/scripts/auto.js"></script>
  </head>
```

`all.css` holds everything. To send less, load `core.css` plus one file per component you use, such as `button.css`.
[Preload the 3 fonts](type.md#loading) so the first visit does not fall back.

## React

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, Notice } from "@fireproofed/design/react";
```

Each component brings its own stylesheet (unused ones are tree-shaken) and works in a server component. Only interactive
components send their own small script, which starts once. Also [preload the fonts](type.md#loading).

### State

The browser keeps what is typed and chosen, and a form sends it. When your own state holds it:

| Component                                                                     | State                                                    |
| ----------------------------------------------------------------------------- | -------------------------------------------------------- |
| `Input`, `Textarea`, `Checkbox`, `Switch`, `Radio`                            | `value` or `checked`, with `onChange`, as in plain React |
| `Select`, `Segmented`, `RadioGroup`, `Slider`, `Filter`, `Tabs`, `ColorInput` | `value` with `onValueChange(value)`                      |
| [`Dialog`](../src/components/dialog/dialog.md)                                | `open` with `onClose`                                    |

`className` and `style` go on the outside of a component; `ref` and everything else go on the interactive element (or
the `<li>` in a list row, file, item or tile). With react-hook-form, `{...register("name")}` works on the first row; the
others need a `Controller` with `onValueChange={field.onChange}`.

To wrap a control while keeping TypeScript's accessible-name requirement, omit `type` and intersect `Labelled`:

```tsx
import { Input, type Labelled } from "@fireproofed/design/react";
import type { ComponentProps } from "react";

type PriceProps = Omit<ComponentProps<"input">, "type"> & Labelled;

export const Price = (props: PriceProps) => <Input inputMode="decimal" {...props} />;
```

### Ids, bundling and tests

- **Ids:** generated from `name` and a counter. In Next.js, a layout and a page (or 2 cached parts) can hit the same
  counter; give one an explicit `id` if both have a field with the same `name`.
- **Tests:** Vitest needs `test: { server: { deps: { inline: ["@fireproofed/design"] } } }` to read package CSS.
  jsdom lacks `showModal`, so test dialogs in a browser.
- **Deep imports:** if your bundler keeps too much from `@fireproofed/design/react`, import `@fireproofed/design/react/button`.

### In a router

Pass your router's link component as `link` on any component that draws a link:

```tsx
import Link from "next/link";

<ListRow name="Bag comb" href="/parts/bag-comb" link={Link} />;
```

A router link that takes `to` instead of `href` needs a small wrapper.

## Astro

Components are written for Astro 7 with no React:

```astro
---
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import Button from "@fireproofed/design/astro/Button.astro";
import Item from "@fireproofed/design/astro/Item.astro";
import ItemList from "@fireproofed/design/astro/ItemList.astro";
import State from "@fireproofed/design/astro/State.astro";
---

<ItemList>
  <Item name="spellfix" href="/spellfix" text="Suggests fixes for misspelled words.">
    <State slot="meta" state="done">Installed</State>
  </Item>
</ItemList>
<Button href="/start">Read the install steps</Button>
```

Put `fonts.css`, `core.css`, the [3 font preloads](type.md#loading), [`Masthead`](../src/components/masthead/masthead.md)
and [`Footer`](../src/components/footer/footer.md) in your layout, with each page putting a
[`Page`](../src/components/page/page.md) in `<slot />` (which owns `#main` for "Skip to content"). Add
`data-theme="dark"` on `<html>` for a single-theme site, or the inline [`themeInit`](../src/components/theme/theme.md)
script for a theme picker.

Differences from React:

- **One import path per component.** There is no index, because Astro bundles CSS for every component reachable from an
  index even when unused.
- **Markup goes in a slot** named after the prop (use `<Fragment slot="meta">` for multiple elements, or
  `<Fragment set:html={html} />` for raw HTML). Plain text lists need no slot: `meta={["3 g", "15 min"]}`. A non-empty
  slot overrides the prop.
- **HTML attribute names:** `class`, `for`, `value`, `checked` (not `defaultValue`/`defaultChecked`).
- **Ids are not generated.** A labelled control defaults its id to `name` unless `id` is set. `Table` with `caption`,
  `Progress`, and `FieldSet` with `hint`/`error` need an `id`.
- **Scripts come along** only on pages that draw the component (calling `start()` ships all of them).
- **No `link` prop and no controlled state.** Astro uses plain `<a>` and browser events.
- **Size props (`minWidth`, `columns`)** emit a `style` attribute, which needs `style-src-attr 'unsafe-inline'` under CSP.
- **Spaces between values:** directly inside a component, Astro drops a lone space between expressions
  (`<Button>{label} {size}</Button>` becomes `"STL862 KB"`). Write ``{`${label} ${size}`}`` or `{" "}`.

React components also work in Astro without `client:` if a page is already in React: call `start()` from
`@fireproofed/design/scripts` in a `<script>`, and use the Astro `Gallery` (React `Gallery` cannot inspect Astro's
rendered children). For Markdown, see [Markdown](markdown.md).

## Svelte, Solid, Vue and others

Emit the HTML from the component examples, import `css/fonts.css`, `css/core.css`, and each component's stylesheet, and
call `start()` once in the browser:

```svelte
<script>
  import "@fireproofed/design/css/button.css";
  let { variant, children, ...rest } = $props();
</script>

<button type="button" class="fp-button" data-variant={variant} {...rest}>
  {@render children()}
</button>
```

`components.json` holds every element, part, attribute, default, script and HTML example as data, so you can test
wrappers against the documented HTML.

## Scripts and accessibility

- **Progressive enhancement:** mark any control of your own that requires JavaScript with `data-fp-script`; without
  script it is hidden.
- **Announcements:** announce async updates that appear away from focus with `role="status"`, or call `say()` from
  `@fireproofed/design/scripts`.
- **Targets and contrast:** contrast is checked in every build; interactive targets are at least 24px (40px on touch);
  high contrast (`forced-colors`, `prefers-contrast: more`) and reduced motion are supported.
- **Not tested:** components are tested in Chromium and Firefox with axe and the keyboard, not with a screen reader or
  in Safari.

## The contract

These are public. Until 1.0, breaking changes come in a minor version:

- **Class names:** `fp-<component>` and `fp-<component>-<part>`
- **Attributes:** `data-variant`, meaning attributes (`data-state`, `data-tone`), and script hooks (`data-fp-*`)
- **Tokens:** `--fp-*` and component custom properties
- **Required markup** per component

Changed colors, sizes or breakpoints are not breaking. Properties starting with `--_` are private.

## Changing something

All package CSS lives in `@layer fp.*`, so unlayered CSS always wins without `!important`. In Astro, a scoped `<style>`
reaches a component's root element, but parts inside need `.parts :global(.fp-section-end)`.

Override tokens before overriding components. Color tokens must also target `[data-theme]`, and size/space tokens must
also target `[data-density]`, because those attributes redeclare the tokens:

```css
:root {
  --fp-serif: "Atkinson Hyperlegible Next", sans-serif;
}
:root,
[data-theme] {
  --fp-accent: light-dark(#2f6fb1, #6ba3dc);
}
```

## Nix

The flake exports colors (`colors`, `roles`, `syntax`, `ansi` under `theme.dark` and `theme.light`) and font names:

```nix
{
  inputs.fireproof.url = "github:nickolaj-jepsen/fireproof-design";
  # inputs.fireproof.lib.theme.dark.colors.accent == "CF6A4C"
}
```
