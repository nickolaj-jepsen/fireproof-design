2 equal themes, light and dark: every text and background pair is checked to the same contrast in both. A page follows
the system unless the reader chooses.

## Use roles, not colors

Always use semantic role tokens (`--fp-text-soft`, `--fp-rule`, `--fp-warning`) so styles work in both themes. The raw
[Flexoki](https://stephango.com/flexoki) palette is in `palette.css`, for pictures only. Code follows
Darcula, with 2 colors of its own.

| Job                                  | Role           |
| ------------------------------------ | -------------- |
| Names and headings                   | `text-strong`  |
| Reading                              | `text`         |
| Supporting text                      | `text-soft`    |
| Counts and dates                     | `text-quiet`   |
| Page ground                          | `bg`           |
| Cards, code blocks and fields        | `bg-raised`    |
| Dialogs, menus, popovers and pickers | `bg-overlay`   |
| Hover, current row                   | `bg-fill`      |
| Between rows                         | `rule`         |
| Under a head, around a dialog        | `rule-strong`  |
| Control frame (3:1 contrast)         | `rule-control` |

## The accent and focus

The accent marks 2 things: what is chosen or current, and the one main action. Links stay text-colored with a gray
underline, and the focus ring defaults to black or white so the accent keeps its meaning.

- **Lines and words:** `accent-ink` (darker in light for paper contrast).
- **Fills:** `accent` with `text-on-accent` (plus `accent-hover` and `accent-active`).
- **Accent focus ring:** set `data-focus="accent"` on `<html>` or a section if you want an accent-colored focus ring
  (3:1 contrast against page and panels).

### Other accents

Set `data-accent` on `html` or any subtree to switch to one of the 4 built-in presets checked to 4.5:1 in both themes:
`teal`, `slate`, `plum`, `moss`.

```html
<html lang="en" data-accent="teal">
```

For a custom accent, override `--fp-accent`, `--fp-accent-hover`, `--fp-accent-active` and `--fp-accent-ink` (on `:root`
and `[data-theme]`) and keep `--fp-text-on-accent` readable on all 3 fills.

### Colors the reader brings

For a site where people choose the colors, `themeFrom` makes every color role from a ground, a text color and an accent.
Each role stands where it stands in Fireproof's own theme, and one that can't be read there moves until it has the
contrast that [every pair has](#contrast), whatever the 3 colors are:

```ts
import { themeFrom } from "@fireproofed/design/theme-from";

const { theme, vars } = themeFrom({ bg: "#002B36", text: "#93A1A1", accent: "#CB4B16" });
document.documentElement.dataset.theme = theme;
for (const [name, value] of Object.entries(vars))
  document.documentElement.style.setProperty(name, value);
```

- Colors are `#RGB` or `#RRGGBB`, and anything else is an error. A [color input](../src/components/color/color.md) takes
  them from the reader.
- Run it in a script in the `<head>`, or the page is drawn in Fireproof's colors first. It needs no DOM, so it can also
  run on a server.
- For readers who ask for more contrast, pass `{ contrast: "more" }` when `matchMedia("(prefers-contrast: more)")` matches.
  Inline properties win over the rule that does it otherwise.
- The states, the colors in code and those of a chart keep their hues. The first series of a chart is ink, so it follows the text.

## States

Success, warning, danger and info each have a foreground token and a tinted fill (`*-fill`, `*-on-fill`). Always pair
color with words, use yellow (not orange) for warnings so it stays distinct from the accent, and leave healthy rows
uncolored.

## Charts

The first series, or the only one, is `--fp-chart-1`, the ink of the text. `--fp-chart-2` to `--fp-chart-4` only tell
series apart: they never mean good or bad. Give a series the same color everywhere, also when another one goes, with
`color` or `data-series`. What the rest is compared with is `--fp-rule-control`. The colors of the states and the
accent are never for a series.

The 4 have 3:1 against the page, which is enough for a mark but not for words. In a drawing of your own, make bars out
of borders: print and forced colors leave backgrounds out.

## Contrast

Every build checks text pairs to at least 4.5:1 and control frames/focus rings to 3:1 (hairlines between rows are
decorative). Only pair roles on backgrounds they are checked for (for example, never `text-quiet` on `bg-fill-strong`).
`tokens.json` lists WCAG ratios and APCA `Lc` values for every checked pair.

## Switching

Lock a page or subtree to one theme with `data-theme`:

```html
<figure data-theme="dark">Dark on every page</figure>
```

Use `data-theme`, not `color-scheme` alone: some build tools rewrite `light-dark()` to follow only the attribute. To let
readers choose, use the [theme picker](../src/components/theme/theme.md).

## Outside of CSS

`<canvas>` ignores raw `light-dark(...)` strings from `getPropertyValue("--fp-accent-ink")` silently. Resolve through a
computed color instead, and re-read on theme change:

```js
canvas.style.color = "var(--fp-accent-ink)";
const ink = getComputedStyle(canvas).color; // rgb(177, 77, 47) in light
```

For `<meta name="theme-color">` or build-time images, read `@fireproofed/design/theme.json` (hex values without `#`,
such as `theme.dark.roles.bg`).
