Use a checkbox for a yes or no that is saved with the form, or to pick any number of things from a short list. For
something that happens the moment it's pressed, use a [switch](../switch/). To pick just one, use [radios](../radio/).

## Rules

- **Say what checking it does:** "Show who took the picture". The reader then knows what an empty box means too.
- **Never turn it around.** "Don't show the name" makes people check a box to say no.
- **Put a few in a [field set](../field/)**, whose label is the question. A single checkbox needs none.
- **Leave out the `hint`, or `fp-checkbox-hint`, when the text says enough.** It's part of the label and read out each
  time, so keep it to a sentence, without links.
- **Say why a box can't be checked**, in the hint. A gray box alone is a riddle.

## Some of them

A box above a group can show that some are checked and others are not. HTML has no attribute for this, so script sets
it, and in React `indeterminate` does:

```js
all.indeterminate = checked > 0 && checked < files.length;
```

It only changes how the box looks: `checked` still says what is sent.

## Without words

In a table where each row can be picked, the row says what the box is for. Leave the text out and name it for a screen
reader: `aria-label="Pick bag-comb.stl"`.

## For screen readers

It's a real checkbox inside its label, so the text, the hint and the error are its name. `error` marks the box as wrong. In
HTML, set `aria-invalid="true"` on it, and put the text in a `fp-checkbox-error`.

When the error is about a few of them together, put it in `error` on the field set around them, and `aria-invalid` on the
box that is wrong. In HTML, point `aria-describedby` on the `<fieldset>` to it.
