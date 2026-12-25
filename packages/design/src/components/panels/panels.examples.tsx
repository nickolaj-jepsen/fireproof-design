import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { describedBy, Field, FieldGroup } from "../field/field.tsx";
import { Input } from "../input/input.tsx";
import { List, ListEnd, ListRow } from "../list/list.tsx";
import { Nav, NavLink } from "../nav/nav.tsx";
import { State } from "../state/state.tsx";
import { Panel, Panels } from "./panels.tsx";

const actions = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--fp-space-3)",
} as const;
const actionsHtml = 'style="display:flex;flex-wrap:wrap;gap:var(--fp-space-3)"';

export default examples([
  {
    name: "A list beside one of its things",
    about: "In a narrow place the list goes above.",
    react: (
      <Panels layout="sidebar">
        <Panel title="Plugins">
          <Nav label="Plugins">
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
          <FieldGroup>
            <Field
              id="dictionaries"
              label="Dictionaries"
              layout="row"
              hint="With a comma between them."
            >
              <Input
                id="dictionaries"
                defaultValue="en_US,da_DK"
                aria-describedby={describedBy("dictionaries", "hint")}
              />
            </Field>
            <Field id="words" label="Your words" layout="row" hint="Words you add are saved here.">
              <Input
                id="words"
                defaultValue="~/.hunspell_words"
                aria-describedby={describedBy("words", "hint")}
              />
            </Field>
          </FieldGroup>
          <div style={actions}>
            <Button variant="primary">Save</Button>
            <Button>Restore defaults</Button>
          </div>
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
      <div class="fp-field-group">
        <div class="fp-field" data-layout="row">
          <label class="fp-field-label" for="dictionaries">Dictionaries</label>
          <input class="fp-input" id="dictionaries" type="text" value="en_US,da_DK" aria-describedby="dictionaries-hint">
          <p class="fp-field-hint" id="dictionaries-hint">With a comma between them.</p>
        </div>
        <div class="fp-field" data-layout="row">
          <label class="fp-field-label" for="words">Your words</label>
          <input class="fp-input" id="words" type="text" value="~/.hunspell_words" aria-describedby="words-hint">
          <p class="fp-field-hint" id="words-hint">Words you add are saved here.</p>
        </div>
      </div>
      <div ${actionsHtml}>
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
    react: (
      <Panels layout="grid" column="16rem">
        <Panel title="To review">
          <List columns="minmax(0, 1fr) auto">
            <ListRow name="Fix the login redirect" href="#login">
              <ListEnd>4 min</ListEnd>
            </ListRow>
            <ListRow name="Pick a color for errors" href="#errors">
              <ListEnd>31 min</ListEnd>
            </ListRow>
          </List>
        </Panel>
        <Panel title="In progress">
          <List columns="minmax(0, 1fr) auto">
            <ListRow name="Update the icons" href="#icons">
              <ListEnd>12 min</ListEnd>
            </ListRow>
            <ListRow name="Remove the old theme" href="#theme">
              <ListEnd>1 h</ListEnd>
            </ListRow>
          </List>
        </Panel>
        <Panel title="Today" span="all" actions={<Button variant="underline">Show all</Button>}>
          <List columns="minmax(0, 1fr) auto auto">
            <ListRow name="Print the drawer divider" href="#divider">
              <State state="failed">Failed</State>
              <ListEnd>2 h</ListEnd>
            </ListRow>
            <ListRow name="Export the bag comb" href="#export">
              <State state="done">Done</State>
              <ListEnd>3 h</ListEnd>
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
      <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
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
      <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto">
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
      <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto auto">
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
    react: (
      <Panels layout="sidebar" fill height="28rem">
        <Panel title="Wallpapers">
          <Nav label="Wallpapers">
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
              style={{ width: "100%", height: "100%" }}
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
        <svg viewBox="0 0 640 240" role="img" aria-label="Ridges behind each other in fog" preserveAspectRatio="xMidYMax slice" style="width:100%;height:100%" fill="var(--fp-bg-raised)" stroke="var(--fp-text-soft)" stroke-width="2">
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
]);
