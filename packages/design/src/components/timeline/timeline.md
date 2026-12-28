Use a timeline to show where the time of one run went, and which steps ran at the same time. For what each step printed
use [steps](../steps/); for how the last runs ended use [runs](../runs/); when only how long matters use a
[bar](../bar/) in a table, where all bars start at one edge.

- **One unit for `max`, `start`, `took` and `scale`,** with `start` and `scale` counted from the start of the run.
  `startText` and `tookText` are shown as you write them.
- **`scale`:** 3 to 7 times from 0 and evenly apart, or the rows get no marks. Only the first needs its unit ("0 min",
  "1", "2").
- **While it runs,** `max` is now, and so is the end of the step that is running.
- **Not started:** give `null` for `start` and `took`, and "Not yet" as the text of both.
- **Screen readers** get the table without the bars, so nothing but the numbers says that 2 steps overlapped. When that
  is the point, write it in the `caption`.
- **Right to left:** the words and the columns turn, but time still goes from left to right.
