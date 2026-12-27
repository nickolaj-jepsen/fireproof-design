Use a slider for approximate values found by adjusting (grain, volume, zoom). For exact numbers use [input](../input/);
for named steps use [segmented](../segmented/).

- **Show live feedback while dragging**, and omit the numeric output when the visual result speaks for itself.
- **Prevent track jitter:** components calculate `--fp-slider-output` from `min` and `max`; pass `outputWidth` to align
  multiple sliders.
- **Programmatic updates:** if your own script changes `.value`, dispatch an input event so the readout updates:
  `input.dispatchEvent(new Event("input", { bubbles: true }))`.

## Formatting the readout

Set `unit` (or `data-fp-slider` on `<output>`) so the shared script mirrors the value with step-matched decimals (pass
`unit=""` for a bare number). In React with controlled state, pass `format` for custom words:

```tsx
<Slider
  label="Grain"
  value={grain}
  onValueChange={setGrain}
  format={(grain) => (grain > 50 ? "Coarse" : "Fine")}
/>
```

In Astro, pass initial `output` and `aria-valuetext` and update both from your page script.
