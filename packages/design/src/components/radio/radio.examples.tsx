import { examples } from "../../contract.ts";
import { FieldSet } from "../field/field.tsx";
import { Radio } from "./radio.tsx";

export default examples([
  {
    name: "One of a few",
    about: "A field set holds the question, and one answer is chosen from the start.",
    react: (
      <FieldSet label="Material">
        <Radio name="material" value="petg" defaultChecked>
          PETG
        </Radio>
        <Radio name="material" value="pla">
          PLA
        </Radio>
        <Radio name="material" value="asa">
          ASA
        </Radio>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Material</legend>
  <label class="fp-radio"><input type="radio" name="material" value="petg" checked>PETG</label>
  <label class="fp-radio"><input type="radio" name="material" value="pla">PLA</label>
  <label class="fp-radio"><input type="radio" name="material" value="asa">ASA</label>
</fieldset>`,
  },
  {
    name: "With hints",
    about: "For choices that need explaining. Give each one a hint, or none.",
    react: (
      <FieldSet label="When a task fails">
        <Radio name="fails" value="stop" hint="Nothing else runs until someone has looked at it.">
          Stop the agent
        </Radio>
        <Radio
          name="fails"
          value="next"
          defaultChecked
          hint="The failed task stays in the list, marked as failed."
        >
          Go on to the next task
        </Radio>
        <Radio name="fails" value="again" hint="After 5 minutes, and only once.">
          Try again
        </Radio>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">When a task fails</legend>
  <label class="fp-radio">
    <input type="radio" name="fails" value="stop">
    Stop the agent
    <span class="fp-radio-hint">Nothing else runs until someone has looked at it.</span>
  </label>
  <label class="fp-radio">
    <input type="radio" name="fails" value="next" checked>
    Go on to the next task
    <span class="fp-radio-hint">The failed task stays in the list, marked as failed.</span>
  </label>
  <label class="fp-radio">
    <input type="radio" name="fails" value="again">
    Try again
    <span class="fp-radio-hint">After 5 minutes, and only once.</span>
  </label>
</fieldset>`,
  },
  {
    name: "Not available",
    about: "`disabled` on the field set turns off all of them, on a radio only that one.",
    react: (
      <div style={{ display: "grid", gap: "var(--fp-space-5)" }}>
        <FieldSet label="Nozzle">
          <Radio name="nozzle" value="0.4" defaultChecked>
            0.4 mm
          </Radio>
          <Radio name="nozzle" value="0.6" disabled hint="Not mounted on this printer.">
            0.6 mm
          </Radio>
        </FieldSet>
        <FieldSet label="Paper" disabled>
          <Radio name="paper" value="matte" defaultChecked>
            Matte
          </Radio>
          <Radio name="paper" value="glossy">
            Glossy
          </Radio>
        </FieldSet>
      </div>
    ),
    html: `<div style="display:grid;gap:var(--fp-space-5)">
  <fieldset class="fp-field">
    <legend class="fp-field-label">Nozzle</legend>
    <label class="fp-radio"><input type="radio" name="nozzle" value="0.4" checked>0.4 mm</label>
    <label class="fp-radio">
      <input type="radio" name="nozzle" value="0.6" disabled>
      0.6 mm
      <span class="fp-radio-hint">Not mounted on this printer.</span>
    </label>
  </fieldset>
  <fieldset class="fp-field" disabled>
    <legend class="fp-field-label">Paper</legend>
    <label class="fp-radio"><input type="radio" name="paper" value="matte" checked>Matte</label>
    <label class="fp-radio"><input type="radio" name="paper" value="glossy">Glossy</label>
  </fieldset>
</div>`,
  },
]);
