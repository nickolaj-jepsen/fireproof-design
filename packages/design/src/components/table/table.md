Use a table to compare multiple items across shared columns. For one-line items use [list](../list/); for one item's
attributes use [facts](../facts/).

- **Numeric columns:** set `data-align="end"` on both the `<th>` and every `<td>` in the column.
- **Clickable rows:** put a link in the first cell and the whole row becomes its target; other controls in the row still
  work independently.
- **Row groups:** wrap each group in its own `<tbody>`, starting with a `<th scope="rowgroup">` spanning all columns.
- **Accessibility:** name the table once (`caption` or `aria-labelledby` pointing at the heading above), and use
  `<th scope="col">` for headers and `<th scope="row">` for row names.
