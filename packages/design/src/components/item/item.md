Use items when names are too long for a [list](../list/) row or when metadata matters as much as the name.

- **Always place items inside `ItemList`** (`<ul class="fp-item-list">`), even for a single item.
- **At most 3 facts in `meta`:** pass plain strings as an array (`meta={["3 g", "15 min"]}`) and wrap rich elements (such
  as a `State`) in their own elements. Keep the same facts in the same order across items.
- **Never use `variant="card"` inside [panels](../panels/)** (a card in a panel is a box in a box).
