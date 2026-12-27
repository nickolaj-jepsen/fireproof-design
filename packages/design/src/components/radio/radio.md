Use radios to pick 1 of 2 to 7 choices that need comparison or hints. For 1 or 2 word choices use
[segmented](../segmented/); for more than 7 use [select](../select/); for multiple selections use
[checkboxes](../checkbox/).

- **Always stack vertically** and wrap in a [field set](../field/) (automatic in `RadioGroup`).
- **Preselect the safe default**, or leave none selected with `required` so the reader must decide (once chosen, a radio
  cannot be unchecked). Give hints to all options or none.
- **Table-row selection:** use a standalone `Radio` without visible text and pass `aria-label="Use PETG"` (also used in
  Astro when an option needs slot markup).

## Options and state

`RadioGroup` takes `options` (shared shape with `Select` and `Segmented`):

```tsx
<RadioGroup
  label="Before work is merged"
  name="review"
  defaultValue="always"
  options={[
    { value: "always", label: "Ask me every time" },
    { value: "checks", label: "Merge when the checks pass", hint: "Changes to secrets still ask." },
  ]}
/>
```

In Astro, use `value` instead of `defaultValue`. In React, `onValueChange` receives the selected value, and
`value={null}` represents no selection yet.
