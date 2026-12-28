Use a trend right before a number, to show which way it goes. To read single values use a [chart](../chart/) or a
[table](../table/); to compare amounts now use a [bar](../bar/); for which runs failed use [runs](../runs/).

- **7 to 30 values,** of which the last is the number beside it. Say how long that is where everyone can read it: "12
  weeks" in the caption or the head of the column.
- **Same `max` on trends that are compared.** Without it each one fills its height, so 10 looks like 100. When only the
  direction matters, that is fine: say it in the caption.
- **Not counted:** `null` leaves a gap, and so does a 0, so say which it is in words.
- **Small changes look flat,** because the columns start at 0. Write them out instead.
- **In a sentence,** the `<span>` around the trend and its number never wraps, so put nothing else in it.
- **In a table,** put it before the number in the same cell. When some numbers have more digits than others, give the
  trends a column with `data-align="end"`.
- **Paths in HTML:** each value is `M x 100 V y`, where `x` is `(i + 0.5) / count * 100` and `y` is
  `100 - value / max * 100`. Keep `y` at 93 or less for values over 0, or they don't show.
