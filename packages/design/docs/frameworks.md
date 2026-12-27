The HTML is the design system. The stylesheets, the scripts, and the Astro and React components are all written against it,
so a page in any language that gives the same HTML looks and works the same.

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
  </head>
```

Copy `dist/` to where your site serves it from, and keep `css/` and `fonts/` beside each other. `all.css` holds everything.
To send less, use `core.css` and a file for each component you use, such as `button.css`. The 3 fonts are
[loaded first](type.md), or the first visit is in the fallback.

## React

```tsx
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import { Button, Notice } from "@fireproofed/design/react";
```

Each component brings its own stylesheet, and the bundler leaves out the ones you don't use. Also
[load the fonts first](type.md).

All of them work in a server component, and most send nothing to the browser. Each component that needs a script brings
only its own, for copying, filtering, tabs, the theme, the contents marker, the marks that move, the value of a
slider, the large view of a gallery, menus, popovers and dialogs. Each script starts once, and a page without those components gets none of them.

### State

The browser keeps what is typed and chosen, and a form sends it. When your own state has to hold it, give the value and what
changes it:

| Component                                                       | State                                                    |
| --------------------------------------------------------------- | -------------------------------------------------------- |
| `Input`, `Textarea`, `Checkbox`, `Switch`, `Radio`              | `value` or `checked`, with `onChange`, as in plain React |
| `Select`, `Segmented`, `RadioGroup`, `Slider`, `Filter`, `Tabs` | `value` with `onValueChange(value)`                      |
| [`Dialog`](../src/components/dialog/dialog.md)                  | `open` with `onClose`                                    |

Which control to use for what is in [patterns](patterns.md).

`className` and `style` go on the outside of a component. `ref` and everything else go on the part people use, such as the
`<input>`. In a list row, a file, an item and a tile, that is the `<li>` and not the link in it.

With react-hook-form, `{...register("name")}` works on the first row. The others need a `Controller`, with
`onValueChange={field.onChange}`.

To make a control of your own from one of these, take its props without `type`. TypeScript then still asks for a name:

```tsx
import { Input, type Labelled } from "@fireproofed/design/react";
import type { ComponentProps } from "react";

type PriceProps = Omit<ComponentProps<"input">, "type"> & Labelled;

export const Price = (props: PriceProps) => <Input inputMode="decimal" {...props} />;
```

### Ids

Ids are made from the `name` and a number. Next.js can count the same number twice, in a layout and in the page inside it, or
in 2 parts that are cached by themselves. That only matters when both have a field with the same `name`. Give one of them an
`id` then.

### Tests

Vitest can't read a stylesheet in a package by itself. Add `test: { server: { deps: { inline: ["@fireproofed/design"] } } }`
to its settings. jsdom doesn't know `showModal`, so test a dialog in a browser.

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

Put the 2 stylesheets in the layout, and also [load the fonts first](type.md). A whole one looks like this:

```astro
---
import "@fireproofed/design/css/fonts.css";
import "@fireproofed/design/css/core.css";
import Footer from "@fireproofed/design/astro/Footer.astro";
import Masthead from "@fireproofed/design/astro/Masthead.astro";
import monoBold from "@fireproofed/design/fonts/openmono-bold.woff2?url";
import mono from "@fireproofed/design/fonts/openmono-regular.woff2?url";
import serif from "@fireproofed/design/fonts/source-serif-4-latin-opsz-normal.woff2?url";

const { title, description } = Astro.props;
const fonts = [serif, mono, monoBold];
const { pathname } = Astro.url;
const at = (path: string) =>
  pathname === path ? "page" : pathname.startsWith(path) ? "true" : undefined;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>{title}</title>
    <meta name="description" content={description} />
    {fonts.map((href) => (
      <link rel="preload" {href} as="font" type="font/woff2" crossorigin />
    ))}
  </head>
  <body>
    <Masthead name="Small Parts" href="/">
      <a href="/parts/" aria-current={at("/parts/")}>
        Parts
      </a>
      <a href="/notes/" aria-current={at("/notes/")}>
        Notes
      </a>
    </Masthead>
    <slot />
    <Footer>The parts are CC0.</Footer>
  </body>
</html>
```

The page puts a [`Page`](../src/components/page/page.md) in the slot, which has the `main` that "Skip to content" goes to.
A site with one theme has `data-theme="dark"` on the `<html>`. One where the reader chooses needs the line of the
[theme picker](../src/components/theme/theme.md) in the `<head>`.

The components are written for Astro 7, and need no React. They have the same names and props as in React, apart from this:

- **One import for each component,** from a path of its own. There is no index, because Astro puts the CSS of everything a
  page can reach on that page, also of what it never draws.
- **Markup goes in a slot** with the name of the prop, as `meta` does above. For more than one element, use a
  `<Fragment slot="meta">`. Facts that are only text need no slot: `meta={["3 g", "15 min"]}`. A slot wins over the prop,
  unless it turns out to be empty. For HTML that you have as text, put a `<Fragment set:html={html} />` in it.
- **Attributes have the names of HTML:** `class`, `for`, and `value` and `checked` in place of `defaultValue` and
  `defaultChecked`.
- **Ids aren't made up.** A control with a `label` takes its `name` for one, unless it gets an `id`. A `Table` with a
  `caption` and a `Progress` need an `id`, and so does a `FieldSet` with a hint or an error.
- **Scripts come along.** A component that needs one brings its own, and only to the pages it's drawn on. A page can call
  `start()` too, but that sends all of them. Only the theme picker needs a line in the `<head>`, as in
  [its guide](../src/components/theme/theme.md).
- **There is no `link` prop, and no state.** Astro's router works with a plain `<a>`, and a script of the page listens to
  the controls as to any others.

Props for a size, such as `minWidth` and `columns`, become a `style` attribute. With a Content Security Policy they need
`style-src-attr 'unsafe-inline'`.

A component that holds named parts takes them as child components:

```astro
<Tabs aria-label="Install with">
  <Tab id="nix" label="Nix">
    <Command command="nix profile install nixpkgs#ember" />
  </Tab>
  <Tab id="npm" label="npm">
    <Command command="npm install --global ember" />
  </Tab>
</Tabs>
```

Astro removes line breaks between elements, as JSX does. Where a space counts, write `{" "}`. Directly inside a component it
also drops a space that stands alone between 2 values: `<Button>{label} {size}</Button>` gives "STL862 KB". Write
``{`${label} ${size}`}`` there.

The React components work in Astro too, without a `client:` directive. Use them only for a page that is in React already.
Such a page has to call `start()` from `@fireproofed/design/scripts` in a `<script>`, or tabs, copy buttons and the others
that need one do nothing.

Only a `Gallery` can't be written in an `.astro` file with them: it reads what is inside, and Astro has made that into HTML
already. Use the one for Astro, or write the whole gallery in a `.tsx` file.
For Markdown pages and their code, see [Markdown](markdown.md).

## Svelte, Solid, Vue and others

Write the HTML from the examples with your framework's own components. Import `css/fonts.css` and `css/core.css` once, then
the stylesheet of each component you use, and call `start()` once in the browser. A button in Svelte:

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

A changed color, size or breakpoint is not breaking. Properties that start with `--_` are private.

## Changing something

All of the CSS is in layers, and your own is outside them, so it always wins without `!important`:

```css
.fp-button {
  border-radius: 2px;
}
```

In Astro, a plain `<style>` reaches the outside of a component, by the `class` you give it or by its own, such as
`.fp-button`. For a part inside it, write `.parts :global(.fp-section-end)`. Without that the rule does nothing, and the
build doesn't say so.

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
