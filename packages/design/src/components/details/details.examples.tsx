import { examples } from "../../contract.ts";
import { List, ListEnd, ListRow } from "../list/list.tsx";
import { Details } from "./details.tsx";

export default examples([
  {
    name: "On its own",
    react: (
      <Details summary="Other sizes" open>
        <List columns="minmax(0, 1fr) auto">
          <ListRow name="2560 × 1440" href="/fog-1440.png">
            <ListEnd>3.1 MB</ListEnd>
          </ListRow>
          <ListRow name="1920 × 1080" href="/fog-1080.png">
            <ListEnd>1.8 MB</ListEnd>
          </ListRow>
        </List>
      </Details>
    ),
    html: `<details class="fp-details" open>
  <summary class="fp-details-summary">Other sizes</summary>
  <div class="fp-details-body">
    <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
      <li class="fp-list-row">
        <a class="fp-list-name" href="/fog-1440.png">2560 × 1440</a>
        <span class="fp-list-end">3.1 MB</span>
      </li>
      <li class="fp-list-row">
        <a class="fp-list-name" href="/fog-1080.png">1920 × 1080</a>
        <span class="fp-list-end">1.8 MB</span>
      </li>
    </ul>
  </div>
</details>`,
  },
  {
    name: "Questions and answers",
    about: "A hairline between them. Each opens on its own, so people can compare 2 answers.",
    react: (
      <div>
        <Details summary="Does the bag comb fit a metal pegboard?">
          <p>Yes, if the holes are 5 mm wide and 25 mm apart.</p>
        </Details>
        <Details summary="Which plastic should I print it in?" open>
          <p>PETG. The hooks are too weak in PLA, and they bend when the room gets warm.</p>
          <p>A full comb takes about 40 g.</p>
        </Details>
        <Details summary="Can I make it longer than my printer is wide, for a whole wall of bags?">
          <p>Print 2 and slide them together. The ends are made for it.</p>
        </Details>
      </div>
    ),
    html: `<div>
  <details class="fp-details">
    <summary class="fp-details-summary">Does the bag comb fit a metal pegboard?</summary>
    <div class="fp-details-body">
      <p>Yes, if the holes are 5 mm wide and 25 mm apart.</p>
    </div>
  </details>
  <details class="fp-details" open>
    <summary class="fp-details-summary">Which plastic should I print it in?</summary>
    <div class="fp-details-body">
      <p>PETG. The hooks are too weak in PLA, and they bend when the room gets warm.</p>
      <p>A full comb takes about 40 g.</p>
    </div>
  </details>
  <details class="fp-details">
    <summary class="fp-details-summary">Can I make it longer than my printer is wide, for a whole wall of bags?</summary>
    <div class="fp-details-body">
      <p>Print 2 and slide them together. The ends are made for it.</p>
    </div>
  </details>
</div>`,
  },
  {
    name: "One at a time",
    about: "The same `name` on each. Opening one closes the other.",
    react: (
      <div>
        <Details name="install" summary="Install with Nix" open>
          <p>Add the flake to your inputs, then build your system again.</p>
        </Details>
        <Details name="install" summary="Install by hand">
          <p>Copy the folder to your plugins, then start the editor again.</p>
        </Details>
      </div>
    ),
    html: `<div>
  <details class="fp-details" name="install" open>
    <summary class="fp-details-summary">Install with Nix</summary>
    <div class="fp-details-body">
      <p>Add the flake to your inputs, then build your system again.</p>
    </div>
  </details>
  <details class="fp-details" name="install">
    <summary class="fp-details-summary">Install by hand</summary>
    <div class="fp-details-body">
      <p>Copy the folder to your plugins, then start the editor again.</p>
    </div>
  </details>
</div>`,
  },
]);
