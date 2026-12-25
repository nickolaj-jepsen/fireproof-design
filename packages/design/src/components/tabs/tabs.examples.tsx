import { examples } from "../../contract.ts";
import { Command } from "../command/command.tsx";
import { List, ListEnd, ListRow } from "../list/list.tsx";
import { Tab, TabList, TabPanel, Tabs } from "./tabs.tsx";

export default examples([
  {
    name: "Parts of one thing",
    react: (
      <Tabs
        aria-label="Bag comb"
        tabs={[
          {
            id: "about",
            label: "About",
            content: (
              <p>
                Holds 6 bags on a pegboard. Push a corner into a slot until it clicks, and pull it
                down to take it out.
              </p>
            ),
          },
          {
            id: "files",
            label: "Files",
            content: (
              <List columns="minmax(0, 1fr) auto">
                <ListRow name="bag-comb.stl" href="#stl" code>
                  <ListEnd>1.2 MB</ListEnd>
                </ListRow>
                <ListRow name="bag-comb.step" href="#step" code>
                  <ListEnd>340 kB</ListEnd>
                </ListRow>
              </List>
            ),
          },
          {
            id: "print-settings",
            label: "Print settings",
            content: <p>PLA, 0.2 mm layers and 4 walls. It prints flat, without supports.</p>,
          },
        ]}
      />
    ),
    html: `<div class="fp-tabs" data-fp-tabs>
  <ul role="list" class="fp-tabs-list" aria-label="Bag comb">
    <li><a class="fp-tabs-tab" href="#about">About</a></li>
    <li><a class="fp-tabs-tab" href="#files">Files</a></li>
    <li><a class="fp-tabs-tab" href="#print-settings">Print settings</a></li>
  </ul>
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
      <Tabs
        aria-label="Add it to"
        variant="underline"
        tabs={[
          {
            id: "in-claude",
            label: "Claude Code",
            content: <p>Run /plugin, and pick spellfix from the list.</p>,
          },
          {
            id: "in-pi",
            label: "pi",
            content: <p>Run pi install spellfix, and start pi again.</p>,
          },
        ]}
      />
    ),
    html: `<div class="fp-tabs" data-variant="underline" data-fp-tabs>
  <ul role="list" class="fp-tabs-list" aria-label="Add it to">
    <li><a class="fp-tabs-tab" href="#in-claude">Claude Code</a></li>
    <li><a class="fp-tabs-tab" href="#in-pi">pi</a></li>
  </ul>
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
    name: "Written as parts",
    about:
      "For content that is more than a line of text. `url` keeps the chosen tab in the address, so it can be shared.",
    react: (
      <Tabs url>
        <TabList aria-label="Install the theme with">
          <Tab panel="with-nix">Nix</Tab>
          <Tab panel="by-hand">By hand</Tab>
        </TabList>
        <TabPanel id="with-nix" title="Nix">
          <p>Try it first. Nothing is installed until you add it to your flake.</p>
          <Command command="nix run nixpkgs#ember" />
        </TabPanel>
        <TabPanel id="by-hand" title="By hand">
          <p>Download ember.toml, and put it in the folder where your terminal keeps its themes.</p>
          <p>Start the terminal again to see it.</p>
        </TabPanel>
      </Tabs>
    ),
    html: `<div class="fp-tabs" data-fp-tabs="url">
  <ul role="list" class="fp-tabs-list" aria-label="Install the theme with">
    <li><a class="fp-tabs-tab" href="#with-nix">Nix</a></li>
    <li><a class="fp-tabs-tab" href="#by-hand">By hand</a></li>
  </ul>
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
        <Tabs
          aria-label="Theme by app"
          tabs={[
            { id: "ghostty", label: "Ghostty", content: <p>It reads a new theme right away.</p> },
            { id: "neovim", label: "Neovim", content: <p>Run :colorscheme fireproof.</p> },
            { id: "zed", label: "Zed", content: <p>Pick it under Theme in the settings.</p> },
            { id: "firefox", label: "Firefox", content: <p>Start Firefox again to see it.</p> },
            { id: "obsidian", label: "Obsidian", content: <p>Turn it on under Appearance.</p> },
          ]}
        />
      </div>
    ),
    html: `<div style="max-width:22rem">
  <div class="fp-tabs" data-fp-tabs>
    <ul role="list" class="fp-tabs-list" aria-label="Theme by app">
      <li><a class="fp-tabs-tab" href="#ghostty">Ghostty</a></li>
      <li><a class="fp-tabs-tab" href="#neovim">Neovim</a></li>
      <li><a class="fp-tabs-tab" href="#zed">Zed</a></li>
      <li><a class="fp-tabs-tab" href="#firefox">Firefox</a></li>
      <li><a class="fp-tabs-tab" href="#obsidian">Obsidian</a></li>
    </ul>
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
