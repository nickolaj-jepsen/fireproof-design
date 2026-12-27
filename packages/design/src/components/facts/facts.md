Use facts for key/value details about one thing (size, version, license). To compare multiple things use a
[table](../table/); for editable settings use [fields](../field/) with `layout="row"`.

- **Keep the `<div>` around each `<dt>`/`<dd>` pair** in HTML so pairs stay grouped.
- **Multiple values:** separate short values with commas on one line, or use `<ul role="list">` when each needs a line.
- **In a rail or panel:** set `layout="stack"` (`data-layout="stack"`). The default `row` layout stacks automatically
  under `30rem`.
- **Under a title (`layout="columns"`):** use for 3 to 5 short facts (1 or 2 words each) side by side, wrapping to 2 per
  line when narrow. Put the longest value last (its column stays at least `10rem`, and columns do not shift with value
  length). For more facts or full sentences, use the default `row` layout.
- **The numbers a page is about (`size="large"`):** for 2 to 4 of them, such as at the top of an overview. Let the label go
  on from the number ("719", "runs in 28 days"), and put a unit that is a word in the label. Say in `change` (a second
  `<dd>`) what the number is measured against, in words and not as an arrow or a percentage. A [state](../state/) goes in
  `change` too, never on the number.
