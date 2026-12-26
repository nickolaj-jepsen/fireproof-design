import { examples } from "../../contract.ts";
import type { IconName } from "../../icons.ts";
import { Row } from "../row/row.tsx";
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
      <Row gap="tight">
        <Icon name="download" />
        Download
      </Row>
    ),
    html: `<div class="fp-row" data-gap="tight">
  <span class="fp-icon" data-icon="download"></span>
  Download
</div>`,
  },
  {
    name: "The whole set",
    react: (
      <Row>
        {names.map((name) => (
          <Icon key={name} name={name} title={name} />
        ))}
      </Row>
    ),
    html: `<div class="fp-row">
${names.map((name) => `  <span class="fp-icon" data-icon="${name}" title="${name}"></span>`).join("\n")}
</div>`,
  },
]);
