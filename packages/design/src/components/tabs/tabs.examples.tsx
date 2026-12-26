import { examples } from "../../contract.ts";
import { Command } from "../command/command.tsx";
import { List, ListEnd, ListRow } from "../list/list.tsx";
import { Tab, Tabs } from "./tabs.tsx";

export default examples([
  {
    name: "Parts of one thing",
    react: (
      <Tabs aria-label="Bag comb">
        <Tab id="about" label="About">
          <p>
            Holds 6 bags on a pegboard. Push a corner into a slot until it clicks, and pull it down
            to take it out.
          </p>
        </Tab>
        <Tab id="files" label="Files">
          <List columns="minmax(0, 1fr) auto">
            <ListRow name="bag-comb.stl" href="#stl" code>
              <ListEnd>1.2 MB</ListEnd>
            </ListRow>
            <ListRow name="bag-comb.step" href="#step" code>
              <ListEnd>340 kB</ListEnd>
            </ListRow>
          </List>
        </Tab>
        <Tab id="print-settings" label="Print settings">
          <p>PLA, 0.2 mm layers and 4 walls. It prints flat, without supports.</p>
        </Tab>
      </Tabs>
    ),
    html: `<div class="fp-tabs" role="group" aria-label="Bag comb" data-fp-tabs>
  <div class="fp-tabs-list"></div>
  <section class="fp-tabs-panel" id="about">
    <h3 class="fp-tabs-title">About</h3>
    <p>Holds 6 bags on a pegboard. Push a corner into a slot until it clicks, and pull it down to take it out.</p>
  </section>
  <section class="fp-tabs-panel" id="files">
    <h3 class="fp-tabs-title">Files</h3>
    <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
      <li class="fp-list-row">
        <a class="fp-list-name" href="#stl"><code>bag-comb.stl</code></a>
        <span class="fp-list-end">1.2 MB</span>
      </li>
      <li class="fp-list-row">
        <a class="fp-list-name" href="#step"><code>bag-comb.step</code></a>
        <span class="fp-list-end">340 kB</span>
      </li>
    </ul>
  </section>
  <section class="fp-tabs-panel" id="print-settings">
    <h3 class="fp-tabs-title">Print settings</h3>
    <p>PLA, 0.2 mm layers and 4 walls. It prints flat, without supports.</p>
  </section>
</div>`,
  },
  {
    name: "Underline",
    about: "Without the hairline, for a small choice inside something else.",
    react: (
      <Tabs aria-label="Add it to" variant="underline">
        <Tab id="in-claude" label="Claude Code">
          <p>Run /plugin, and pick spellfix from the list.</p>
        </Tab>
        <Tab id="in-pi" label="pi">
          <p>Run pi install spellfix, and start pi again.</p>
        </Tab>
      </Tabs>
    ),
    html: `<div class="fp-tabs" role="group" aria-label="Add it to" data-variant="underline" data-fp-tabs>
  <div class="fp-tabs-list"></div>
  <section class="fp-tabs-panel" id="in-claude">
    <h3 class="fp-tabs-title">Claude Code</h3>
    <p>Run /plugin, and pick spellfix from the list.</p>
  </section>
  <section class="fp-tabs-panel" id="in-pi">
    <h3 class="fp-tabs-title">pi</h3>
    <p>Run pi install spellfix, and start pi again.</p>
  </section>
</div>`,
  },
  {
    name: "In the address",
    about: "`url` keeps the chosen tab in the address, so it can be shared.",
    react: (
      <Tabs aria-label="Install the theme with" url>
        <Tab id="with-nix" label="Nix">
          <p>Try it first. Nothing is installed until you add it to your flake.</p>
          <Command command="nix run nixpkgs#ember" />
        </Tab>
        <Tab id="by-hand" label="By hand">
          <p>Download ember.toml, and put it in the folder where your terminal keeps its themes.</p>
          <p>Start the terminal again to see it.</p>
        </Tab>
      </Tabs>
    ),
    html: `<div class="fp-tabs" role="group" aria-label="Install the theme with" data-fp-tabs="url">
  <div class="fp-tabs-list"></div>
  <section class="fp-tabs-panel" id="with-nix">
    <h3 class="fp-tabs-title">Nix</h3>
    <p>Try it first. Nothing is installed until you add it to your flake.</p>
    <div class="fp-command">
      <code class="fp-command-text" data-fp-copy-source>nix run nixpkgs#ember</code>
      <button type="button" class="fp-copy" data-fp-copy="" data-fp-script>
        <span class="fp-copy-label">Copy</span>
        <span class="fp-copy-done" aria-hidden="true">Copied</span>
      </button>
    </div>
  </section>
  <section class="fp-tabs-panel" id="by-hand">
    <h3 class="fp-tabs-title">By hand</h3>
    <p>Download ember.toml, and put it in the folder where your terminal keeps its themes.</p>
    <p>Start the terminal again to see it.</p>
  </section>
</div>`,
  },
  {
    name: "More than fit",
    about: "The row scrolls sideways by itself, and the page stays still.",
    react: (
      <div style={{ maxWidth: "22rem" }}>
        <Tabs aria-label="Theme by app">
          <Tab id="ghostty" label="Ghostty">
            <p>It reads a new theme right away.</p>
          </Tab>
          <Tab id="neovim" label="Neovim">
            <p>Run :colorscheme fireproof.</p>
          </Tab>
          <Tab id="zed" label="Zed">
            <p>Pick it under Theme in the settings.</p>
          </Tab>
          <Tab id="firefox" label="Firefox">
            <p>Start Firefox again to see it.</p>
          </Tab>
          <Tab id="obsidian" label="Obsidian">
            <p>Turn it on under Appearance.</p>
          </Tab>
        </Tabs>
      </div>
    ),
    html: `<div style="max-width:22rem">
  <div class="fp-tabs" role="group" aria-label="Theme by app" data-fp-tabs>
    <div class="fp-tabs-list"></div>
    <section class="fp-tabs-panel" id="ghostty">
      <h3 class="fp-tabs-title">Ghostty</h3>
      <p>It reads a new theme right away.</p>
    </section>
    <section class="fp-tabs-panel" id="neovim">
      <h3 class="fp-tabs-title">Neovim</h3>
      <p>Run :colorscheme fireproof.</p>
    </section>
    <section class="fp-tabs-panel" id="zed">
      <h3 class="fp-tabs-title">Zed</h3>
      <p>Pick it under Theme in the settings.</p>
    </section>
    <section class="fp-tabs-panel" id="firefox">
      <h3 class="fp-tabs-title">Firefox</h3>
      <p>Start Firefox again to see it.</p>
    </section>
    <section class="fp-tabs-panel" id="obsidian">
      <h3 class="fp-tabs-title">Obsidian</h3>
      <p>Turn it on under Appearance.</p>
    </section>
  </div>
</div>`,
  },
]);
