import { examples } from "../../contract.ts";
import { FieldGroup } from "../field/field.tsx";
import { Input, Textarea } from "./input.tsx";

export default examples([
  {
    name: "One line",
    about:
      "Always in a field, which gives it a label. It fills its place. A `FieldGroup` keeps it at most 32rem wide.",
    frame: { "data-place": "narrow" },
    react: <Input label="Title" name="title" defaultValue="Fog on the fjord" />,
    html: `<div class="fp-field">
  <label class="fp-field-label" for="title">Title</label>
  <input class="fp-input" id="title" name="title" type="text" value="Fog on the fjord">
</div>`,
  },
  {
    name: "Many lines",
    about: "It grows with the text.",
    frame: { "data-place": "narrow" },
    react: (
      <Textarea
        label="Notes (optional)"
        name="notes"
        defaultValue={"Print in PETG.\nThe hooks are too weak in PLA."}
      />
    ),
    html: `<div class="fp-field">
  <label class="fp-field-label" for="notes">Notes (optional)</label>
  <textarea class="fp-input" id="notes" name="notes">Print in PETG.
The hooks are too weak in PLA.</textarea>
</div>`,
  },
  {
    name: "With an error",
    about: "The words say what is wrong and what to do. The red edge shows where.",
    frame: { "data-place": "narrow" },
    react: (
      <Input
        label="Width"
        error="80 cm doesn't fit on the plate. Use 25 cm or less."
        name="width"
        defaultValue="80 cm"
      />
    ),
    html: `<div class="fp-field">
  <label class="fp-field-label" for="width">Width</label>
  <input class="fp-input" id="width" name="width" type="text" value="80 cm" aria-invalid="true" aria-describedby="width-error">
  <p class="fp-field-error" id="width-error">80 cm doesn't fit on the plate. Use 25 cm or less.</p>
</div>`,
  },
  {
    name: "Underline",
    frame: { "data-place": "narrow" },
    react: (
      <Input
        label="Email"
        name="email"
        type="email"
        variant="underline"
        placeholder="you@example.com"
      />
    ),
    html: `<div class="fp-field">
  <label class="fp-field-label" for="email">Email</label>
  <input class="fp-input" id="email" name="email" type="email" data-variant="underline" placeholder="you@example.com">
</div>`,
  },
  {
    name: "Fixed and not available",
    about:
      "Text in a `readonly` input can still be selected and copied. A `disabled` one is skipped by the keyboard.",
    react: (
      <FieldGroup>
        <Input label="Project key" id="key" readOnly defaultValue="bag-comb" />
        <Input label="Version" id="version" disabled defaultValue="Set when published" />
      </FieldGroup>
    ),
    html: `<div class="fp-field-group">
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
