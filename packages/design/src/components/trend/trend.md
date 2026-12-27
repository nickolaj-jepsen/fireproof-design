Use a trend right before a number, to show which way it goes. It is a drawing the size of a word, with a small column for
each week or day. The last one is in ink, because it is the number beside it. The rest are gray.

To read what it was on one day, use a [chart](../chart/) or a [table](../table/). To compare how much things are now, use a
[bar](../bar/). To see which runs failed, use [runs](../runs/).

## Rules

- **Put it before its number, and end it with that number.** The drawing has no numbers of its own, so without one it says
  only "more" or "less".
- **Say how long it is, where everybody can read it:** "12 weeks" in the caption, in the head of the column or in the label.
- **Give everything that is compared the same `max`.** Without it the largest value is as tall as the text, and 2 projects
  look equal when one is 10 times the other.
- **Use 7 to 30 values.** Each takes 5px in a table and 6px in an article, so more don't fit in a line. Fewer are quicker to
  read as numbers.
- **Use words for a small change.** The columns start at 0, so a number that goes from 95 to 97 looks flat.
- **Say it when nobody counted.** That value is `null`, and it leaves a gap. So does a 0, and only words can tell the 2 apart.
- **Put a [state](../state/) beside the number when it is bad news.** Up is good for downloads and bad for costs, so a
  trend has no color for either.

## In a sentence

Put a `<span>` without a class around the trend and its number, with nothing else in it. A line then never ends between
the two. A sentence has room for one trend, or for 2 that are compared.

## In a table

Put it in the cell of its number, before it. When some numbers have more digits than others, give the trends a column of
their own, with `data-align="end"` on its cells. They then stand under each other.

## In plain HTML

The drawing is 100 wide and 100 tall, whatever its size on the page. For each value there is a stroke, `M` with its place and
100, and then `V` with its top:

- The place is `(i + 0.5) / count * 100`, where `i` is 0 for the first value.
- The top is `100 - value / max * 100`. Make it 93 at most when the value is over 0: that is 1px in a table, and with less a
  small number looks like none.

The last value has a path of its own, with `fp-trend-last`. Set `--fp-trend-count` to the number of values, with those that
nobody counted.

## For screen readers

- Say in `aria-label` how many values there are and what shape they have: "12 weeks, rising". The number is read after it.
  Don't list the values.
- When the sentence around it says that already, set `aria-hidden="true"` and leave the label out.
