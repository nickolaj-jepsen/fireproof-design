import { examples } from "../../contract.ts";
import { FieldActions } from "../field/field.tsx";
import { Row } from "../row/row.tsx";
import { Button } from "./button.tsx";

export default examples([
  {
    name: "In a form",
    about: "One primary action, first. The rest are frames.",
    react: (
      <FieldActions>
        <Button variant="primary" type="submit">
          Save
        </Button>
        <Button>Cancel</Button>
        <Button>Restore defaults</Button>
      </FieldActions>
    ),
    html: `<div class="fp-field-actions">
  <button type="submit" class="fp-button" data-variant="primary">Save</button>
  <button type="button" class="fp-button">Cancel</button>
  <button type="button" class="fp-button">Restore defaults</button>
</div>`,
  },
  {
    name: "Underline",
    about: "Inside a row or a notice, and on reading pages with few controls.",
    react: (
      <Row gap="wide">
        <Button variant="underline">Build again</Button>
        <Button variant="underline" icon="reset">
          Reset view
        </Button>
      </Row>
    ),
    html: `<div class="fp-row" data-gap="wide">
  <button type="button" class="fp-button" data-variant="underline">Build again</button>
  <button type="button" class="fp-button" data-variant="underline"><span class="fp-icon" data-icon="reset"></span>Reset view</button>
</div>`,
  },
  {
    name: "With an icon",
    react: (
      <Row>
        <Button icon="copy">Copy SVG</Button>
        <Button icon="external" href="https://example.com">
          Open the source
        </Button>
      </Row>
    ),
    html: `<div class="fp-row">
  <button type="button" class="fp-button"><span class="fp-icon" data-icon="copy"></span>Copy SVG</button>
  <a href="https://example.com" class="fp-button"><span class="fp-icon" data-icon="external"></span>Open the source</a>
</div>`,
  },
  {
    name: "Icon alone",
    about: "The label is still there for a screen reader. `title` shows it on hover.",
    react: (
      <Row gap="tight">
        <Button variant="icon" icon="copy" title="Copy">
          Copy
        </Button>
        <Button variant="icon" icon="download" title="Download">
          Download
        </Button>
        <Button variant="icon" icon="close" title="Close">
          Close
        </Button>
      </Row>
    ),
    html: `<div class="fp-row" data-gap="tight">
  <button type="button" class="fp-button" data-variant="icon" title="Copy"><span class="fp-icon" data-icon="copy"></span><span class="fp-visually-hidden">Copy</span></button>
  <button type="button" class="fp-button" data-variant="icon" title="Download"><span class="fp-icon" data-icon="download"></span><span class="fp-visually-hidden">Download</span></button>
  <button type="button" class="fp-button" data-variant="icon" title="Close"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button>
</div>`,
  },
  {
    name: "On and off",
    about: "The words stay the same, and `aria-pressed` says whether it is on.",
    react: (
      <Row>
        <Button icon="cube" aria-pressed="true">
          3D
        </Button>
        <Button aria-pressed="false">Print bed</Button>
      </Row>
    ),
    html: `<div class="fp-row">
  <button type="button" class="fp-button" aria-pressed="true"><span class="fp-icon" data-icon="cube"></span>3D</button>
  <button type="button" class="fp-button" aria-pressed="false">Print bed</button>
</div>`,
  },
  {
    name: "Not available",
    about:
      "`aria-disabled` keeps it in reach of the keyboard, so the reason can be read out with it.",
    react: (
      <Row>
        <Button aria-disabled="true" aria-describedby="why-not">
          Publish
        </Button>
        <span id="why-not">Set a version first.</span>
      </Row>
    ),
    html: `<div class="fp-row">
  <button type="button" class="fp-button" aria-disabled="true" aria-describedby="why-not">Publish</button>
  <span id="why-not">Set a version first.</span>
</div>`,
  },
  {
    name: "In progress",
    about: "`aria-busy` marks an action that is running without moving the layout around it.",
    react: (
      <Row>
        <Button variant="primary" aria-busy="true">
          Saving
        </Button>
        <Button aria-busy="true">Building</Button>
      </Row>
    ),
    html: `<div class="fp-row">
  <button type="button" class="fp-button" data-variant="primary" aria-busy="true">Saving</button>
  <button type="button" class="fp-button" aria-busy="true">Building</button>
</div>`,
  },
]);
