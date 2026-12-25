Put every control that takes an answer in a `Field`, or `fp-field`. It holds the label and the control together, and has a
fixed place for a hint and an error. A few controls that answer one question, such as radios, go in a `FieldSet`: the same
class on a `<fieldset>`.

## Rules

- **Every control has a visible label**, in `label` or `fp-field-label`. A placeholder disappears as soon as someone
  types, so it can't be the label.
- **A label names the thing:** "Layer height", not "Enter the layer height".
- **A hint is for what can't be guessed**, such as a unit or a format. It goes in `hint`, or `fp-field-hint`. If the
  label already says it, leave it out.
- **An error says what is wrong, then what to do:** "0.6 is too thick for this nozzle. Use 0.3 or less." It goes in
  `error`, or `fp-field-error`.
- **Show an error after the answer, not during it.** Check when the reader leaves the field or sends the form.
- **Mark the optional fields, not the required ones:** "Notes (optional)". Ask for less, and most forms need no marks.

## The end of a form

The buttons go in `FieldActions`, or `fp-field-actions`, on the edge of the fields. The main one comes first and says
what happens: "Save", not "OK".

## Stacked or beside

Fields under each other go in a `FieldGroup`, or `fp-field-group`, which sets the space between them.

Use `layout="row"`, or `data-layout="row"`, for settings, where people look down the labels to find one. Use the default
for a form that is filled in from top to bottom. The labels in a group share one column. Set how wide it is with
`labelWidth`, or `--fp-field-label`, when 10rem is too much or too little.

## For screen readers

The hint and the error are read out with the control because its `aria-describedby` names them: `<id>-error` and
`<id>-hint`, where `<id>` is the id of the control. `describedBy` writes that. A `FieldSet` with an `id` does it by
itself. Set `aria-invalid="true"` on the control when there is an error, and take it off when it's fixed.
