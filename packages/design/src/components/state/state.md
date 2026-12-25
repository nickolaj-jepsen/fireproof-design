Use a state to say how something is right now: done, failed, waiting for someone. Leave it out when everything is
fine and nobody asked. A row of green checks hides the one red cross.

## Rules

- **The word always says it.** Color and mark help people scan, and neither is enough alone: red and the accent are
  close, and some readers can't tell them apart.
- **Yellow for a warning, never orange.** Orange can't be told from the accent.
- **One variant in a list.** Mixing marks and tints makes 2 things out of one.
- **A tag isn't a button.** It never reacts to the pointer. To filter by state, use a
  [segmented choice](../segmented/).
- **Say what is known.** While something loads, say "Loading" and not "0" or "Done".

## Which variant

Set it with `variant`, or `data-variant`.

| Variant           | Use it for                                             |
| ----------------- | ------------------------------------------------------ |
| Mark, the default | Rows in a list or a table                              |
| `tag`             | A state on its own, such as beside a title             |
| `tint`            | A view where people look for the state before the name |
