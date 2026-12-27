Use items when a name is too long for a [list](../list/) row, or when the facts matter as much as the name. Each has a
name, a line of facts, and a sentence if it needs one.

## Rules

- **Give every item the same facts in the same order**, so people learn where to look.
- **At most 3 facts**, in `meta` or `fp-item-meta`. Give texts as a list, `meta={["3 g", "15 min"]}`, and anything else, such
  as a state, an element of its own. The rest belong on the page the item goes to.
- **Set `metaWidth`, or `--fp-item-meta`, on the list** when the facts have different lengths. They then line up as
  columns.
- **No dots or slashes between facts.** The space does it.
- **An item always stands in a list**, also when there is only one: `ItemList`, or a `ul` with `fp-item-list`.

## Beside what is open

Set `current` on the item whose page or panel is open, or `aria-current="true"` on its name.

## Plain or card

Plain items are set apart by space alone, and fit almost everywhere. Use `variant="card"`, or `data-variant="card"`,
when each one stands alone, such as posts or projects, and only on a page without [panels](../panels/): a card in a
panel is a box in a box.
