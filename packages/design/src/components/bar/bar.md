Use a bar to compare the rows of a [list](../list/) or a [table](../table/) at a glance, beside the number in each row.
For an amount against its limit use a [meter](../meter/); for one number over time use a [trend](../trend/); for 2 to 5
parts of one whole use a [split](../split/).

- **Same `max` in every row:** the highest value, `before` included, or the total for shares of a whole. Put the
  longest first.
- **Not counted:** give `null` (leave `--fp-bar-value` out in HTML) and write "Not known" in the row, because a 0 has
  no bar either.
- **`before`:** the mark is hidden from screen readers like the bar, so print the earlier number too. That takes a
  column with a head, so use a table and not a list.
- **In a list** it is not a cell, so leave it out of `columns`.
- **Tables that scroll sideways:** the longest bar is as wide as the visible part, so all of them can be compared
  without scrolling.
