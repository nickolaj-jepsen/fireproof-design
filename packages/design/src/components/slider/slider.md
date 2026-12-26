Use a slider for about how much, when the reader finds the right place by trying: grain, volume, zoom. When the exact
number matters, use an [input](../input/). For a few steps with names, use a [segmented choice](../segmented/).

## Rules

- **Show the result while it moves.** A slider that only counts after a Save button is a slow way to type a number.
- **Leave out the value when the result can be seen.** Show it when it's a number people know or will write down.
- **Give the value its unit:** "15%", "0.20 mm".
- **Keep the track from changing length under the pointer.** The components find the width of the longest value from
  `min` and `max`. In HTML set `--fp-slider-output`. To line up a few sliders, give all of them the same `outputWidth`.
- **Use steps people can hit.** 100 steps on a phone are 3px each.
- **Offer a way back to the start value** when there is a right one. A reset button in a form does it. When a script of
  yours sets the value, send the event too, or the text stays as it was:
  `input.dispatchEvent(new Event("input", { bubbles: true }))`.

## Keeping the value up to date

The browser moves the slider, but the value after it is ordinary text. Set `unit`, or `data-fp-slider` on the `output`,
and the shared script writes the value there, with as many decimals as the steps have. Use an empty unit for a bare
number.

In React, when your state holds the value, `format` can say it in any other words:

```tsx
<Slider
  label="Grain"
  value={grain}
  onValueChange={setGrain}
  format={(grain) => (grain > 50 ? "Coarse" : "Fine")}
/>
```

In Astro, set `output` and `aria-valuetext` to the words it starts with, and change both from a script of the page.

## For screen readers

The slider reads its own number, and `aria-valuetext` gives it the unit or the words as well. `aria-live="off"` on the
`output` keeps the text after the track from being read a second time.
