Use a checkbox for a yes or no saved with a form, or to pick any number from a short list. For an immediate toggle use a
[switch](../switch/); to pick only one, use [radios](../radio/).

- **Group related boxes in a [field set](../field/)** whose label is the question; a single checkbox needs none.
- **Group errors** go in `error` on the field set, with `aria-invalid="true"` on the wrong box (and `aria-describedby` on
  `<fieldset>` in HTML). Single-box errors use `error` on `Checkbox` (`fp-checkbox-error` in HTML).
- **Filters beside a list or a grid** show how many things each one stands for in `count`. Put text that holds an element,
  such as a `<code>`, in one `<span>`. The count is as wide as the room after the text, so with `display: flex` its
  `::before` can draw a line of dots there.
- **Table-row selection:** omit visible text and pass `aria-label="Pick bag-comb.stl"`.

## Indeterminate state

HTML has no attribute for a partially checked parent box. Set `indeterminate` in React or via script:

```js
all.indeterminate = checked > 0 && checked < files.length;
```

This is visual only; `checked` still controls form submission.
