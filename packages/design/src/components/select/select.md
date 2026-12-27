Use a select when picking 1 of more than 7 known values. For up to 7 use [radios](../radio/) or
[segmented](../segmented/); for free text use [input](../input/); for multiple choices use [checkboxes](../checkbox/).

- **Pass `label`, `hint` and `error`** (or wrap in [field](../field/) in HTML). Do not navigate immediately on change
  (keyboard arrowing fires `change` in some browsers).
- **Options:** pass `options` (same string or `{ value, label }` shape as `RadioGroup` and `Segmented`), or pass
  `<option>` / `<optgroup>` children directly:
  ```tsx
  const [printer, setPrinter] = useState("ember");

  <Select label="Quality" name="quality" options={["draft", "normal", "fine"]} defaultValue="normal" />
  <Select label="Printer" value={printer} onValueChange={setPrinter} options={printers} />
  ```
- **Astro vs React:** Astro takes `value` (or `selected` on `<option>`); React takes `defaultValue` or controlled
  `value` + `onValueChange` (inferred from `options`).
- **Plain HTML:** wrap `<select>` in `<span class="fp-select">` to draw the caret.
