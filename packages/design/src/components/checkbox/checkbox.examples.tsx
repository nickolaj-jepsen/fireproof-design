import { examples } from "../../contract.ts";
import { FieldSet } from "../field/field.tsx";
import { Checkbox } from "./checkbox.tsx";

export default examples([
  {
    name: "One question",
    about: "The text is part of the target, so there is more to press than the box.",
    react: (
      <Checkbox name="credit" defaultChecked>
        Show who took the picture
      </Checkbox>
    ),
    html: `<label class="fp-checkbox">
  <input type="checkbox" name="credit" checked>
  Show who took the picture
</label>`,
  },
  {
    name: "Any of a few",
    about: "A field set holds the question.",
    react: (
      <FieldSet label="Files to export">
        <Checkbox name="files" value="stl" defaultChecked>
          STL
        </Checkbox>
        <Checkbox name="files" value="3mf" defaultChecked>
          3MF
        </Checkbox>
        <Checkbox name="files" value="step">
          STEP
        </Checkbox>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Files to export</legend>
  <label class="fp-checkbox"><input type="checkbox" name="files" value="stl" checked>STL</label>
  <label class="fp-checkbox"><input type="checkbox" name="files" value="3mf" checked>3MF</label>
  <label class="fp-checkbox"><input type="checkbox" name="files" value="step">STEP</label>
</fieldset>`,
  },
  {
    name: "A list of filters with counts",
    about: "The whole row can be pressed. A filter that would leave nothing is disabled.",
    frame: { "data-place": "rail" },
    react: (
      <FieldSet label="Subject">
        <Checkbox name="subject" value="fjords" count={26} defaultChecked>
          Fjords
        </Checkbox>
        <Checkbox name="subject" value="forests" count={128}>
          Forests after rain
        </Checkbox>
        <Checkbox name="subject" value="lighthouses" count={0} disabled>
          Lighthouses
        </Checkbox>
        <Checkbox name="subject" value="harbors" count={9}>
          Harbors and small boats early in the morning
        </Checkbox>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Subject</legend>
  <label class="fp-checkbox"><input type="checkbox" name="subject" value="fjords" checked>Fjords <span class="fp-checkbox-count">26</span></label>
  <label class="fp-checkbox"><input type="checkbox" name="subject" value="forests">Forests after rain <span class="fp-checkbox-count">128</span></label>
  <label class="fp-checkbox"><input type="checkbox" name="subject" value="lighthouses" disabled>Lighthouses <span class="fp-checkbox-count">0</span></label>
  <label class="fp-checkbox"><input type="checkbox" name="subject" value="harbors">Harbors and small boats early in the morning <span class="fp-checkbox-count">9</span></label>
</fieldset>`,
  },
  {
    name: "With a hint",
    react: (
      <FieldSet label="Print options">
        <Checkbox name="supports" hint="Needed for the hooks. They break off by hand.">
          Add supports
        </Checkbox>
        <Checkbox
          name="brim"
          defaultChecked
          hint="A thin edge that keeps the part on the plate. Cut it off with a knife afterwards."
        >
          Add a brim
        </Checkbox>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Print options</legend>
  <label class="fp-checkbox">
    <input type="checkbox" name="supports">
    Add supports
    <span class="fp-checkbox-hint">Needed for the hooks. They break off by hand.</span>
  </label>
  <label class="fp-checkbox">
    <input type="checkbox" name="brim" checked>
    Add a brim
    <span class="fp-checkbox-hint">A thin edge that keeps the part on the plate. Cut it off with a knife afterwards.</span>
  </label>
</fieldset>`,
  },
  {
    name: "Not available",
    about: "Say why, in the hint.",
    react: (
      <FieldSet label="Publish to">
        <Checkbox name="publish" value="gallery" defaultChecked disabled>
          Gallery
        </Checkbox>
        <Checkbox
          name="publish"
          value="feed"
          disabled
          hint="Turn on the feed in the settings first."
        >
          Feed
        </Checkbox>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Publish to</legend>
  <label class="fp-checkbox"><input type="checkbox" name="publish" value="gallery" checked disabled>Gallery</label>
  <label class="fp-checkbox">
    <input type="checkbox" name="publish" value="feed" disabled>
    Feed
    <span class="fp-checkbox-hint">Turn on the feed in the settings first.</span>
  </label>
</fieldset>`,
  },
  {
    name: "With an error",
    react: (
      <Checkbox name="terms" required error="Check this to go on. The rules are short.">
        I follow the rules of the gallery
      </Checkbox>
    ),
    html: `<label class="fp-checkbox">
  <input type="checkbox" name="terms" required aria-invalid="true">
  I follow the rules of the gallery
  <span class="fp-checkbox-error">Check this to go on. The rules are short.</span>
</label>`,
  },
  {
    name: "An error about a few of them",
    about: "The field set holds the error and points to it. The box that is wrong is marked.",
    react: (
      <FieldSet
        id="before"
        label="Before you publish"
        error="Only your own pictures can be published. Check the first box, or save this one as a draft."
      >
        <Checkbox name="rights" aria-invalid="true">
          I took this picture myself
        </Checkbox>
        <Checkbox name="people" defaultChecked>
          Everyone in it agrees
        </Checkbox>
      </FieldSet>
    ),
    html: `<fieldset class="fp-field" id="before" aria-describedby="before-error">
  <legend class="fp-field-label">Before you publish</legend>
  <label class="fp-checkbox"><input type="checkbox" name="rights" aria-invalid="true">I took this picture myself</label>
  <label class="fp-checkbox"><input type="checkbox" name="people" checked>Everyone in it agrees</label>
  <p class="fp-field-error" id="before-error">Only your own pictures can be published. Check the first box, or save this one as a draft.</p>
</fieldset>`,
  },
]);
