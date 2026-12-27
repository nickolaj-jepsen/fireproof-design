2 themes, light and dark, and they are equals: every pair of text and background is held to the same contrast in both. A
page follows the system unless the reader chooses.

## Use roles, not colors

A role is named after its job, so it's right in both themes: `--fp-text-soft`, `--fp-rule`, `--fp-warning`. The raw
palette, which is [Flexoki](https://stephango.com/flexoki) with an accent of its own, is in `palette.css`. It's for
pictures and charts.

| Job                                  | Role                                                           |
| ------------------------------------ | -------------------------------------------------------------- |
| Names and headings                   | `text-strong`                                                  |
| Reading                              | `text`                                                         |
| What supports it                     | `text-soft`                                                    |
| Counts and dates                     | `text-quiet`                                                   |
| Under everything                     | `bg`                                                           |
| Cards, code blocks and fields        | `bg-raised`                                                    |
| Dialogs, menus, popovers and pickers | `bg-overlay`                                                   |
| Hover, the current row               | `bg-fill`                                                      |
| Between rows                         | `rule`                                                         |
| Under a head, around a dialog        | `rule-strong`                                                  |
| The frame of a control               | `rule-control`, which has 3:1 so that the control can be found |

## The accent

It marks 2 things: what is chosen or current, and the one main action. The only other place is the bar before the name of
the site. Links are text-colored with a gray
underline, and the focus ring is black or white, so the accent keeps its meaning.

- **Lines and words** use `accent-ink`. In light it's a darker shade, because the original is too pale on paper.
- **Fills** use `accent` with `text-on-accent`, the same in both themes, with `accent-hover` under the pointer and `accent-active` while pressed.

### Other accents

A site can carry its own accent with `data-accent` on `html` or any part of a page. 4 Flexoki presets come with `tokens.css`, each checked to 4.5:1 in both themes: `teal`, `slate`, `plum` and `moss`.

```html
<html lang="en" data-accent="teal">
```

To use another color, override `--fp-accent`, `--fp-accent-hover`, `--fp-accent-active` and `--fp-accent-ink` in your own stylesheet and keep `--fp-text-on-accent` readable on all 3 fills.

## States

Success, warning, danger and info each have a color for words and lines, and a fill for a tinted tag.

- **The word says it too.** About 1 in 12 men has trouble telling red from green.
- **A warning is yellow.** Orange can't be told from the accent.
- **Nothing is colored when all is well.**

## Contrast

| What                                  | At least | Checked by                                   |
| ------------------------------------- | -------- | -------------------------------------------- |
| Text on every background it's used on | 4.5:1    | every build                                  |
| Frames of controls, the focus ring    | 3:1      | every build                                  |
| Hairlines between rows                | none     | They only decorate. Space does the same job. |

A role lists the backgrounds it may stand on. `text-quiet` on a stronger fill isn't one of them. `tokens.json` also reports
the APCA perceptual contrast (`Lc`) for every checked pair alongside its WCAG ratio.

## Switching

A page follows the system. `data-theme` keeps it in one theme, on `html` or on any part of a page:

```html
<figure data-theme="dark">Dark on every page</figure>
```

Use `data-theme`, not the CSS property `color-scheme` on its own: some build tools rewrite `light-dark()` in a way that
only follows the attribute. To let the reader choose, use the [theme picker](../src/components/theme/theme.md).

## Outside of CSS

A canvas can't use a role. `getPropertyValue("--fp-accent-ink")` gives the text `light-dark(#B14D2F, #CF6A4C)`, and a canvas
ignores that without an error. Give the canvas the color, and read it from there:

```js
canvas.style.color = "var(--fp-accent-ink)";
const ink = getComputedStyle(canvas).color; // rgb(177, 77, 47) in light
```

Read it again when the theme changes. For a `theme-color`, or a picture made in the build,
`@fireproofed/design/theme.json` has the values of both themes without the `#`, such as `theme.dark.roles.bg`.
