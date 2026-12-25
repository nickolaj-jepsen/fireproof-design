Use radios when the reader picks one of 2 to 7 and has to compare them first. When the choices are 1 or 2 words each, a
[segmented choice](../segmented/) takes less room. Over 7, use a [select](../select/). For any number of them, use
[checkboxes](../checkbox/).

## Rules

- **Put them in a [field set](../field/)**, whose label is the question. A screen reader reads it with each choice.
- **Choose one from the start**, the one most people want. An empty group can't be made empty again.
- **If no answer is a safe guess, choose none and make it `required`.** The reader then has to decide.
- **Always under each other.** Side by side, it's hard to see which circle belongs to which word.
- **In an order people expect:** by size, by price, or the most used first.
- **"None" and "Something else" are choices too.** Write them out, last.
- **Give each one a `hint`, or `fp-radio-hint`, or none of them.** It says what the choice means or costs, and is read
  out with it.

## For the keyboard

Tab goes to the chosen one, and the arrow keys choose among the rest. This works because they share a `name`.
Questions with the same `name` become one.

## Without words

In a table where 1 row can be picked, the row says what the radio is for. Leave the text out and name it for a screen
reader: `aria-label="Use PETG"`.
