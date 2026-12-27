import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Command } from "../command/command.tsx";
import { Fact, Facts } from "../facts/facts.tsx";
import { Grid, GridTile } from "../grid/grid.tsx";
import { Icon } from "../icon/icon.tsx";
import { List, ListEnd, ListRow } from "../list/list.tsx";
import { fog, roofs } from "../plate/pictures.examples.ts";
import { Popover } from "./popover.tsx";

export default examples([
  {
    name: "Something to read",
    about: "The button says what opens. The name of the panel also says what it belongs to.",
    react: (
      <>
        <Button popoverTarget="comb-settings">
          Print settings <Icon name="chevron-down" />
        </Button>
        <Popover id="comb-settings" aria-label="Print settings of the bag comb">
          <p>Lay it on its back. The slots then need no support.</p>
          <Facts>
            <Fact label="Plastic">PETG</Fact>
            <Fact label="Layer height" mono>
              0.2 mm
            </Fact>
          </Facts>
        </Popover>
      </>
    ),
    html: `<button type="button" class="fp-button" popovertarget="comb-settings">Print settings <span class="fp-icon" data-icon="chevron-down"></span></button>
<div class="fp-popover" id="comb-settings" popover="auto" role="group" aria-label="Print settings of the bag comb">
  <p>Lay it on its back. The slots then need no support.</p>
  <dl class="fp-facts">
    <div>
      <dt>Plastic</dt>
      <dd>PETG</dd>
    </div>
    <div>
      <dt>Layer height</dt>
      <dd data-mono>0.2 mm</dd>
    </div>
  </dl>
</div>`,
  },
  {
    name: "Something to copy",
    about: "`width` gives a command more room. The panel stays open when it is copied.",
    react: (
      <>
        <Button variant="underline" popoverTarget="ember-install">
          Install <Icon name="chevron-down" />
        </Button>
        <Popover id="ember-install" aria-label="Install Ember" width="34rem">
          <Command
            command="nix profile add nixpkgs#ember"
            copyLabel="Copy the command that installs Ember"
          />
          <p>
            Needs a terminal with 24-bit color. To try it once, use <code>nix run</code>.
          </p>
        </Popover>
      </>
    ),
    html: `<button type="button" class="fp-button" data-variant="underline" popovertarget="ember-install">Install <span class="fp-icon" data-icon="chevron-down"></span></button>
<div class="fp-popover" id="ember-install" popover="auto" role="group" aria-label="Install Ember" style="--fp-popover-width:34rem">
  <div class="fp-command">
    <code class="fp-command-text" data-fp-copy-source>nix profile add <span class="fp-command-word">nixpkgs#<wbr>ember</span></code>
    <button type="button" class="fp-copy" aria-label="Copy the command that installs Ember" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <p>Needs a terminal with 24-bit color. To try it once, use <code>nix run</code>.</p>
</div>`,
  },
  {
    name: "In every tile",
    about:
      "The whole tile is a link, and the button in it works on its own. Its hidden words tell a screen reader which tile it is in.",
    react: (
      <Grid min="14rem">
        <GridTile
          name="Fog on the fjord"
          href="#fog"
          picture={<img src={fog} alt="" loading="lazy" />}
          meta={
            <>
              <Button variant="underline" popoverTarget="fog-sizes">
                Sizes <Icon name="chevron-down" />
                <span className="fp-visually-hidden"> of Fog on the fjord</span>
              </Button>
              <Popover id="fog-sizes" aria-label="Sizes of Fog on the fjord" width="18rem">
                <List columns="minmax(0, 1fr) auto">
                  <ListRow name="3840 × 2160" href="/fog-4k.png">
                    <ListEnd>8.4 MB</ListEnd>
                  </ListRow>
                  <ListRow name="2560 × 1440" href="/fog-1440.png">
                    <ListEnd>3.1 MB</ListEnd>
                  </ListRow>
                </List>
              </Popover>
            </>
          }
        />
        <GridTile
          name="Roofs in rain"
          href="#roofs"
          picture={<img src={roofs} alt="" loading="lazy" />}
          meta={
            <>
              <Button variant="underline" popoverTarget="roofs-sizes">
                Sizes <Icon name="chevron-down" />
                <span className="fp-visually-hidden"> of Roofs in rain</span>
              </Button>
              <Popover id="roofs-sizes" aria-label="Sizes of Roofs in rain" width="18rem">
                <List columns="minmax(0, 1fr) auto">
                  <ListRow name="5120 × 2880" href="/roofs-5k.png">
                    <ListEnd>14 MB</ListEnd>
                  </ListRow>
                  <ListRow name="2560 × 1440" href="/roofs-1440.png">
                    <ListEnd>3.9 MB</ListEnd>
                  </ListRow>
                </List>
              </Popover>
            </>
          }
        />
      </Grid>
    ),
    html: `<ul role="list" class="fp-grid" style="--fp-grid-min:14rem">
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${fog}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#fog">Fog on the fjord</a>
    <div class="fp-grid-meta">
      <button type="button" class="fp-button" data-variant="underline" popovertarget="fog-sizes">Sizes <span class="fp-icon" data-icon="chevron-down"></span><span class="fp-visually-hidden"> of Fog on the fjord</span></button>
      <div class="fp-popover" id="fog-sizes" popover="auto" role="group" aria-label="Sizes of Fog on the fjord" style="--fp-popover-width:18rem">
        <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
          <li class="fp-list-row">
            <a class="fp-list-name" href="/fog-4k.png">3840 × 2160</a>
            <span class="fp-list-end">8.4 MB</span>
          </li>
          <li class="fp-list-row">
            <a class="fp-list-name" href="/fog-1440.png">2560 × 1440</a>
            <span class="fp-list-end">3.1 MB</span>
          </li>
        </ul>
      </div>
    </div>
  </li>
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${roofs}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#roofs">Roofs in rain</a>
    <div class="fp-grid-meta">
      <button type="button" class="fp-button" data-variant="underline" popovertarget="roofs-sizes">Sizes <span class="fp-icon" data-icon="chevron-down"></span><span class="fp-visually-hidden"> of Roofs in rain</span></button>
      <div class="fp-popover" id="roofs-sizes" popover="auto" role="group" aria-label="Sizes of Roofs in rain" style="--fp-popover-width:18rem">
        <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
          <li class="fp-list-row">
            <a class="fp-list-name" href="/roofs-5k.png">5120 × 2880</a>
            <span class="fp-list-end">14 MB</span>
          </li>
          <li class="fp-list-row">
            <a class="fp-list-name" href="/roofs-1440.png">2560 × 1440</a>
            <span class="fp-list-end">3.9 MB</span>
          </li>
        </ul>
      </div>
    </div>
  </li>
</ul>`,
  },
  {
    name: "Drawn in place",
    about: "Shown open here. On a page, a button opens it.",
    frame: { "data-place": "open" },
    react: (
      <Popover id="spellfix-install" aria-label="Install spellfix" width="34rem">
        <Command
          command="nix profile add nixpkgs#spellfix"
          copyLabel="Copy the command that installs spellfix"
        />
        <p>It reads every message before you send it. You can turn it off for one project.</p>
      </Popover>
    ),
    html: `<div class="fp-popover" id="spellfix-install" popover="auto" role="group" aria-label="Install spellfix" style="--fp-popover-width:34rem">
  <div class="fp-command">
    <code class="fp-command-text" data-fp-copy-source>nix profile add <span class="fp-command-word">nixpkgs#<wbr>spellfix</span></code>
    <button type="button" class="fp-copy" aria-label="Copy the command that installs spellfix" data-fp-copy="" data-fp-script>
      <span class="fp-copy-label">Copy</span>
      <span class="fp-copy-done" aria-hidden="true">Copied</span>
    </button>
  </div>
  <p>It reads every message before you send it. You can turn it off for one project.</p>
</div>`,
  },
]);
