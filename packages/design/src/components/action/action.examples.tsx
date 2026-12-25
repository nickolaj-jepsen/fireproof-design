import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Action, ActionRow } from "./action.tsx";

export default examples([
  {
    name: "On its own",
    react: (
      <Action icon="download" href="/fog-on-the-fjord.png" download>
        Download 4K
      </Action>
    ),
    html: `<a class="fp-action" href="/fog-on-the-fjord.png" download>
  <span class="fp-icon" data-icon="download"></span>
  <span class="fp-action-label">Download 4K</span>
</a>`,
  },
  {
    name: "With a hint and other ways",
    about: "The other ways are underlined buttons or links, on the same line of text.",
    react: (
      <ActionRow>
        <Action icon="download" href="/bag-comb.3mf" hint="248 kB" download>
          Download 3MF
        </Action>
        <Button variant="underline" href="/bag-comb.stl" download>
          Download STL
        </Button>
        <Button variant="underline" icon="external" href="https://example.com/bag-comb">
          Source
        </Button>
      </ActionRow>
    ),
    html: `<div class="fp-action-row">
  <a class="fp-action" href="/bag-comb.3mf" download>
    <span class="fp-icon" data-icon="download"></span>
    <span class="fp-action-label">Download 3MF</span>
    <span class="fp-action-hint">248 kB</span>
  </a>
  <a class="fp-button" data-variant="underline" href="/bag-comb.stl" download>Download STL</a>
  <a class="fp-button" data-variant="underline" href="https://example.com/bag-comb"><span class="fp-icon" data-icon="external"></span>Source</a>
</div>`,
  },
  {
    name: "On this page",
    about: "A button, for an action that doesn't leave the page.",
    react: <Action icon="play">Run the nightly backup now</Action>,
    html: `<button type="button" class="fp-action">
  <span class="fp-icon" data-icon="play"></span>
  <span class="fp-action-label">Run the nightly backup now</span>
</button>`,
  },
  {
    name: "Not available",
    about: "The hint says why.",
    react: (
      <Action icon="download" aria-disabled="true" hint="not built yet">
        Download 3MF
      </Action>
    ),
    html: `<button type="button" class="fp-action" aria-disabled="true">
  <span class="fp-icon" data-icon="download"></span>
  <span class="fp-action-label">Download 3MF</span>
  <span class="fp-action-hint">not built yet</span>
</button>`,
  },
]);
