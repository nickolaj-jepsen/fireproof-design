Everything stands on an 8px rhythm (4px half step for small gaps), or a 4px rhythm in compact density, so neighboring
columns stay level.

## Steps and layout

`--fp-space-1` to `--fp-space-10`: 4, 8, 12, 16, 24, 32, 40, 48, 64 and 80px.

| Between                           | Step            |
| --------------------------------- | --------------- |
| An icon and its word              | `space-2`, 8px  |
| Buttons side by side              | `space-3`, 12px |
| Paragraphs                        | `space-4`, 16px |
| Columns, fields under each other  | `space-5`, 24px |
| Sections, and a heading in a text | `space-8`, 48px |
| The end of a page and its footer  | `space-9`, 64px |

Page, section, panel, dialog, prose and [field group](../src/components/field/field.md) space their own children. For
everything else, use [Row](../src/components/row/row.md) (inline) or [Stack](../src/components/stack/stack.md) (blocks).
Write a class with tokens rather than inline `style`, which in HTML is reserved for component custom properties.

**Widths:** `--fp-measure` (42rem) for reading, `--fp-column` (46rem) for the main column, `--fp-rail` (18rem) for a
start rail, `--fp-wide` (76rem) for the page.

## Hairlines and reach

- **A hairline takes 1px from its side padding** so a 40px row stays 40px instead of 41px:
  ```css
  .row {
    padding-block: var(--fp-space-2) calc(var(--fp-space-2) - var(--fp-hair));
    border-block-end: var(--fp-hair) solid var(--fp-rule);
  }
  ```
- **Past the edge:** current-row fills, focus rings and heading marks extend `--fp-reach` (0.5rem) past the text edge so
  words stay aligned. Any scrolling or clipping container needs at least `--fp-reach` inline padding.

## Density

Set `data-density="compact"` on `<html>` or any subtree for dense scanning tools (tables, settings, workspaces), and
`data-density="regular"` inside a compact subtree to restore regular spacing. Density changes tokens rather than
components, so custom styles using `--fp-*` follow automatically. Leave reading pages at regular density. Touch targets
stay at least 40px even in compact mode.

For multi-section layouts, see [Panels](../src/components/panels/panels.md) (`data-surface="panels"`, or `variant="panes"` without a surface switch).

## Motion

`--fp-fade` (120ms) drives color fades, close transitions, and multiples for openings (240ms) and gallery slides
(360ms). Press states change immediately, and nothing grows or bounces on hover. In Firefox and Safari, closing overlays
disappear immediately and `<details>` toggles in one step.

`prefers-reduced-motion: reduce` disables all motion automatically; set `--fp-fade: 0s` on `:root` to turn it off
unconditionally.
