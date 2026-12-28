import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Details } from "../details/details.tsx";
import { Fact, Facts } from "../facts/facts.tsx";
import { FieldActions, FieldGroup } from "../field/field.tsx";
import { Input } from "../input/input.tsx";
import { Intro } from "../intro/intro.tsx";
import { List, ListRow } from "../list/list.tsx";
import { Nav, NavLink } from "../nav/nav.tsx";
import { Section } from "../section/section.tsx";
import { State } from "../state/state.tsx";
import { Panel, Panels } from "./panels.tsx";

export default examples([
  {
    name: "A list beside one of its things",
    about: "In a narrow place the list goes above.",
    frame: { "data-place": "window", "data-surface": "panels" },
    react: (
      <Panels layout="sidebar">
        <Panel title="Plugins">
          <Nav aria-label="Plugins">
            <NavLink href="#answer" count="0.7.0">
              answer
            </NavLink>
            <NavLink href="#footer" count="0.0.6">
              footer
            </NavLink>
            <NavLink href="#image-preview" count="0.4.1">
              image-preview
            </NavLink>
            <NavLink href="#spellfix" count="0.5.0" current>
              spellfix
            </NavLink>
            <NavLink href="#worktree" count="0.4.1">
              worktree
            </NavLink>
          </Nav>
        </Panel>
        <Panel title="spellfix" actions={<Button variant="underline">Turn off</Button>}>
          <p>Suggests fixes for misspelled words in the draft of a prompt.</p>
          <FieldGroup layout="row">
            <Input
              label="Dictionaries"
              hint="With a comma between them."
              id="dictionaries"
              defaultValue="en_US,da_DK"
            />
            <Input
              label="Your words"
              hint="Words you add are saved here."
              id="words"
              defaultValue="~/.hunspell_words"
            />
          </FieldGroup>
          <FieldActions>
            <Button variant="primary">Save</Button>
            <Button>Restore defaults</Button>
          </FieldActions>
        </Panel>
      </Panels>
    ),
    html: `<div class="fp-panels" data-surface="panels" data-layout="sidebar">
  <section class="fp-panels-panel">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">Plugins</h2>
    </header>
    <div class="fp-panels-body">
      <nav class="fp-nav" aria-label="Plugins">
        <ul role="list">
          <li><a class="fp-nav-link" href="#answer">answer <span class="fp-nav-count">0.7.0</span></a></li>
          <li><a class="fp-nav-link" href="#footer">footer <span class="fp-nav-count">0.0.6</span></a></li>
          <li><a class="fp-nav-link" href="#image-preview">image-preview <span class="fp-nav-count">0.4.1</span></a></li>
          <li><a class="fp-nav-link" href="#spellfix" aria-current="page">spellfix <span class="fp-nav-count">0.5.0</span></a></li>
          <li><a class="fp-nav-link" href="#worktree">worktree <span class="fp-nav-count">0.4.1</span></a></li>
        </ul>
      </nav>
    </div>
  </section>
  <section class="fp-panels-panel">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">spellfix</h2>
      <button type="button" class="fp-button" data-variant="underline">Turn off</button>
    </header>
    <div class="fp-panels-body">
      <p>Suggests fixes for misspelled words in the draft of a prompt.</p>
      <div class="fp-field-group" data-layout="row">
        <div class="fp-field">
          <label class="fp-field-label" for="dictionaries">Dictionaries</label>
          <input class="fp-input" id="dictionaries" type="text" value="en_US,da_DK" aria-describedby="dictionaries-hint">
          <p class="fp-field-hint" id="dictionaries-hint">With a comma between them.</p>
        </div>
        <div class="fp-field">
          <label class="fp-field-label" for="words">Your words</label>
          <input class="fp-input" id="words" type="text" value="~/.hunspell_words" aria-describedby="words-hint">
          <p class="fp-field-hint" id="words-hint">Words you add are saved here.</p>
        </div>
      </div>
      <div class="fp-field-actions">
        <button type="button" class="fp-button" data-variant="primary">Save</button>
        <button type="button" class="fp-button">Restore defaults</button>
      </div>
    </div>
  </section>
</div>`,
  },
  {
    name: "A grid",
    about: "As many equal columns as there is room for. One panel takes the whole width.",
    frame: { "data-place": "window", "data-surface": "panels" },
    react: (
      <Panels layout="grid" column="16rem">
        <Panel title="To review">
          <List>
            <ListRow name="Fix the login redirect" href="#login" end="4 min" />
            <ListRow name="Pick a color for errors" href="#errors" end="31 min" />
          </List>
        </Panel>
        <Panel title="In progress">
          <List>
            <ListRow name="Update the icons" href="#icons" end="12 min" />
            <ListRow name="Remove the old theme" href="#theme" end="1 h" />
          </List>
        </Panel>
        <Panel title="Today" span="all" actions={<Button variant="underline">Show all</Button>}>
          <List>
            <ListRow name="Print the drawer divider" href="#divider" end="2 h">
              <State state="failed">Failed</State>
            </ListRow>
            <ListRow name="Export the bag comb" href="#export" end="3 h">
              <State state="done">Done</State>
            </ListRow>
          </List>
        </Panel>
      </Panels>
    ),
    html: `<div class="fp-panels" data-surface="panels" data-layout="grid" style="--fp-panels-column:16rem">
  <section class="fp-panels-panel">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">To review</h2>
    </header>
    <div class="fp-panels-body">
      <ul role="list" class="fp-list">
        <li class="fp-list-row">
          <a class="fp-list-name" href="#login">Fix the login redirect</a>
          <span class="fp-list-end">4 min</span>
        </li>
        <li class="fp-list-row">
          <a class="fp-list-name" href="#errors">Pick a color for errors</a>
          <span class="fp-list-end">31 min</span>
        </li>
      </ul>
    </div>
  </section>
  <section class="fp-panels-panel">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">In progress</h2>
    </header>
    <div class="fp-panels-body">
      <ul role="list" class="fp-list">
        <li class="fp-list-row">
          <a class="fp-list-name" href="#icons">Update the icons</a>
          <span class="fp-list-end">12 min</span>
        </li>
        <li class="fp-list-row">
          <a class="fp-list-name" href="#theme">Remove the old theme</a>
          <span class="fp-list-end">1 h</span>
        </li>
      </ul>
    </div>
  </section>
  <section class="fp-panels-panel" data-span="all">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">Today</h2>
      <button type="button" class="fp-button" data-variant="underline">Show all</button>
    </header>
    <div class="fp-panels-body">
      <ul role="list" class="fp-list">
        <li class="fp-list-row">
          <a class="fp-list-name" href="#divider">Print the drawer divider</a>
          <span class="fp-state" data-state="failed">Failed</span>
          <span class="fp-list-end">2 h</span>
        </li>
        <li class="fp-list-row">
          <a class="fp-list-name" href="#export">Export the bag comb</a>
          <span class="fp-state" data-state="done">Done</span>
          <span class="fp-list-end">3 h</span>
        </li>
      </ul>
    </div>
  </section>
</div>`,
  },
  {
    name: "An app that fills the window",
    about:
      "Each panel scrolls on its own, and a hairline shows that something has gone under the head. The area in the second place splits it again. The height is set only to fit this page.",
    frame: { "data-place": "window", "data-surface": "panels" },
    react: (
      <Panels layout="sidebar" fill height="28rem">
        <Panel title="Wallpapers">
          <Nav aria-label="Wallpapers">
            <NavLink href="#fog" current>
              Fog on the fjord
            </NavLink>
            <NavLink href="#birches">Birches</NavLink>
            <NavLink href="#rain">Rain at noon</NavLink>
            <NavLink href="#harbor">Harbor lights</NavLink>
            <NavLink href="#ridge">The long ridge</NavLink>
            <NavLink href="#dunes">Dunes</NavLink>
          </Nav>
        </Panel>
        <Panels>
          <Panel title="Fog on the fjord" level={1} flush>
            <svg
              viewBox="0 0 640 240"
              role="img"
              aria-label="Ridges behind each other in fog"
              preserveAspectRatio="xMidYMax slice"
              fill="var(--fp-bg-raised)"
              stroke="var(--fp-text-soft)"
              strokeWidth="2"
            >
              <path d="M-9 120 120 60 260 130 400 40 649 140V249H-9z" />
              <path d="M-9 170 160 110 330 180 480 100 649 170V249H-9z" />
              <path d="M-9 220 220 150 420 215 560 170 649 200V249H-9z" />
            </svg>
          </Panel>
          <Panel
            title={<span id="making">How it was made</span>}
            bodyProps={{ tabIndex: 0, role: "region", "aria-labelledby": "making" }}
          >
            <p>
              The ridges come from a map of the coast, seen from a boat 2 km out. Each one is a
              little lighter than the one before it, the way fog takes the dark out of a mountain.
            </p>
            <p>
              The first version had 7 ridges. They made one gray area on a phone, so only 3 are
              left. The nearest one is the darkest, and that is where the eye starts.
            </p>
            <p>
              The colors are the 4 grays of the theme and nothing else. In the light theme the same
              picture turns into a morning, with no other change.
            </p>
          </Panel>
        </Panels>
      </Panels>
    ),
    html: `<div class="fp-panels" data-surface="panels" data-layout="sidebar" data-fill style="--fp-panels-height:28rem">
  <section class="fp-panels-panel">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">Wallpapers</h2>
    </header>
    <div class="fp-panels-body">
      <nav class="fp-nav" aria-label="Wallpapers">
        <ul role="list">
          <li><a class="fp-nav-link" href="#fog" aria-current="page">Fog on the fjord</a></li>
          <li><a class="fp-nav-link" href="#birches">Birches</a></li>
          <li><a class="fp-nav-link" href="#rain">Rain at noon</a></li>
          <li><a class="fp-nav-link" href="#harbor">Harbor lights</a></li>
          <li><a class="fp-nav-link" href="#ridge">The long ridge</a></li>
          <li><a class="fp-nav-link" href="#dunes">Dunes</a></li>
        </ul>
      </nav>
    </div>
  </section>
  <div class="fp-panels" data-surface="panels">
    <section class="fp-panels-panel">
      <header class="fp-panels-head">
        <h1 class="fp-panels-title">Fog on the fjord</h1>
      </header>
      <div class="fp-panels-body" data-flush>
        <svg viewBox="0 0 640 240" role="img" aria-label="Ridges behind each other in fog" preserveAspectRatio="xMidYMax slice" fill="var(--fp-bg-raised)" stroke="var(--fp-text-soft)" stroke-width="2">
          <path d="M-9 120 120 60 260 130 400 40 649 140V249H-9z"></path>
          <path d="M-9 170 160 110 330 180 480 100 649 170V249H-9z"></path>
          <path d="M-9 220 220 150 420 215 560 170 649 200V249H-9z"></path>
        </svg>
      </div>
    </section>
    <section class="fp-panels-panel">
      <header class="fp-panels-head">
        <h2 class="fp-panels-title"><span id="making">How it was made</span></h2>
      </header>
      <div class="fp-panels-body" tabindex="0" role="region" aria-labelledby="making">
        <p>The ridges come from a map of the coast, seen from a boat 2 km out. Each one is a little lighter than the one before it, the way fog takes the dark out of a mountain.</p>
        <p>The first version had 7 ridges. They made one gray area on a phone, so only 3 are left. The nearest one is the darkest, and that is where the eye starts.</p>
        <p>The colors are the 4 grays of the theme and nothing else. In the light theme the same picture turns into a morning, with no other change.</p>
      </div>
    </section>
  </div>
</div>`,
  },
  {
    name: "An app in panes",
    about:
      "Where there is room for all 3 panes, the nav is a sidebar. Otherwise it is a menu in a bar across the top, and on a phone the part you choose takes the place of the list. The height is set only to fit this page.",
    frame: { "data-place": "window", "data-surface": "plain" },
    react: (
      <Panels variant="panes" layout="sidebar" side="15rem" fill height="26rem">
        <Panel as="div" title="Small parts">
          <Details summary="Menu">
            <Nav aria-label="Rooms">
              <NavLink href="#kitchen" icon="folder" count="3" current>
                Kitchen
              </NavLink>
              <NavLink href="#workshop" icon="folder" count="14">
                Workshop
              </NavLink>
            </Nav>
            <Nav aria-label="Small parts">
              <NavLink href="#search" icon="search">
                Search
              </NavLink>
              <NavLink href="#settings" icon="settings">
                Settings
              </NavLink>
            </Nav>
          </Details>
        </Panel>
        <Panels variant="panes" layout="sidebar" side="21rem">
          <Panel
            id="kitchen-parts"
            title="Kitchen"
            front
            actions={<Button icon="plus">New part</Button>}
          >
            <List layout="stack">
              <ListRow name="Drawer divider" href="#drawer-divider" end="84 g">
                <State state="failed">Too wide</State>
              </ListRow>
              <ListRow id="bag-comb-row" name="Bag comb" href="#bag-comb" current end="21 g">
                <State>Printed</State>
              </ListRow>
              <ListRow name="Cable clip" href="#cable-clip" end="2 g">
                <State>Not printed</State>
              </ListRow>
            </List>
          </Panel>
          <Panel
            id="bag-comb"
            reading
            back={
              <Button variant="underline" icon="arrow-left" href="#bag-comb-row">
                Kitchen
              </Button>
            }
            actions={
              <>
                <State>Printed</State>
                <Button>Edit</Button>
                <Button variant="primary">Print</Button>
              </>
            }
          >
            <Intro title="Bag comb" lead="Keeps 6 bags apart on a pegboard." />
            <Facts layout="columns">
              <Fact label="Width" mono>
                180 mm
              </Fact>
              <Fact label="Depth" mono>
                42 mm
              </Fact>
              <Fact label="Height" mono>
                30 mm
              </Fact>
            </Facts>
            <Section id="files" title="Files">
              <List columns="minmax(0, 1fr) auto">
                <ListRow name="bag-comb.stl" href="/bag-comb.stl" code end="1.2 MB" />
                <ListRow name="bag-comb.3mf" href="/bag-comb.3mf" code end="640 kB" />
              </List>
            </Section>
          </Panel>
        </Panels>
      </Panels>
    ),
    html: `<div class="fp-panels" data-variant="panes" data-layout="sidebar" data-fill style="--fp-panels-side:15rem;--fp-panels-height:26rem">
  <div class="fp-panels-panel">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">Small parts</h2>
    </header>
    <div class="fp-panels-body">
      <details class="fp-details">
        <summary class="fp-details-summary">Menu</summary>
        <div class="fp-details-body">
          <nav class="fp-nav" aria-label="Rooms">
            <ul role="list">
              <li><a class="fp-nav-link" href="#kitchen" aria-current="page"><span class="fp-icon" data-icon="folder"></span>Kitchen <span class="fp-nav-count">3</span></a></li>
              <li><a class="fp-nav-link" href="#workshop"><span class="fp-icon" data-icon="folder"></span>Workshop <span class="fp-nav-count">14</span></a></li>
            </ul>
          </nav>
          <nav class="fp-nav" aria-label="Small parts">
            <ul role="list">
              <li><a class="fp-nav-link" href="#search"><span class="fp-icon" data-icon="search"></span>Search</a></li>
              <li><a class="fp-nav-link" href="#settings"><span class="fp-icon" data-icon="settings"></span>Settings</a></li>
            </ul>
          </nav>
        </div>
      </details>
    </div>
  </div>
  <div class="fp-panels" data-variant="panes" data-layout="sidebar" style="--fp-panels-side:21rem">
    <section class="fp-panels-panel" id="kitchen-parts" data-front>
      <header class="fp-panels-head">
        <h2 class="fp-panels-title">Kitchen</h2>
        <button type="button" class="fp-button"><span class="fp-icon" data-icon="plus"></span>New part</button>
      </header>
      <div class="fp-panels-body">
        <ul role="list" class="fp-list" data-layout="stack">
          <li class="fp-list-row">
            <a class="fp-list-name" href="#drawer-divider">Drawer divider</a>
            <span class="fp-state" data-state="failed">Too wide</span>
            <span class="fp-list-end">84 g</span>
          </li>
          <li class="fp-list-row" id="bag-comb-row">
            <a class="fp-list-name" href="#bag-comb" aria-current="true">Bag comb</a>
            <span class="fp-state">Printed</span>
            <span class="fp-list-end">21 g</span>
          </li>
          <li class="fp-list-row">
            <a class="fp-list-name" href="#cable-clip">Cable clip</a>
            <span class="fp-state">Not printed</span>
            <span class="fp-list-end">2 g</span>
          </li>
        </ul>
      </div>
    </section>
    <section class="fp-panels-panel" id="bag-comb" data-reading>
      <header class="fp-panels-head">
        <div class="fp-panels-back"><a class="fp-button" data-variant="underline" href="#bag-comb-row"><span class="fp-icon" data-icon="arrow-left"></span>Kitchen</a></div>
        <span class="fp-state">Printed</span>
        <button type="button" class="fp-button">Edit</button>
        <button type="button" class="fp-button" data-variant="primary">Print</button>
      </header>
      <div class="fp-panels-body">
        <header class="fp-intro">
          <h1 class="fp-intro-title">Bag comb</h1>
          <p class="fp-intro-lead">Keeps 6 bags apart on a pegboard.</p>
        </header>
        <dl class="fp-facts" data-layout="columns">
          <div><dt>Width</dt><dd data-mono>180 mm</dd></div>
          <div><dt>Depth</dt><dd data-mono>42 mm</dd></div>
          <div><dt>Height</dt><dd data-mono>30 mm</dd></div>
        </dl>
        <section class="fp-section" id="files" aria-labelledby="files-title">
          <div class="fp-section-head">
            <h2 class="fp-section-title" id="files-title">Files</h2>
          </div>
          <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
            <li class="fp-list-row">
              <a class="fp-list-name" href="/bag-comb.stl"><code>bag-comb.stl</code></a>
              <span class="fp-list-end">1.2 MB</span>
            </li>
            <li class="fp-list-row">
              <a class="fp-list-name" href="/bag-comb.3mf"><code>bag-comb.3mf</code></a>
              <span class="fp-list-end">640 kB</span>
            </li>
          </ul>
        </section>
      </div>
    </section>
  </div>
</div>`,
  },
  {
    name: "One at a time in a narrow place",
    about:
      "The task that is open has `front`, as when a router has moved it there. The link at the top shows the list instead. Where there is room for both, that link is gone.",
    react: (
      <Panels variant="panes" layout="sidebar" side="18rem">
        <Panel id="tasks" title="Tasks">
          <List layout="stack">
            <ListRow
              id="login-redirect-row"
              name="Fix the login redirect"
              href="#login-redirect"
              current
              end="4 min"
            >
              <State state="warning">Needs review</State>
            </ListRow>
            <ListRow name="Update the icons" href="#new-icons" end="12 min">
              <State>Running</State>
            </ListRow>
          </List>
        </Panel>
        <Panel
          id="login-redirect"
          front
          reading
          back={
            <Button variant="underline" icon="arrow-left" href="#login-redirect-row">
              Tasks
            </Button>
          }
          actions={
            <>
              <State state="warning">Needs review</State>
              <Button variant="primary">Open diff</Button>
            </>
          }
        >
          <Intro
            title="Fix the login redirect"
            lead="Sends people back to the page they came from."
          />
          <p>Changes 2 files, and adds a test for a link that has expired.</p>
        </Panel>
      </Panels>
    ),
    html: `<div class="fp-panels" data-variant="panes" data-layout="sidebar" style="--fp-panels-side:18rem">
  <section class="fp-panels-panel" id="tasks">
    <header class="fp-panels-head">
      <h2 class="fp-panels-title">Tasks</h2>
    </header>
    <div class="fp-panels-body">
      <ul role="list" class="fp-list" data-layout="stack">
        <li class="fp-list-row" id="login-redirect-row">
          <a class="fp-list-name" href="#login-redirect" aria-current="true">Fix the login redirect</a>
          <span class="fp-state" data-state="warning">Needs review</span>
          <span class="fp-list-end">4 min</span>
        </li>
        <li class="fp-list-row">
          <a class="fp-list-name" href="#new-icons">Update the icons</a>
          <span class="fp-state">Running</span>
          <span class="fp-list-end">12 min</span>
        </li>
      </ul>
    </div>
  </section>
  <section class="fp-panels-panel" id="login-redirect" data-front data-reading>
    <header class="fp-panels-head">
      <div class="fp-panels-back"><a class="fp-button" data-variant="underline" href="#login-redirect-row"><span class="fp-icon" data-icon="arrow-left"></span>Tasks</a></div>
      <span class="fp-state" data-state="warning">Needs review</span>
      <button type="button" class="fp-button" data-variant="primary">Open diff</button>
    </header>
    <div class="fp-panels-body">
      <header class="fp-intro">
        <h1 class="fp-intro-title">Fix the login redirect</h1>
        <p class="fp-intro-lead">Sends people back to the page they came from.</p>
      </header>
      <p>Changes 2 files, and adds a test for a link that has expired.</p>
    </div>
  </section>
</div>`,
    frame: { "data-place": "narrow", "data-surface": "plain" },
  },
]);
