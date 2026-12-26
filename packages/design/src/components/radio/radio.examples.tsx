import { examples } from "../../contract.ts";
import { Table } from "../table/table.tsx";
import { Radio, RadioGroup } from "./radio.tsx";

export default examples([
  {
    name: "One of a few",
    about: "A field set holds the question, and one answer is chosen from the start.",
    react: (
      <RadioGroup
        label="Material"
        name="material"
        defaultValue="petg"
        options={[
          { value: "petg", label: "PETG" },
          { value: "pla", label: "PLA" },
          { value: "asa", label: "ASA" },
        ]}
      />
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
      <RadioGroup
        label="When a task fails"
        name="fails"
        defaultValue="next"
        options={[
          {
            value: "stop",
            label: "Stop the agent",
            hint: "Nothing else runs until someone has looked at it.",
          },
          {
            value: "next",
            label: "Go on to the next task",
            hint: "The failed task stays in the list, marked as failed.",
          },
          { value: "again", label: "Try again", hint: "After 5 minutes, and only once." },
        ]}
      />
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
    about: "`disabled` on the group turns off all of them, on an option only that one.",
    react: (
      <div style={{ display: "grid", gap: "var(--fp-space-5)" }}>
        <RadioGroup
          label="Nozzle"
          name="nozzle"
          defaultValue="0.4"
          options={[
            { value: "0.4", label: "0.4 mm" },
            { value: "0.6", label: "0.6 mm", hint: "Not mounted on this printer.", disabled: true },
          ]}
        />
        <RadioGroup
          label="Paper"
          name="paper"
          defaultValue="matte"
          disabled
          options={[
            { value: "matte", label: "Matte" },
            { value: "glossy", label: "Glossy" },
          ]}
        />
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
  {
    name: "One in each row",
    about: "The row says what each radio is for, so it needs a name but no words.",
    react: (
      <Table aria-label="Filament">
        <thead>
          <tr>
            <th scope="col">Use</th>
            <th scope="col">Color</th>
            <th scope="col" data-align="end">
              Left
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <Radio name="spool" value="black" defaultChecked aria-label="Use galaxy black" />
            </td>
            <td>Galaxy black</td>
            <td data-align="end">640 g</td>
          </tr>
          <tr>
            <td>
              <Radio name="spool" value="orange" aria-label="Use signal orange" />
            </td>
            <td>Signal orange</td>
            <td data-align="end">85 g</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" role="group" aria-label="Filament" tabindex="0">
  <table>
    <thead>
      <tr><th scope="col">Use</th><th scope="col">Color</th><th scope="col" data-align="end">Left</th></tr>
    </thead>
    <tbody>
      <tr>
        <td><label class="fp-radio"><input type="radio" name="spool" value="black" checked aria-label="Use galaxy black"></label></td>
        <td>Galaxy black</td>
        <td data-align="end">640 g</td>
      </tr>
      <tr>
        <td><label class="fp-radio"><input type="radio" name="spool" value="orange" aria-label="Use signal orange"></label></td>
        <td>Signal orange</td>
        <td data-align="end">85 g</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
]);
