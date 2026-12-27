import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { State } from "../state/state.tsx";
import { List, ListRow } from "./list.tsx";

export default examples([
  {
    name: "Name, text and a number",
    react: (
      <List>
        <ListRow
          name="Bag comb"
          href="#bag-comb"
          text="Keeps 6 bags apart on a pegboard"
          end="2026-11-30"
        />
        <ListRow
          name="Cable clip"
          href="#cable-clip"
          text="Holds one cable to the edge of a desk"
          end="2026-10-04"
        />
        <ListRow
          name="Drawer divider"
          href="#drawer-divider"
          text="Snaps together to fit any drawer"
          end="2026-08-19"
        />
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#bag-comb">Bag comb</a>
    <span class="fp-list-text">Keeps 6 bags apart on a pegboard</span>
    <span class="fp-list-end">2026-11-30</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#cable-clip">Cable clip</a>
    <span class="fp-list-text">Holds one cable to the edge of a desk</span>
    <span class="fp-list-end">2026-10-04</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#drawer-divider">Drawer divider</a>
    <span class="fp-list-text">Snaps together to fit any drawer</span>
    <span class="fp-list-end">2026-08-19</span>
  </li>
</ul>`,
  },
  {
    name: "With a state",
    about: "Other cells go between the tags. The list makes a column for each.",
    react: (
      <List>
        <ListRow name="Fix the login redirect" href="#login" end="4 min">
          <State state="waiting">Needs review</State>
        </ListRow>
        <ListRow name="Update the icons" href="#icons" end="12 min">
          <State state="running">In progress</State>
        </ListRow>
        <ListRow name="Remove the old theme" href="#theme" end="3 h">
          <State state="done">Done</State>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#login">Fix the login redirect</a>
    <span class="fp-state" data-state="waiting">Needs review</span>
    <span class="fp-list-end">4 min</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#icons">Update the icons</a>
    <span class="fp-state" data-state="running">In progress</span>
    <span class="fp-list-end">12 min</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#theme">Remove the old theme</a>
    <span class="fp-state" data-state="done">Done</span>
    <span class="fp-list-end">3 h</span>
  </li>
</ul>`,
  },
  {
    name: "With actions",
    about: "Names that are typed are set in mono. A button in the row works on its own.",
    react: (
      <List>
        <ListRow
          name="bag-comb.stl"
          code
          end="1.2 MB"
          actions={
            <Button variant="underline" icon="download">
              Download
            </Button>
          }
        />
        <ListRow
          name="bag-comb.step"
          code
          end="340 kB"
          actions={
            <Button variant="underline" icon="download">
              Download
            </Button>
          }
        />
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <code class="fp-list-name">bag-comb.stl</code>
    <span class="fp-list-end">1.2 MB</span>
    <button type="button" class="fp-button" data-variant="underline"><span class="fp-icon" data-icon="download"></span>Download</button>
  </li>
  <li class="fp-list-row">
    <code class="fp-list-name">bag-comb.step</code>
    <span class="fp-list-end">340 kB</span>
    <button type="button" class="fp-button" data-variant="underline"><span class="fp-icon" data-icon="download"></span>Download</button>
  </li>
</ul>`,
  },
  {
    name: "Beside what is open",
    about: "The row whose page or panel is open is marked.",
    frame: { "data-place": "narrow" },
    react: (
      <List>
        <ListRow name="Fix the login redirect" href="#login" current>
          <State state="waiting">Needs review</State>
        </ListRow>
        <ListRow name="Update the icons" href="#icons">
          <State state="running">In progress</State>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#login" aria-current="true">Fix the login redirect</a>
    <span class="fp-state" data-state="waiting">Needs review</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#icons">Update the icons</a>
    <span class="fp-state" data-state="running">In progress</span>
  </li>
</ul>`,
  },
  {
    name: "With 2 lines a row",
    about:
      "For tasks with long names, in a pane beside the one that is open. Color is only for what needs someone.",
    frame: { "data-place": "narrow" },
    react: (
      <List layout="stack">
        <ListRow name="Rebuild the previews" href="#previews" end="14 min">
          <State state="waiting">Needs review</State>
        </ListRow>
        <ListRow name="Check the contrast of the slate theme" href="#contrast" current end="3 min">
          <State>Running</State>
        </ListRow>
        <ListRow name="Export the bag comb" href="#export" end="1 h">
          <State>Done</State>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list" data-layout="stack">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#previews">Rebuild the previews</a>
    <span class="fp-state" data-state="waiting">Needs review</span>
    <span class="fp-list-end">14 min</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#contrast" aria-current="true">Check the contrast of the slate theme</a>
    <span class="fp-state">Running</span>
    <span class="fp-list-end">3 min</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#export">Export the bag comb</a>
    <span class="fp-state">Done</span>
    <span class="fp-list-end">1 h</span>
  </li>
</ul>`,
  },
]);
