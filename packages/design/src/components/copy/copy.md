Use a copy button for values people paste elsewhere (links, colors, ids). [Command](../command/) and [Code](../code/)
already include one.

- **Name the target** when a page has more than one copy button ("Copy link", "Copy bag-comb.stl").
- **Do not add a second toast or message:** the button switches to "Copied" for 2 seconds and announces `done` to screen
  readers.
- **Source:** when `value` (`data-fp-copy`) is empty, the script copies the nearest `data-fp-copy-source`, omitting lines
  marked as removed.
- **Row alignment:** set `--fp-copy-align: end` at the end of a list or table row so the shorter "Copy" label stays flush
  with the trailing edge.
- **Localization:** set `done` and `failed` (`data-fp-copy-failed`) when translating or when the copied value is not
  selectable on screen.
