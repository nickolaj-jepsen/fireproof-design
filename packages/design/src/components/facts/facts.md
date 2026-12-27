Use facts for key/value details about one thing (size, version, license). To compare multiple things use a
[table](../table/); for editable settings use [fields](../field/) with `layout="row"`.

- **Keep the `<div>` around each `<dt>`/`<dd>` pair** in HTML so pairs stay grouped.
- **Multiple values:** separate short values with commas on one line, or use `<ul role="list">` when each needs a line.
- **In a rail or panel:** set `layout="stack"` (`data-layout="stack"`). The default `row` layout stacks automatically
  under `30rem`.
- **Under a title (`layout="columns"`):** use for 3 to 5 short facts (1 or 2 words each) side by side, wrapping to 2 per
  line when narrow. Put the longest value last (its column stays at least `10rem`, and columns do not shift with value
  length). For more facts or full sentences, use the default `row` layout.
