import { examples } from "../../contract.ts";
import { Field, FieldGroup, FieldSet } from "../field/field.tsx";
import { Input } from "../input/input.tsx";
import { Switch } from "./switch.tsx";

export default examples([
  {
    name: "On and off",
    about: "The place of the square and the fill both tell which it is.",
    react: (
      <FieldSet label="In the editor">
        <Switch name="grid" defaultChecked>
          Show the grid
        </Switch>
        <Switch name="snap">Snap to the grid</Switch>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">In the editor</legend>
  <label class="fp-switch"><input type="checkbox" role="switch" switch name="grid" checked>Show the grid</label>
  <label class="fp-switch"><input type="checkbox" role="switch" switch name="snap">Snap to the grid</label>
</fieldset>`,
  },
  {
    name: "In a page of settings",
    about: "Every switch is on the end edge, and the rows are as tall as the fields beside them.",
    react: (
      <FieldGroup>
        <Switch
          layout="row"
          name="backup"
          defaultChecked
          hint="Every night at 2. The last 7 are kept."
        >
          Nightly backup
        </Switch>
        <Switch layout="row" name="notify">
          Send a message when a task has a question
        </Switch>
        <Field id="keep" label="Keep recordings" layout="row">
          <Input id="keep" name="keep" defaultValue="30 days" />
        </Field>
      </FieldGroup>
    ),
    html: `<div class="fp-field-group">
  <label class="fp-switch" data-layout="row">
    <input type="checkbox" role="switch" switch name="backup" checked>
    Nightly backup
    <span class="fp-switch-hint">Every night at 2. The last 7 are kept.</span>
  </label>
  <label class="fp-switch" data-layout="row">
    <input type="checkbox" role="switch" switch name="notify">
    Send a message when a task has a question
  </label>
  <div class="fp-field" data-layout="row">
    <label class="fp-field-label" for="keep">Keep recordings</label>
    <input class="fp-input" id="keep" name="keep" type="text" value="30 days">
  </div>
</div>`,
  },
  {
    name: "Not available",
    react: (
      <FieldSet label="Sharing">
        <Switch name="public" defaultChecked disabled>
          Show in the gallery
        </Switch>
        <Switch name="comments" disabled hint="Only for pictures that are not in the gallery.">
          Ask for a password
        </Switch>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Sharing</legend>
  <label class="fp-switch"><input type="checkbox" role="switch" switch name="public" checked disabled>Show in the gallery</label>
  <label class="fp-switch">
    <input type="checkbox" role="switch" switch name="comments" disabled>
    Ask for a password
    <span class="fp-switch-hint">Only for pictures that are not in the gallery.</span>
  </label>
</fieldset>`,
  },
]);
