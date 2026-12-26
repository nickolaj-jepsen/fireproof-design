Use a select when there are many known answers and the reader already knows which one they want: a country, a printer, a
model. For up to 7, use [radios](../radio/) or a [segmented choice](../segmented/), where every answer is in view. When
something has to be typed, use an [input](../input/).

## Rules

- **Give it a `label`**, or put it in a [field](../field/) in HTML. A `hint` and an `error` go the same way.
- **Choose the most likely answer from the start.** If no answer is a safe guess, let the first option be empty, such as
  "Choose a license", and make the select `required`.
- **Sort it the way people look for it:** names from A to Z, sizes from small to large.
- **Keep the options short, with what differs first.** The box shows one line, and cuts what is longer.
- **To pick more than 1, use [checkboxes](../checkbox/).** Hardly anyone finds out how to do that in a select.
- **Don't leave the page when an option is chosen.** With the keyboard, some browsers choose each option on the way.

## The list

It's a real select. In a browser where a page can style the list, it follows the theme and marks the chosen option with the
accent. Elsewhere the system shows its own, which works just as well.

`Select` takes the answers as `options`, or as `<option>` elements when they are in groups. In Astro,
`value` says which one is chosen from the start, or `selected` on an `<option>`. In React, `onValueChange` gives the chosen
one, and TypeScript knows which there are:

```tsx
const [printer, setPrinter] = useState("ember");

<Select label="Quality" name="quality" options={["draft", "normal", "fine"]} defaultValue="normal" />
<Select label="Printer" value={printer} onValueChange={setPrinter} options={printers} />
```

An option is a word, or a `value` with its `label`. [Radios](../radio/) and the [segmented choice](../segmented/) take the
same ones, so changing one into another is changing the tag.

In HTML, put `fp-select` on a `<span>` around the `<select>`. It holds the caret.

## For screen readers

The label is its name. When no answer was picked and there has to be one, `error` does the rest. In HTML, set
`aria-invalid="true"` on the select, which also gives it a red edge, and point `aria-describedby` to the error. The
[field](../field/) says how.
