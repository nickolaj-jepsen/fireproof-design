import { examples } from "../../contract.ts";
import { FieldGroup } from "../field/field.tsx";
import { Input } from "../input/input.tsx";
import { Select } from "./select.tsx";

const narrow = { maxWidth: "24rem" };

export default examples([
  {
    name: "One of many",
    about: "In the same frame as an input, so a form keeps one edge.",
    react: (
      <FieldGroup style={narrow}>
        <Select
          label="Printer"
          name="printer"
          defaultValue="mk4s"
          options={[
            { value: "a1", label: "Bambu Lab A1" },
            { value: "p1s", label: "Bambu Lab P1S" },
            { value: "mini", label: "Prusa MINI+" },
            { value: "mk4s", label: "Prusa MK4S" },
            { value: "xl", label: "Prusa XL" },
            { value: "voron", label: "Voron 2.4" },
          ]}
        />
        <Input label="Color" name="color" defaultValue="Galaxy black" />
      </FieldGroup>
    ),
    html: `<div class="fp-field-group" style="max-width:24rem">
  <div class="fp-field">
    <label class="fp-field-label" for="printer">Printer</label>
    <span class="fp-select">
      <select id="printer" name="printer">
        <option value="a1">Bambu Lab A1</option>
        <option value="p1s">Bambu Lab P1S</option>
        <option value="mini">Prusa MINI+</option>
        <option value="mk4s" selected>Prusa MK4S</option>
        <option value="xl">Prusa XL</option>
        <option value="voron">Voron 2.4</option>
      </select>
    </span>
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="color">Color</label>
    <input class="fp-input" id="color" name="color" type="text" value="Galaxy black">
  </div>
</div>`,
  },
  {
    name: "In groups",
    about: "Groups help when the list is long and the reader knows which part to look in.",
    react: (
      <Select label="Model" name="model" defaultValue="sonnet" style={narrow}>
        <optgroup label="Runs in the cloud">
          <option value="opus">Opus</option>
          <option value="sonnet">Sonnet</option>
          <option value="haiku">Haiku</option>
        </optgroup>
        <optgroup label="Runs on this computer">
          <option value="qwen">Qwen</option>
          <option value="gemma" disabled>
            Gemma (not installed)
          </option>
        </optgroup>
      </Select>
    ),
    html: `<div class="fp-field" style="max-width:24rem">
  <label class="fp-field-label" for="model">Model</label>
  <span class="fp-select">
    <select id="model" name="model">
      <optgroup label="Runs in the cloud">
        <option value="opus">Opus</option>
        <option value="sonnet" selected>Sonnet</option>
        <option value="haiku">Haiku</option>
      </optgroup>
      <optgroup label="Runs on this computer">
        <option value="qwen">Qwen</option>
        <option value="gemma" disabled>Gemma (not installed)</option>
      </optgroup>
    </select>
  </span>
</div>`,
  },
  {
    name: "Underline",
    react: (
      <Select
        label="Sort by"
        name="sort"
        variant="underline"
        options={[
          { value: "new", label: "Newest first" },
          { value: "old", label: "Oldest first" },
          { value: "name", label: "Name" },
        ]}
        style={{ maxWidth: "16rem" }}
      />
    ),
    html: `<div class="fp-field" style="max-width:16rem">
  <label class="fp-field-label" for="sort">Sort by</label>
  <span class="fp-select" data-variant="underline">
    <select id="sort" name="sort">
      <option value="new">Newest first</option>
      <option value="old">Oldest first</option>
      <option value="name">Name</option>
    </select>
  </span>
</div>`,
  },
  {
    name: "Not answered, and not available",
    about: "The first option is empty when no answer is a safe guess.",
    react: (
      <FieldGroup style={narrow}>
        <Select
          label="License"
          error="Choose a license. Without one, nobody may print it."
          name="license"
          required
          options={[
            { value: "", label: "Choose a license" },
            { value: "cc-by", label: "CC BY 4.0" },
            { value: "cc0", label: "CC0" },
          ]}
        />
        <Select label="Edition" name="edition" disabled options={["Set when published"]} />
      </FieldGroup>
    ),
    html: `<div class="fp-field-group" style="max-width:24rem">
  <div class="fp-field">
    <label class="fp-field-label" for="license">License</label>
    <span class="fp-select">
      <select id="license" name="license" required aria-invalid="true" aria-describedby="license-error">
        <option value="">Choose a license</option>
        <option value="cc-by">CC BY 4.0</option>
        <option value="cc0">CC0</option>
      </select>
    </span>
    <p class="fp-field-error" id="license-error">Choose a license. Without one, nobody may print it.</p>
  </div>
  <div class="fp-field">
    <label class="fp-field-label" for="edition">Edition</label>
    <span class="fp-select">
      <select id="edition" name="edition" disabled>
        <option>Set when published</option>
      </select>
    </span>
  </div>
</div>`,
  },
]);
