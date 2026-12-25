import { examples } from "../../contract.ts";
import { describedBy, Field, FieldGroup } from "../field/field.tsx";
import { Slider } from "./slider.tsx";

const narrow = { maxWidth: "24rem" };

export default examples([
  {
    name: "By eye",
    about: "When the reader sees the result while dragging, the number says nothing more.",
    react: (
      <Field id="grain" label="Grain" style={narrow}>
        <Slider id="grain" name="grain" min={0} max={100} defaultValue={35} />
      </Field>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="grain">Grain</label>
  <span class="fp-slider"><input type="range" id="grain" name="grain" min="0" max="100" value="35"></span>
</div>`,
  },
  {
    name: "With its value",
    about:
      "The value stands after the track. Set how wide it can get, the same for all of them, and the tracks keep one length.",
    react: (
      <FieldGroup style={narrow}>
        <Field
          id="infill"
          label="Infill"
          hint="Above 40% the part gets heavier, but hardly stronger."
        >
          <Slider
            id="infill"
            name="infill"
            min={0}
            max={100}
            step={5}
            defaultValue={15}
            unit="%"
            outputWidth="7ch"
            aria-describedby={describedBy("infill", "hint")}
          />
        </Field>
        <Field id="height" label="Layer height">
          <Slider
            id="height"
            name="height"
            min={0.1}
            max={0.3}
            step={0.05}
            defaultValue={0.2}
            unit=" mm"
            outputWidth="7ch"
          />
        </Field>
      </FieldGroup>
    ),
    html: `<div class="fp-field-group" style="max-width:24rem">
  <div class="fp-field">
    <label class="fp-field-label" for="infill">Infill</label>
    <span class="fp-slider" style="--fp-slider-output:7ch">
      <input type="range" id="infill" name="infill" min="0" max="100" step="5" value="15" aria-valuetext="15%" aria-describedby="infill-hint">
      <output for="infill" aria-live="off" data-fp-slider="%" data-fp-script>15%</output>
    </span>
    <p class="fp-field-hint" id="infill-hint">Above 40% the part gets heavier, but hardly stronger.</p>
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="height">Layer height</label>
    <span class="fp-slider" style="--fp-slider-output:7ch">
      <input type="range" id="height" name="height" min="0.1" max="0.3" step="0.05" value="0.2" aria-valuetext="0.20 mm">
      <output for="height" aria-live="off" data-fp-slider=" mm" data-fp-script>0.20 mm</output>
    </span>
  </div>
</div>`,
  },
  {
    name: "Not available",
    react: (
      <Field id="speed" label="Speed" style={narrow}>
        <Slider id="speed" name="speed" defaultValue={60} output="60%" disabled />
      </Field>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="speed">Speed</label>
  <span class="fp-slider">
    <input type="range" id="speed" name="speed" value="60" disabled>
    <output for="speed" aria-live="off">60%</output>
  </span>
</div>`,
  },
]);
