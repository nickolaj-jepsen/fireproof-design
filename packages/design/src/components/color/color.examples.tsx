import { examples } from "../../contract.ts";
import { HEX } from "../../hex.ts";
import { FieldGroup } from "../field/field.tsx";
import { ColorInput } from "./color.tsx";

const PATTERN = `pattern="${HEX}"`;

export default examples([
  {
    name: "Typed or picked",
    about:
      "The square opens the color picker of the browser. The field takes 3 or 6 digits, with or without the #.",
    frame: { "data-place": "narrow" },
    react: <ColorInput label="Paper" name="paper" defaultValue="#FFFCF0" />,
    html: `<div class="fp-field">
  <label class="fp-field-label" for="paper">Paper</label>
  <span class="fp-color" data-fp-color>
    <input type="color" class="fp-color-swatch" aria-label="Pick Paper" value="#FFFCF0" data-fp-script>
    <input type="text" class="fp-input" id="paper" name="paper" value="#FFFCF0" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters">
  </span>
</div>`,
  },
  {
    name: "The colors of a theme",
    react: (
      <FieldGroup layout="row">
        <ColorInput label="Background" name="background" defaultValue="#1C1B1A" />
        <ColorInput label="Foreground" name="foreground" defaultValue="#DAD8CE" />
        <ColorInput label="Accent" name="accent" defaultValue="#CF6A4C" />
      </FieldGroup>
    ),
    html: `<div class="fp-field-group" data-layout="row">
  <div class="fp-field">
    <label class="fp-field-label" for="background">Background</label>
    <span class="fp-color" data-fp-color>
      <input type="color" class="fp-color-swatch" aria-label="Pick Background" value="#1C1B1A" data-fp-script>
      <input type="text" class="fp-input" id="background" name="background" value="#1C1B1A" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters">
    </span>
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="foreground">Foreground</label>
    <span class="fp-color" data-fp-color>
      <input type="color" class="fp-color-swatch" aria-label="Pick Foreground" value="#DAD8CE" data-fp-script>
      <input type="text" class="fp-input" id="foreground" name="foreground" value="#DAD8CE" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters">
    </span>
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="accent">Accent</label>
    <span class="fp-color" data-fp-color>
      <input type="color" class="fp-color-swatch" aria-label="Pick Accent" value="#CF6A4C" data-fp-script>
      <input type="text" class="fp-input" id="accent" name="accent" value="#CF6A4C" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters">
    </span>
  </div>
</div>`,
  },
  {
    name: "With an error",
    frame: { "data-place": "narrow" },
    react: (
      <ColorInput
        label="Links"
        name="links"
        defaultValue="#343331"
        error="Too close to the background. Pick a lighter one."
      />
    ),
    html: `<div class="fp-field">
  <label class="fp-field-label" for="links">Links</label>
  <span class="fp-color" data-fp-color>
    <input type="color" class="fp-color-swatch" aria-label="Pick Links" value="#343331" data-fp-script>
    <input type="text" class="fp-input" id="links" name="links" value="#343331" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters" aria-describedby="links-error" aria-invalid="true">
  </span>
  <p class="fp-field-error" id="links-error">Too close to the background. Pick a lighter one.</p>
</div>`,
  },
  {
    name: "Empty, on a reading page",
    about: "Without a color the square is empty.",
    frame: { "data-place": "narrow" },
    react: <ColorInput label="Marker (optional)" name="marker" variant="underline" />,
    html: `<div class="fp-field">
  <label class="fp-field-label" for="marker">Marker (optional)</label>
  <span class="fp-color" data-fp-color>
    <input type="color" class="fp-color-swatch" aria-label="Pick Marker (optional)" data-fp-script>
    <input type="text" class="fp-input" id="marker" name="marker" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters" data-variant="underline">
  </span>
</div>`,
  },
  {
    name: "Not available",
    frame: { "data-place": "narrow" },
    react: <ColorInput label="Cursor" name="cursor" defaultValue="#CF6A4C" disabled />,
    html: `<div class="fp-field">
  <label class="fp-field-label" for="cursor">Cursor</label>
  <span class="fp-color" data-fp-color>
    <input type="color" class="fp-color-swatch" aria-label="Pick Cursor" value="#CF6A4C" disabled data-fp-script>
    <input type="text" class="fp-input" id="cursor" name="cursor" value="#CF6A4C" placeholder="#RRGGBB" ${PATTERN} spellcheck="false" autocomplete="off" autocapitalize="characters" disabled>
  </span>
</div>`,
  },
]);
