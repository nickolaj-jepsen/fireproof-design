A field holds a control and its label together, and has a fixed place for a hint and an error. In HTML it's a `fp-field`
around every control that takes an answer. As components, [input](../input/), [select](../select/) and the others draw it
themselves when they get a `label`.

A few controls that answer one question, such as a width and a height, go in a `FieldSet`: the same class on a
`<fieldset>`.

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

Fields go in a `FieldGroup`, or `fp-field-group`, also when there is only one. It sets the space between them and keeps
them at most 32rem wide. With the labels beside them, they are as wide as their place.

Set `layout="row"`, or `data-layout="row"`, on the group for settings, where people look down the labels to find one. Use
the default for a form that is filled in from top to bottom. The labels in a group share one column. Set how wide it is
with `labelWidth`, or `--fp-field-label`, when 10rem is too much or too little.

## In React

```tsx
<Input name="height" label="Layer height" hint="In millimeters." error={errors.height} />
```

The control makes the ids, marks itself as wrong and points to the error and the hint. The id starts with the `name`. Give
it an `id` of your own when something links to it, such as a notice that counts the errors.

After the form of an action is sent, React puts every control back to its `defaultValue`. Send back what was typed, and
nothing is lost:

```tsx
const QUALITIES = ["draft", "fine"] as const;
interface Sent {
  height?: string;
  quality?: (typeof QUALITIES)[number];
  error?: string;
}
async function savePart(_: Sent, form: FormData): Promise<Sent> {
  const height = String(form.get("height"));
  const quality = QUALITIES.find((q) => q === form.get("quality"));
  return Number(height) > 0.3 ? { height, quality, error: "Too thick. Use 0.3 or less." } : {};
}

const [sent, save] = useActionState(savePart, {});

<form action={save}>
  <Input name="height" label="Layer height" error={sent.error} defaultValue={sent.height} />
  <Select name="quality" label="Quality" options={QUALITIES} defaultValue={sent.quality} />
</form>;
```

`Field` is for a control of your own. It gives you what goes on the element that takes the focus:

```tsx
<Field label="Color" hint="The filament that is loaded.">
  {(control) => <input type="color" name="color" {...control} />}
</Field>
```

## In Astro

```astro
<Input name="height" label="Layer height" hint="In millimeters." error={errors.height} />
```

It's the same, but the id is the `name` as it is. Set the `id` when 2 controls on a page have the same name, such as in 2
forms, and on a `Textarea` or a `Select` with its label in a slot. A `FieldSet` needs an `id`, a `name` or a `prefix` for a
hint or an error.

`Field` goes around a control of your own, and you point to the hint and the error yourself:

```astro
<Field id="color" label="Color" hint="The filament that is loaded.">
  <input type="color" id="color" name="color" aria-describedby="color-hint" />
</Field>
```

## For screen readers

The hint and the error are read out with the control because its `aria-describedby` names them: `<id>-error` and
`<id>-hint`, where `<id>` is the id of the control. Set `aria-invalid="true"` on the control when there is an error, and
take it off when it's fixed. The components do all of this.
