Use a table when people compare things by the same few facts, or look up a value by its name. For things of one kind
with a line each, use a [list](../list/). For the facts about one thing, use [facts](../facts/).

## Rules

- **The first column is the name**, and each name is different. It is what people look down to find their row.
- **Numbers go at the end of their cell**, with `data-align="end"` on the cell and on the head above it. The digits then
  stand under each other, and the longest number is the largest.
- **Put the unit in every cell, or in the head, not in both.** Use the head when all rows have the same one.
- **A head is a word or two.** "Default", not "The default value".
- **Never leave a cell empty.** Write "None" or "Not known", because an empty one looks like a mistake.
- **Name the table once.** Use `caption`, or give the id of the heading right above it as `labelledBy`. In HTML,
  `aria-labelledby` has the id of either.
- **Say the order when it isn't obvious**, in the caption: "newest first".

## Rows

Put a link in the first cell and the whole row is its target. Other links and buttons in the row still work on their
own. Set `aria-current="true"` on the row whose details are open beside the table.

To group rows, give each group its own `tbody`, and start it with a `th` that has `scope="rowgroup"` and spans every
column.

## In a narrow place

The table scrolls inside itself, and the page never does. Set `min`, or `--fp-table-min`, when the text gets so narrow
that each line holds only a word or two: the table then stays that wide and scrolls.

## For screen readers

- `role="group"` and the name say what it is, and `tabindex="0"` lets the arrow keys scroll it.
- Use `th` with `scope="col"` in the head and `scope="row"` for the name of each row. Both are read out with a cell.
