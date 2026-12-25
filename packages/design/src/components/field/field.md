Put every control that takes an answer in a field. It holds the label and the control together, and has a fixed place
for a hint and an error.

## Rules

- **Every control has a visible label.** A placeholder disappears as soon as someone types, so it can't be the label.
- **A label names the thing:** "Layer height", not "Enter the layer height".
- **A hint is for what can't be guessed**, such as a unit or a format. If the label already says it, leave it out.
- **An error says what is wrong, then what to do:** "0.6 is too thick for this nozzle. Use 0.3 or less."
- **Show an error after the answer, not during it.** Check when the reader leaves the field or sends the form.
- **Mark the optional fields, not the required ones:** "Notes (optional)". Ask for less, and most forms need no marks.

## Stacked or beside

Use `row` for settings, where people look down the labels to find one. Use the default for a form that is filled in
from top to bottom.

## For screen readers

The hint and the error are read out with the control because its `aria-describedby` names them. Set `aria-invalid="true"`
on the control when there is an error, and take it off when it's fixed.
