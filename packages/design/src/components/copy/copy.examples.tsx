import { examples } from "../../contract.ts";
import { CopyButton } from "./copy.tsx";

export default examples([
  {
    name: "A value of its own",
    react: (
      <div style={{ display: "flex", alignItems: "baseline", gap: "var(--fp-space-4)" }}>
        <span>Ember, a dark theme</span>
        <CopyButton
          value="https://example.com/themes/ember"
          failed="Could not copy the link. Copy it from the address bar."
        >
          Copy link
        </CopyButton>
      </div>
    ),
    html: `<div style="display:flex;align-items:baseline;gap:var(--fp-space-4)">
  <span>Ember, a dark theme</span>
  <button type="button" class="fp-copy" data-fp-copy="https://example.com/themes/ember" data-fp-copy-failed="Could not copy the link. Copy it from the address bar." data-fp-script>
    <span class="fp-copy-label">Copy link</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
  {
    name: "The text beside it",
    about: "With an empty `data-fp-copy` it copies the nearest `data-fp-copy-source`.",
    react: (
      <div style={{ display: "flex", alignItems: "baseline", gap: "var(--fp-space-4)" }}>
        <code data-fp-copy-source="">oklch(63% 0.13 37)</code>
        <CopyButton value="" />
      </div>
    ),
    html: `<div style="display:flex;align-items:baseline;gap:var(--fp-space-4)">
  <code data-fp-copy-source>oklch(63% 0.13 37)</code>
  <button type="button" class="fp-copy" data-fp-copy="" data-fp-script>
    <span class="fp-copy-label">Copy</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
  {
    name: "Icon alone",
    about: "In a row of many. The hidden label names the thing.",
    react: (
      <div style={{ display: "flex", alignItems: "center", gap: "var(--fp-space-2)" }}>
        <code>#CF6A4C</code>
        <CopyButton variant="icon" value="#CF6A4C">
          Copy #CF6A4C
        </CopyButton>
      </div>
    ),
    html: `<div style="display:flex;align-items:center;gap:var(--fp-space-2)">
  <code>#CF6A4C</code>
  <button type="button" class="fp-copy" data-variant="icon" data-fp-copy="#CF6A4C" data-fp-script>
    <span class="fp-copy-label">Copy #CF6A4C</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
  {
    name: "Just copied",
    about: "The script sets `data-fp-copied` for 2 seconds. Don't write it yourself.",
    react: (
      <div style={{ display: "flex", alignItems: "center", gap: "var(--fp-space-4)" }}>
        <CopyButton value="#CF6A4C" data-fp-copied="" />
        <CopyButton variant="icon" value="#CF6A4C" data-fp-copied="">
          Copy #CF6A4C
        </CopyButton>
      </div>
    ),
    html: `<div style="display:flex;align-items:center;gap:var(--fp-space-4)">
  <button type="button" class="fp-copy" data-fp-copy="#CF6A4C" data-fp-copied data-fp-script>
    <span class="fp-copy-label">Copy</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
  <button type="button" class="fp-copy" data-variant="icon" data-fp-copy="#CF6A4C" data-fp-copied data-fp-script>
    <span class="fp-copy-label">Copy #CF6A4C</span>
    <span class="fp-copy-done" aria-hidden="true">Copied</span>
  </button>
</div>`,
  },
]);
