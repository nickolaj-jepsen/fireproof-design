import { examples } from "../../contract.ts";
import { Field, FieldGroup } from "../field/field.tsx";
import { Input, Textarea } from "./input.tsx";

const narrow = { maxWidth: "24rem" };

export default examples([
  {
    name: "One line",
    about: "Always in a field, which gives it a label.",
    react: (
      <Field id="title" label="Title" style={narrow}>
        <Input id="title" name="title" defaultValue="Fog on the fjord" />
      </Field>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="title">Title</label>
  <input class="fp-input" id="title" name="title" type="text" value="Fog on the fjord">
</div>`,
  },
  {
    name: "Many lines",
    about: "It grows with the text.",
    react: (
      <Field id="notes" label="Notes (optional)" style={narrow}>
        <Textarea
          id="notes"
          name="notes"
          defaultValue={"Print in PETG.\nThe hooks are too weak in PLA."}
        />
      </Field>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="notes">Notes (optional)</label>
  <textarea class="fp-input" id="notes" name="notes">Print in PETG.
The hooks are too weak in PLA.</textarea>
</div>`,
  },
  {
    name: "With an error",
    about: "The words say what is wrong and what to do. The red edge shows where.",
    react: (
      <Field
        id="width"
        label="Width"
        error="80 cm doesn't fit on the plate. Use 25 cm or less."
        style={narrow}
      >
        <Input
          id="width"
          name="width"
          defaultValue="80 cm"
          aria-invalid="true"
          aria-describedby="width-error"
        />
      </Field>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="width">Width</label>
  <input class="fp-input" id="width" name="width" type="text" value="80 cm" aria-invalid="true" aria-describedby="width-error">
  <p class="fp-field-error" id="width-error">80 cm doesn't fit on the plate. Use 25 cm or less.</p>
</div>`,
  },
  {
    name: "Underline",
    react: (
      <Field id="email" label="Email" style={narrow}>
        <Input
          id="email"
          name="email"
          type="email"
          variant="underline"
          placeholder="you@example.com"
        />
      </Field>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="email">Email</label>
  <input class="fp-input" id="email" name="email" type="email" data-variant="underline" placeholder="you@example.com">
</div>`,
  },
  {
    name: "Fixed and not available",
    about:
      "Text in a `readonly` input can still be selected and copied. A `disabled` one is skipped by the keyboard.",
    react: (
      <FieldGroup style={narrow}>
        <Field id="key" label="Project key">
          <Input id="key" readOnly defaultValue="bag-comb" />
        </Field>
        <Field id="version" label="Version">
          <Input id="version" disabled defaultValue="Set when published" />
        </Field>
      </FieldGroup>
    ),
    html: `<div class="fp-field-group" style="max-width:24rem">
  <div class="fp-field">
    <label class="fp-field-label" for="key">Project key</label>
    <input class="fp-input" id="key" type="text" readonly value="bag-comb">
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="version">Version</label>
    <input class="fp-input" id="version" type="text" disabled value="Set when published">
  </div>
</div>`,
  },
]);
