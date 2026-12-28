Use a meter for one amount against its limit: a budget, a quota, a disk that fills up. It stays on the page, and is fine most
of the time. For work that the reader waits for, use [progress](../progress/). To compare amounts with each other, use a
[bar](../bar/).

Words are enough when the amount is far from its limit and seldom changes: "1,640 of 2,000 GB". Without a limit there is
nothing to draw, so use [facts](../facts/).

## Rules

- **Always say the limit in words,** with `limit` or in the text beside the bar: "$43.10 of $40". The drawing shows about
  how full it is, and the words say it.
- **Say how it stands when it needs attention,** with a [state](../state/) in `status`: "$3.10 over" or "2 left". While all is
  well, leave `status` out, or say how it compares with the mark.
- **Set `state="warning"` where people can still do something,** such as from 90% of the limit. The meter can't know where that
  is. Over the limit it is `failed` by itself in React and Astro. In HTML you set `data-state`.
- **Give `value` and `max` the same unit,** and write the numbers in `text` yourself. The meter never formats a number.
- **Use `mark` for the one amount to compare with:** an even pace, the month before, or where a warning starts. Say in its
  words what it is. A mark past the limit, such as a forecast, makes the rule shorter.
- **Give `scale` 3 to 5 short numbers,** from 0 to the limit and the same distance apart. Choose `ticks` so that each small part
  is a round amount: 40 for $40. Ticks that would be closer than 4px are left out.
- **Give `null` when nobody counted,** and write "Not known". The rule then has no line on it. A `value` of 0 has its upright at
  the start.

## What is over the limit

The line goes on past the end of the rule, thicker and in red. Both together are as wide as their place, so the rule gets
shorter to make room. In a table its limit is then no longer in line with the others.

With a limit of 0, or when the value is over 20 times the limit, a short piece of the rule stays.

## The bar alone

Use `MeterBar`, or `fp-meter-bar`, where the words already stand: in a fact after its value, or in a table. In a
[list](../list/) it is a cell of the row, before `ListEnd`. It is as wide as its place and as tall as a line of text.

In a table give it the last column. Where the table is narrower than 34rem, the bar goes under the words of its row. Under 17rem,
such as with very large text on a phone, there is no room for that: the bar keeps its column, and the table scrolls. So does
a table with a `minWidth`.

## For screen readers

- The bar and the scale have `aria-hidden="true"`, because the words say the same. The words of a mark are read, so put its
  number in them: "Even pace $33.55".
- In a table, put `aria-hidden="true"` on the head and on every cell of the column with the bars. Otherwise people come to
  empty cells.
- A change isn't announced. When a limit is reached while someone works, say so with a [notice](../notice/).
