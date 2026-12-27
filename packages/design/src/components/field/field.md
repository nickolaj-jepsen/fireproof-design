A field pairs a control with its visible label, hint and error. [Input](../input/), [Select](../select/) and the other
form components render it automatically when given `label`. Use `FieldSet` (`fp-field` on `<fieldset>`) for a group of
controls answering one question.

- **Always wrap in `FieldGroup` (`fp-field-group`)**, even for a single field: it spaces fields and caps width at `32rem`
  (full width with `layout="row"`).
- **Set `layout="row"` (`data-layout="row"`) on `FieldGroup`** for settings pages so labels share one column; use the
  default stacked layout for top-to-bottom forms.
- **Validate on blur or submit**, not while typing. Mark optional fields (`"Notes (optional)"`) rather than required
  ones.
- **Form buttons go in `FieldActions` (`fp-field-actions`)** aligned with the fields, primary action first.

## In React

Controls generate their own ids from `name` and wire `aria-describedby` / `aria-invalid`; pass an explicit `id` when
something links to the field (such as a top error notice).

After a form action completes, React resets uncontrolled inputs to `defaultValue`. Return submitted values from the
action so input is not lost:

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

For a custom control, use `Field`'s render prop to spread id and ARIA attributes onto the focusable element:

```tsx
<Field label="Color" hint="The filament that is loaded.">
  {(control) => <input type="color" name="color" {...control} />}
</Field>
```

## In Astro

The generated id equals `name`. Pass an explicit `id` when 2 controls share a `name`, or on `Textarea`/`Select` with a
slotted label. A `FieldSet` needs `id`, `name` or `prefix` to wire a hint or error.

For a custom control, wire `aria-describedby` (`<id>-error`, `<id>-hint`) yourself:

```astro
<Field id="color" label="Color" hint="The filament that is loaded.">
  <input type="color" id="color" name="color" aria-describedby="color-hint" />
</Field>
```
