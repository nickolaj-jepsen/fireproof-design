Use a list to let people find one thing among many of the same kind. Each takes a line, and the columns line up, so the
eye can run down any of them.

## Rules

- **The name comes first and is the link.** The whole row is the target, and there is no arrow or "Read more".
- **At most 4 cells.** With more to compare, use a [table](../table/), which has a head for each column.
- **Dates and numbers go last**, in `end` or `fp-list-end`. They are in mono, lined up on the right.
- **A row may leave out a cell**, such as a state when all is well. A button, a link or an `fp-list-end` in the last place
  still ends the row.
- **Leave out what every row has.** A column of "Public" says nothing.
- **Say the order when it isn't obvious**, in the [section head](../section/): "Newest first".

## Cells and columns

A row has its name, then `text`, then what is between its tags, such as a state or a bar, then `end`, and last its
`actions`. In HTML, write them in that order.

The list makes the columns from the row with the most cells: 12rem for a name beside a text, and for any other cell what
is in it. Set `columns`, or `--fp-list-columns`, only for something else, such as a bar that needs a width:
`minmax(0, 1fr) 8rem 6ch`. Give it one for each cell of that row.

## Beside what is open

In an app the list often stands beside the thing it opens. Set `current` on that row, or `aria-current="true"` on its
name. The accent then says which one it is.

## List or item

A list row holds one line. When names are long or the facts matter as much as the name, use an [item](../item/).

## In a narrow place

A row with a text folds under 34rem, and one without under 24rem. The last cell stays beside the name, and the others go
below it. This follows the width of the list, not the screen, so it also works in a panel.
