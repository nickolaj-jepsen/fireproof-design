import { examples } from "../../contract.ts";
import type { IconName } from "../../icons.ts";
import { Icon } from "./icon.tsx";

const names: IconName[] = [
  "close",
  "copy",
  "download",
  "edit",
  "expand",
  "external",
  "filter",
  "link",
  "more",
  "pause",
  "play",
  "plus",
  "reset",
  "search",
  "zoom",
  "settings",
  "trash",
  "arrow-left",
  "arrow-right",
  "chevron-down",
  "chevron-right",
  "cube",
  "file",
  "folder",
  "github",
  "terminal",
  "mark-done",
  "mark-failed",
  "mark-running",
  "mark-waiting",
  "mark-warning",
  "mark-queued",
  "mark-on",
  "mark-off",
];

export default examples([
  {
    name: "Beside a word",
    about: "It takes the color of the text and sits on its middle line.",
    react: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: "var(--fp-space-2)" }}>
        <Icon name="download" />
        Download
      </span>
    ),
    html: `<span style="display:inline-flex;align-items:center;gap:var(--fp-space-2)">
  <span class="fp-icon" data-icon="download"></span>
  Download
</span>`,
  },
  {
    name: "The whole set",
    react: (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--fp-space-4)" }}>
        {names.map((name) => (
          <Icon key={name} name={name} title={name} />
        ))}
      </div>
    ),
    html: `<div style="display:flex;flex-wrap:wrap;gap:var(--fp-space-4)">
${names.map((name) => `  <span class="fp-icon" data-icon="${name}" title="${name}"></span>`).join("\n")}
</div>`,
  },
]);
