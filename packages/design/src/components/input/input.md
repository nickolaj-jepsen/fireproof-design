Use an input for an answer only the reader can write. When there are a few known answers, let them pick instead, with
[radios](../radio/), a [segmented choice](../segmented/) or a [select](../select/).

## Rules

- **Give it a `label`**, or put it in a [field](../field/) in HTML. A `hint` and an `error` go the same way.
- **Set the `type`, `inputmode` and `autocomplete`** that fit. A phone then shows the right keyboard, and the browser
  can fill in what it knows.
- **Make it about as wide as the answer.** A year in a full-width box looks like it wants a sentence.
  A `FieldGroup`, or `fp-field-group`, keeps one field or a whole form from getting too wide.
- **A placeholder shows the format**, such as `you@example.com`. It is never the only instruction.
- **Use a `Textarea`, or `fp-input` on a `<textarea>`, for more than a line.** It grows with the text.
  In Astro, what it starts with is its `value`, or goes inside.
- **Accept what people type.** Remove a stray space or a missing `https://` for them, and don't show an error for it.

## Type is mono

What the reader types is shown in mono, because each character counts: a path, a number, a key. Long text for others to
read, such as a comment, can be set in serif with `font-family: var(--fp-serif)`.

## For screen readers

The label is its name. When the answer is wrong, `error` does the rest. In HTML, set `aria-invalid="true"` on the input,
which also gives it a red edge, and point `aria-describedby` to the error. The [field](../field/) says how.

Where something else on the page is the label, such as the head of a table, give it `aria-label` or `aria-labelledby`.
