Use a chart when the shape over time is the point. Columns are for amounts that are counted for each day, week or month.
Lines are for up to 4 things that are compared, or for one that is measured, such as the space on a disk. For the
direction of one number use a [trend](../trend/); for which of many is the most use a [bar](../bar/); for how things
stand now use large [facts](../facts/); under 7 values use a [table](../table/).

- **Say in `text` what the drawing shows:** "48 failed, the most on Dec 8." When you can't, leave the chart out.
- **`table` is never optional.** Values that show on hover need a mouse, and to a screen reader the drawing is one
  picture.
- **Same `max` on charts that are compared.** Without it a quiet project looks as busy as a large one.
- **Not counted:** `null` (`data-none`) leaves a gap. A 0 has a square on the line.

## Columns

- **About 10px each:** 30 in a rail or on a phone, 60 in an article. With more, count by week.
- **`date`** only on the first, the last and one where something happened. 2 dates need 4 columns between them in an
  article, and 8 in a rail.
- **`read`** has the same pieces in the same order in every column. The last column shows until someone points at
  another.
- **`open`** only makes the square hollow. Say it in words as well, in `note` and `read`.
- **`limit`** counts for the height, so a `max` of your own has to be at least as high. Its words stand over the first
  columns, so keep them short.

## Lines

- **4 at most:** React and Astro throw at a fifth. Add the smallest up to one line with `rest`, or give each a chart of
  its own with the same `max`.
- **Set `color` (`data-series`) on every line when lines come and go,** such as with a filter. Otherwise a line has
  the color of its place in the list, and changes it when one before it is gone.
- **Names of 1 or 2 words:** past 60% of the width they are cut off.
- **A line that isn't finished** has `null` for each time that is still to come, and ends where the time is now.
- **In HTML,** a point of a path is at `i / (count - 1) * 100` and `100 - value / max * 100`. Start with `M` again
  after a gap, and put `h0` after a point with a gap on both sides, or it doesn't show. A name stands
  `(1 - value / max) * height` lines of text down: when 2 are less than 1 line apart, move them with
  `--fp-chart-shift`.
