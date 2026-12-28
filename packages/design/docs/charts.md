A chart is for a shape that words can't say: a peak, a change of pace, 2 lines that part. For everything else a number or
a table is quicker to read and to write.

## Which one

| The question                    | Use                                                        |
| ------------------------------- | ---------------------------------------------------------- |
| How do things stand?            | [Facts](../src/components/facts/facts.md) that are `large` |
| Which of these is the most?     | [Bar](../src/components/bar/bar.md) in a list or a table   |
| How much is left?               | [Meter](../src/components/meter/meter.md)                  |
| Which way is it going?          | [Trend](../src/components/trend/trend.md) beside a number  |
| How much was it on each day?    | [Chart](../src/components/chart/chart.md) with columns     |
| How do these compare over time? | [Chart](../src/components/chart/chart.md) with lines       |
| When did it fail?               | [Runs](../src/components/runs/runs.md)                     |
| What is it made of?             | [Split](../src/components/split/split.md)                  |
| Where did the time go?          | [Timeline](../src/components/timeline/timeline.md)         |
| What was it exactly?            | [Table](../src/components/table/table.md)                  |

There is no pie, no gauge and no second axis. A split shows the parts of a whole on one line, where lengths can be
compared. A gauge is a meter that takes more room. For 2 things with different units, use 2 charts under each other.

## Rules

- **Say what it shows in a sentence,** and let the drawing prove it: "719 runs so far, 90 more than in the 28 days before."
  When you can't write that sentence, the chart isn't ready.
- **Print the 2 numbers that matter,** mostly the highest and the last. With a number on every mark, none of them stands
  out. The rest is in the table.
- **Always give the numbers in a table too.** Pointing at a day needs a mouse. The table works for everybody.
- **Start amounts at 0.** A bar that starts at 90 makes 94 look like twice as much as 92.
- **Leave a gap where nobody counted.** A 0 says that nothing happened, and that is something else.
- **Compare with something people know:** the time before, a limit, what is usual.
- **Keep one scale for things that are compared.** 2 trends in a table with a scale each look equal when they aren't. Set the
  same `max` on both.

## Color

Most charts have one color, and it is the ink of the text. What stands around the thing that matters is gray.

| Token               | For                                                       |
| ------------------- | --------------------------------------------------------- |
| `--fp-chart-1`      | The first series, and the only one when there is just one |
| `--fp-chart-2`      | The second                                                |
| `--fp-chart-3`      | The third                                                 |
| `--fp-chart-4`      | The fourth, and the last                                  |
| `--fp-rule-control` | The rest: earlier weeks, other projects                   |
| `--fp-rule-strong`  | The line that the marks stand on                          |

- **A hue only tells series apart.** It never says how much, and never that something is good.
- **A series keeps its color** when another one is taken away, and on every page where it comes back. In `ChartLines` that
  is `color`, and `data-series` in HTML.
- **Red, yellow and blue belong to the states,** and the accent to what is chosen. A series never gets them.
- **Every line is named where it ends.** The 4 colors differ enough for people who are color-blind, but a name needs no
  comparing.
- **With more than 4, add the smallest up to 1 gray line,** or give each a small chart of its own with the same scale.

The 4 have at least 3:1 against the page in both themes. That is enough for a mark, and not for words: a number takes the
color of text.

## In your own drawings

When none of the components fits, draw it as a `figure` in the same way. Bars are borders, because a background is left out in
print and in forced colors. Lines are an SVG that is stretched to its place, with `vector-effect: non-scaling-stroke`. Take
the colors from the tokens above, and give it a name and a table.
