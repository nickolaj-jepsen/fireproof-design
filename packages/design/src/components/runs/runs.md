Use runs to show how the last runs of a job ended and when one failed. For how one thing stands now use a
[state](../state/); for how many there were each day use a [chart](../chart/); for how long each one took, or when more
than a third failed, use a [table](../table/).

- **Say it in `text` first:** "26 of the last 30 runs passed." The strip is hidden from screen readers, so what is in
  neither `text` nor the key is only there to look at. Before the first run, `Runs` draws no strip: write "No runs
  yet." In a table, those words take the place of the strip.
- **Explain every tall tick** in a `RunsKey` (`fp-runs-key`), with a link to each of those runs. The ticks are too
  thin to click.
- **Give only the newest that fit.** A tick needs 5px, so a phone has room for about 50. The strip draws all it gets,
  also when they touch.
- **`off`** is for a run that was skipped. Leave out the days when none was planned.
- **In a table,** use `RunsStrip` (`fp-runs-strip`) with as many runs in every row, so the same day is one column. Say
  in the caption what a tall tick means.
- **Right to left:** time still goes from left to right, and `start` stays at the left.
