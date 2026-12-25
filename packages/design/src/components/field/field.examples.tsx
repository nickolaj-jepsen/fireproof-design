import { examples } from "../../contract.ts";
import { Input } from "../input/input.tsx";
import { describedBy, Field, FieldGroup, FieldSet } from "./field.tsx";

export default examples([
  {
    name: "Label, hint and error",
    about: "The hint stays when there is an error, because it often says how to fix it.",
    react: (
      <FieldGroup style={{ maxWidth: "24rem" }}>
        <Field id="folder" label="Folder" hint="Where finished exports are saved.">
          <Input
            id="folder"
            defaultValue="~/exports"
            aria-describedby={describedBy("folder", "hint")}
          />
        </Field>
        <Field
          id="height"
          label="Layer height"
          error="0.6 is too thick for this nozzle. Use 0.3 or less."
          hint="In millimeters."
        >
          <Input
            id="height"
            inputMode="decimal"
            defaultValue="0.6"
            aria-invalid="true"
            aria-describedby={describedBy("height", "error", "hint")}
          />
        </Field>
      </FieldGroup>
    ),
    html: `<div class="fp-field-group" style="max-width:24rem">
  <div class="fp-field">
    <label class="fp-field-label" for="folder">Folder</label>
    <input class="fp-input" id="folder" type="text" value="~/exports" aria-describedby="folder-hint">
    <p class="fp-field-hint" id="folder-hint">Where finished exports are saved.</p>
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="height">Layer height</label>
    <input class="fp-input" id="height" type="text" inputmode="decimal" value="0.6" aria-invalid="true" aria-describedby="height-error height-hint">
    <p class="fp-field-error" id="height-error">0.6 is too thick for this nozzle. Use 0.3 or less.</p>
    <p class="fp-field-hint" id="height-hint">In millimeters.</p>
  </div>
</div>`,
  },
  {
    name: "Label beside the control",
    about: "For a page of settings. In a narrow place the label goes back above.",
    react: (
      <FieldGroup>
        <Field id="name" label="Name" layout="row">
          <Input id="name" defaultValue="Bag comb" />
        </Field>
        <Field id="path" label="Export path" layout="row" hint="Relative to the project.">
          <Input id="path" defaultValue="out/stl" aria-describedby={describedBy("path", "hint")} />
        </Field>
      </FieldGroup>
    ),
    html: `<div class="fp-field-group">
  <div class="fp-field" data-layout="row">
    <label class="fp-field-label" for="name">Name</label>
    <input class="fp-input" id="name" type="text" value="Bag comb">
  </div>
  <div class="fp-field" data-layout="row">
    <label class="fp-field-label" for="path">Export path</label>
    <input class="fp-input" id="path" type="text" value="out/stl" aria-describedby="path-hint">
    <p class="fp-field-hint" id="path-hint">Relative to the project.</p>
  </div>
</div>`,
  },
  {
    name: "Several controls, one question",
    about: "A fieldset, whose legend is read out before each control.",
    react: (
      <FieldSet label="Print size in millimeters">
        <div style={{ display: "flex", gap: "var(--fp-space-3)", maxWidth: "24rem" }}>
          <Input aria-label="Width" inputMode="decimal" defaultValue="180" />
          <Input aria-label="Depth" inputMode="decimal" defaultValue="42" />
        </div>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Print size in millimeters</legend>
  <div style="display:flex;gap:var(--fp-space-3);max-width:24rem">
    <input class="fp-input" type="text" aria-label="Width" inputmode="decimal" value="180">
    <input class="fp-input" type="text" aria-label="Depth" inputmode="decimal" value="42">
  </div>
</fieldset>`,
  },
]);
