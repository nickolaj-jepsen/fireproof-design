Use runs to show how the last runs of a job ended, and when one failed. Each run is a tick on a line, the oldest first:
short and gray when it passed, and right through the line when it failed. For how one thing stands now, a
[state](../state/) is enough. For how many there were on each day, use a [chart](../chart/). For how long each one took and
who started it, use a [table](../table/).

## Rules

- **Say it in a sentence first,** in `text`: "26 of the last 30 runs passed." That is the answer, and the ticks only show
  when the others were. When a page has room for one of the 2, take the sentence.
- **Explain every tall tick in the key.** Nobody can guess that a tall one needs review. Use a `RunsKey`, or a `div` in
  `fp-runs-key`, for each kind, with a link to each of those runs: a date or a number, which stays on one line. The tick
  itself is too thin to click.
- **Leave out of the key what didn't happen.** When all went well there is no key.
- **Give no more runs than fit.** A tick needs 5px, so a rail or a phone has room for about 50. The strip draws every run
  it gets, also when they touch, so the page takes the newest ones.
- **Use `off` only for a run that was skipped.** The gap says that something is missing. Nothing is on a day when no run was
  planned, so leave that day out.
- **Take a table when more than a third failed.** The strip is for the few that stand out, and then nothing does.

## In a table

Use `RunsStrip`, or `fp-runs-strip` on a `span`. It is as tall as a line of text, and its ticks are 7px apart, or 5px where
it is narrow: 30 runs take 204px or 146px.

- **Give every job the same number of runs.** The strips then line up, and what failed on the same day stands in one
  column.
- **Say in the caption what goes through the line.** There is no key to say it.
- **Put a [state](../state/) after the strip only when the job is running or needs someone now.** With both in a
  [row](../row/), the state goes under the strip where there is no room beside it.

## Before the first run

With an empty list, `Runs` draws no strip and no dates, so let `text` say it: "No runs yet." In a table, write those words
in the cell in place of the strip.

## For screen readers

In `Runs` the strip is hidden, because the sentence and the key say the same in words. A failed run that isn't in the key
is there only for people who see it.

A strip that stands alone needs those words in an `aria-label`: "26 of the last 30 runs passed. Failed: Dec 16, Dec 17, Dec
18." In HTML it needs `role="img"` too. Where the next cell says it already, use `aria-hidden="true"` and no label.

The title is an `h3`. Set `level` when the heading above it isn't an `h2`.

Time goes from left to right on a page in Arabic or Hebrew too, and `start` stays at the left.
