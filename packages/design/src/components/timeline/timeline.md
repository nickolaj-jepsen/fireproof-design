Use a timeline to show where the time of one run went, and which of its steps ran at the same time. It is a table of steps.
The line under each row stands for the whole run, and it is thick from when the step started until it ended. For how the
last runs of a job ended, use [runs](../runs/). When only how long matters and not when, use a [bar](../bar/) in a table:
bars that start at the same edge are easier to compare.

Leave it out when one step after the other did what it always does. "Took 5:16, and 5:00 of it was the pictures" says more
than a drawing of it.

## Rules

- **Say in the caption which run it is and how long it took:** "Update the icons, failed after 5:04". When 2 steps at once
  is the point, say that too.
- **Put the steps in the order they started.** The bars then go down like stairs, and the ones that ran at the same time
  are close together.
- **Print when a step started and how long it took,** in `startText` and `tookText`. The bar shows about when it was, and one
  of a second is drawn wider than it is, or nobody would see it.
- **Count everything from the start of the run,** in one unit: `max`, `start`, `took` and the times under it. Seconds are a good
  one. How the words are written is up to you.
- **Give 3 to 7 times in `scale`, from 0 and evenly apart,** and the unit only with the first: "0 min", "1", "2". There is then a mark
  at each of them on every line. In HTML, set `--fp-timeline-every` for that.
- **While a run is going, let it end now.** `max` is how long it has been, and so is the end of the step that is running.

## States

Set `state` only on a step that didn't simply end. It writes the word after the name, and gives the bar a color and another
shape. For another word, or another language, set `stateText`.

| State     | Word         | Bar                                   |
| --------- | ------------ | ------------------------------------- |
| `failed`  | Failed       | Red, with a stop at its end           |
| `running` | Running      | Blue, with gaps where it goes on      |
| `waiting` | Needs review | Yellow and hollow: nobody works on it |

In HTML, put `data-state` on the row, and a [state](../state/) after `fp-timeline-name`, inside the link when there is one.

A step that hasn't started gets `null` for `start` and `took`, and the words "Not yet". In HTML, leave the 2 properties out.
It has no bar then.

## Rows

With `href` the whole row is a link to the step. Give it to every step or to none. Set `current` on the one that is open
beside the table: its bar is in ink, unless it has the color of a state.

Everything else is as in a [table](../table/): it needs a caption or the id of a heading, and it scrolls inside itself where
it doesn't fit. The bars are as wide as what can be seen, so nobody has to scroll for them.

## For screen readers

- It is read as the table it is: the name, its state, when it started and how long it took. The bars aren't read, and the
  times under them are hidden with `aria-hidden="true"` on the `tfoot`.
- Nothing says that 2 steps overlapped but their numbers. When it matters, write it in the caption or in a sentence above.
- Time goes from left to right on a page in Arabic or Hebrew too. The words and the columns turn.
