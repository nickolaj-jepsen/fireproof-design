Use a meter for one amount against its limit, such as a budget or a quota. For work that someone waits for use
[progress](../progress/); to compare amounts with each other use a [bar](../bar/); without a limit use
[facts](../facts/).

- **Words:** always print the limit (`limit`, or the text beside a bar that stands alone). The meter never formats a
  number: `text` and `scale` are shown as you write them.
- **States:** set `warning` yourself, from where people can still act. Past the limit, React and Astro set `failed`,
  but only when you give no `state`. In HTML you set both. Say it in `status` too, with a [state](../state/).
- **Past the limit,** the rule gets shorter to make room for the rest. In a table that limit is then out of line with
  the others. A `mark` past the limit does the same.
- **Not counted:** give `null` and write "Not known". A `value` of 0 still has its upright, at the start.
- **`ticks`:** choose a number that makes each part a round amount, such as 40 for $40. Under 4px apart they are left
  out.
- **In a list,** `MeterBar` is `10rem` wide unless you set `columns`, and has a line of its own where the row folds.
- **In a table,** give `MeterBar` the last column, and hide the head of that column with `aria-hidden="true"` as well
  as its cells. Under `34rem` the bar goes below the words of its row. Under `17rem`, and in a table with a
  `minWidth`, it keeps its column and the table scrolls.
- **Screen readers:** the words of a mark are read, so put its number in them ("Even pace $33.55"). Changes are not
  announced: use a [notice](../notice/) when a limit is reached while someone works.
