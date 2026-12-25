import { examples } from "../../contract.ts";
import { Button } from "./button.tsx";

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--fp-space-3)",
} as const;
const rowHtml = 'style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--fp-space-3)"';

export default examples([
  {
    name: "In a form",
    about: "One primary action, first. The rest are frames.",
    react: (
      <div style={row}>
        <Button variant="primary" type="submit">
          Save
        </Button>
        <Button>Cancel</Button>
        <Button>Restore defaults</Button>
      </div>
    ),
    html: `<div ${rowHtml}>
  <button type="submit" class="fp-button" data-variant="primary">Save</button>
  <button type="button" class="fp-button">Cancel</button>
  <button type="button" class="fp-button">Restore defaults</button>
</div>`,
  },
  {
    name: "Underline",
    about: "Inside a row or a notice, and on reading pages with few controls.",
    react: (
      <div style={{ ...row, gap: "var(--fp-space-5)" }}>
        <Button variant="underline">Build again</Button>
        <Button variant="underline" icon="reset">
          Reset view
        </Button>
      </div>
    ),
    html: `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--fp-space-5)">
  <button type="button" class="fp-button" data-variant="underline">Build again</button>
  <button type="button" class="fp-button" data-variant="underline"><span class="fp-icon" data-icon="reset"></span>Reset view</button>
</div>`,
  },
  {
    name: "With an icon",
    react: (
      <div style={row}>
        <Button icon="copy">Copy SVG</Button>
        <Button icon="external" href="https://example.com">
          Open the source
        </Button>
      </div>
    ),
    html: `<div ${rowHtml}>
  <button type="button" class="fp-button"><span class="fp-icon" data-icon="copy"></span>Copy SVG</button>
  <a href="https://example.com" class="fp-button"><span class="fp-icon" data-icon="external"></span>Open the source</a>
</div>`,
  },
  {
    name: "Icon alone",
    about: "The label is still there for a screen reader. `title` shows it on hover.",
    react: (
      <div style={{ ...row, gap: "var(--fp-space-1)" }}>
        <Button variant="icon" icon="copy" title="Copy">
          Copy
        </Button>
        <Button variant="icon" icon="download" title="Download">
          Download
        </Button>
        <Button variant="icon" icon="close" title="Close">
          Close
        </Button>
      </div>
    ),
    html: `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--fp-space-1)">
  <button type="button" class="fp-button" data-variant="icon" title="Copy"><span class="fp-icon" data-icon="copy"></span><span class="fp-visually-hidden">Copy</span></button>
  <button type="button" class="fp-button" data-variant="icon" title="Download"><span class="fp-icon" data-icon="download"></span><span class="fp-visually-hidden">Download</span></button>
  <button type="button" class="fp-button" data-variant="icon" title="Close"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button>
</div>`,
  },
  {
    name: "On and off",
    about: "The words stay the same, and `aria-pressed` says whether it is on.",
    react: (
      <div style={row}>
        <Button icon="cube" aria-pressed="true">
          3D
        </Button>
        <Button aria-pressed="false">Print bed</Button>
      </div>
    ),
    html: `<div ${rowHtml}>
  <button type="button" class="fp-button" aria-pressed="true"><span class="fp-icon" data-icon="cube"></span>3D</button>
  <button type="button" class="fp-button" aria-pressed="false">Print bed</button>
</div>`,
  },
  {
    name: "Not available",
    about:
      "`aria-disabled` keeps it in reach of the keyboard, so the reason can be read out with it.",
    react: (
      <div style={row}>
        <Button aria-disabled="true" aria-describedby="why-not">
          Publish
        </Button>
        <span id="why-not" style={{ color: "var(--fp-text-soft)", fontSize: "var(--fp-size-ui)" }}>
          Set a version first.
        </span>
      </div>
    ),
    html: `<div ${rowHtml}>
  <button type="button" class="fp-button" aria-disabled="true" aria-describedby="why-not">Publish</button>
  <span id="why-not" style="color:var(--fp-text-soft);font-size:var(--fp-size-ui)">Set a version first.</span>
</div>`,
  },
]);
