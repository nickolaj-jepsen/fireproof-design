Use a slider for about how much, when the reader finds the right place by trying: grain, volume, zoom. When the exact
number matters, use an [input](../input/). For a few steps with names, use a [segmented choice](../segmented/).

## Rules

- **Show the result while it moves.** A slider that only counts after a Save button is a slow way to type a number.
- **Leave out the value when the result can be seen.** Show it when it's a number people know or will write down.
- **Give the value its unit:** "15%", "0.20 mm".
- **Set how wide the value can get**, with `outputWidth` or `--fp-slider-output`. Otherwise the track changes length
  under the pointer.
- **Use steps people can hit.** 100 steps on a phone are 3px each.
- **Offer a way back to the start value** when there is a right one.

## Keeping the value up to date

The browser moves the slider, but the value after it is ordinary text. Set `unit`, or `data-fp-slider` on the `output`,
and the shared script writes the value there, with as many decimals as the steps have. Use an empty unit for a bare
number.

For any other words, such as "Coarse", set `output` from your own state.

## For screen readers

The slider reads its own number, and the script gives it the unit as well, in `aria-valuetext`. When you set `output`
yourself, set `aria-valuetext` to the same words. `aria-live="off"` on the `output` keeps the text after the track from
being read a second time.
