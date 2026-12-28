Use a list for one-line items of the same kind (at most 4 cells), or 2 lines beside a detail pane. For more columns use
a [table](../table/); on a standalone page with long names or heavier metadata use [items](../item/).

- **Cell order:** `name` (the link), `text`, children (such as a state or meter), `end` (mono, right-aligned), then
  `actions`. Keep the same order in HTML. A row may omit middle cells while keeping a trailing button, link or
  `fp-list-end` at the end.
- **Auto columns:** the list infers columns from the row with the most cells (`12rem` for a name beside `text`, auto
  sizing for other cells). Set `columns` (`--fp-list-columns`) only for custom tracks such as a fixed-width meter
  (`minmax(0, 1fr) 8rem 6ch`), with one track per cell.
- **Beside a detail pane (`layout="stack"`):** puts `name` and `end` on one line and each remaining cell underneath
  (`columns` is ignored). Keep the default `row` layout on full-width list pages.
- **Edge bleed (`--fp-list-inset`):** row hairlines and current-row fill bleed to the container edges when set to its
  padding (panes in [panels](../panels/) set this automatically unless `reading` is set).
- **Container folding:** in `row` layout, rows with `text` fold under `34rem` container width (without `text`, under
  `24rem`), keeping the last cell beside the name.
