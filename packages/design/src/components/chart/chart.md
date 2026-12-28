Use a chart when the shape over time is the point: which day was the worst, or when 2 lines parted. Columns are for amounts
that are counted for each day, week or month. Lines are for up to 4 things that are compared, or for one that is measured,
such as the space on a disk.

Often something smaller is enough. For how things stand now, use large [facts](../facts/). For the direction of one number,
put a [trend](../trend/) before it. To see which of many is the most, use a [bar](../bar/) in a list. With fewer than 7
values, or when people need each of them, a [table](../table/) is quicker to read.

## Rules

- **Say in `text` what the drawing shows,** in 1 or 2 short sentences: "48 failed, the most on Dec 8." When you
  can't write that, leave the chart out.
- **Always give the `table`.** The numbers show when someone points at a column, and that needs a mouse. The table works
  with a keyboard, on a phone and with a screen reader.
- **Put a number on the highest and on the last,** and on nothing else. With a number on every mark, none of them stands
  out.
- **Set the same `max` on charts that are compared.** Without it the highest value fills the height, and a quiet project
  looks as busy as a large one.
- **Give `null` for a day that nobody counted,** or `data-none`. The line under the columns stops there, and a line in the
  drawing has a gap. A 0 has a square on the line, because it was counted.
- **Put what the chart is about first.** The first line is in ink, lies over the others and has its name in bold. Set `rest`
  on what is only there to compare with, such as last week, and it is gray.
- **Draw 4 lines at most.** React and Astro stop with an error when there are more. Add the smallest up to 1 line with
  `rest`, or give each a small chart of its own with the same `max`.

## Columns

Each column takes `read`: what shows while someone points at it, as short pieces that are in the same order every time, such
as the day, how many, and how many failed. It is always in the same place. Until someone points, it shows the last column.
Leave it out when there is nothing to add to the drawing.

- **Give a date only to a few:** the first, the last, and one that something happened on. 2 of them need about 4 columns between them in an article, and 8 in a rail.
- **Set `part` for how many failed,** and print the worst of them in `failed`, under its `date`. It is red, so use it for nothing else.
- **Set `open` on a day that isn't over.** Its square is hollow. Say it in words too, in `note` and in `read`.
- **Set `apart` on the first day of a week,** and people can count the weeks. Leave it out when there are more than 6.
- **Draw a `limit` only when there is one that people know,** and give it words. It counts for the height, so it shows even when nothing comes near it. A `max` of your own has to be at least as high.
- **Give no more columns than fit.** Each needs about 10px, so a rail or a phone has room for 30, and an article for 60. With more, count by week.

## Lines

Every line has its last number and its name at its end. Names that would touch are moved apart, and a thin line leads to
them. In a very small place they stand under the drawing.

- **Keep names to 1 or 2 words.** They take up to 60% of the width, and what is longer is cut off.
- **Set `mark` on 1 point at most,** such as the highest one when it isn't the last.
- **Give a line that isn't finished fewer values.** It then ends where the time is now, and a thin line goes on to its name.
- **Set `color`, 1 to 4, on every line when lines come and go,** such as with a filter. Otherwise a line has the color of
  its place in the list, and gets another one when the line before it is gone.
- **Lines start at 0 as well.** When a change is too small to see that way, write it in the sentence.

The drawing is 7 lines of text tall. Set `height` to 5 in a rail, or when many stand under each other.

## In plain HTML

A column needs only its value, and `--fp-chart-max` on the drawing says what the full height is. The rest is optional.

For lines you work out 4 things. React and Astro do it for you, and so can the script that writes your page.

- **The path.** The drawing is 100 wide and 100 tall. A point is at `i / (count - 1) * 100` and `100 - value / max * 100`,
  where `i` is 0 for the first. Start with `M` again after a gap. A point with a gap on both
  sides needs `h0` after it, or it doesn't show. Write the path twice in its `<g>`: the first one is the gap
  in the lines under it. A line that is alone needs only one.
- **The order.** The lines are drawn from the last to the first, so that the first lies on top. The names are the other way
  around.
- **Where the names go.** A name is level with the end of its line. When 2 of them are closer than a line of text, set
  `--fp-chart-shift` on their `<p>`: how far each is moved, in lines of text, and less than 0 for up.
- **What stands at a point.** A number is a `<b>` with `--fp-chart-x`, from 0 to 100, and `--fp-chart-value`. A line that ends
  early has an `<i>` with the same 2 at its last point, and `data-early` on its `<p>`.

On another ground than the page, such as a fill, set `--fp-chart-ground` to its color. It is in the gaps where 2 lines cross.
In a dialog it is right already.

## For screen readers

- The drawing is one picture with `role="img"`, and nothing in it is read. Its `aria-label` says what is drawn and from when
  to when: "Runs a day, Nov 30 to Dec 27, and how many failed". The sentence over it says what it shows, so don't repeat that.
- All the numbers are in the table. Give it a `<th scope="row">` for each day, and its own name.
- Columns are not tab stops. 28 of them would be in the way of everybody who uses a keyboard, and the table has the same.
- `title` is a real heading. Set `level` so that it follows the one over it.
