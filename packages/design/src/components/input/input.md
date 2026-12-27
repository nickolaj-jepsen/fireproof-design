Use an input for free-form text, numbers or dates. For known choices use [radios](../radio/),
[segmented](../segmented/) or [select](../select/).

- **Wrap forms in `FieldGroup` (`fp-field-group`)** to cap input width, and pass `label`, `hint` and `error` (see
  [field](../field/) for HTML wiring and React form resets). Without a visible label (such as inside a table cell), pass
  `aria-label` or `aria-labelledby`.
- **Multi-line text:** use `Textarea` (`fp-input` on `<textarea>`), which auto-grows. In Astro, pass initial content via
  `value` or children.
- **Typeface:** inputs default to mono for exact characters (paths, numbers, keys). Override with
  `font-family: var(--fp-serif)` for long prose such as comments.
