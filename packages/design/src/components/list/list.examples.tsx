import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { State } from "../state/state.tsx";
import { List, ListEnd, ListRow, ListText } from "./list.tsx";

export default examples([
  {
    name: "Name, text and a number",
    react: (
      <List>
        <ListRow name="Bag comb" href="#bag-comb">
          <ListText>Keeps 6 bags apart on a pegboard</ListText>
          <ListEnd>2026-11-30</ListEnd>
        </ListRow>
        <ListRow name="Cable clip" href="#cable-clip">
          <ListText>Holds one cable to the edge of a desk</ListText>
          <ListEnd>2026-10-04</ListEnd>
        </ListRow>
        <ListRow name="Drawer divider" href="#drawer-divider">
          <ListText>Snaps together to fit any drawer</ListText>
          <ListEnd>2026-08-19</ListEnd>
        </ListRow>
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
    about: "Set the columns when a row has other cells.",
    react: (
      <List columns="minmax(0, 1fr) auto auto">
        <ListRow name="Fix the login redirect" href="#login">
          <State state="waiting">Needs review</State>
          <ListEnd>4 min</ListEnd>
        </ListRow>
        <ListRow name="Update the icons" href="#icons">
          <State state="running">In progress</State>
          <ListEnd>12 min</ListEnd>
        </ListRow>
        <ListRow name="Remove the old theme" href="#theme">
          <State state="done">Done</State>
          <ListEnd>3 h</ListEnd>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto auto">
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
      <List columns="minmax(0, 1fr) auto auto">
        <ListRow name="bag-comb.stl" code>
          <ListEnd>1.2 MB</ListEnd>
          <Button variant="underline" icon="download">
            Download
          </Button>
        </ListRow>
        <ListRow name="bag-comb.step" code>
          <ListEnd>340 kB</ListEnd>
          <Button variant="underline" icon="download">
            Download
          </Button>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto auto">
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
    react: (
      <List columns="minmax(0, 1fr) auto" style={{ maxWidth: "26rem" }}>
        <ListRow name="Fix the login redirect" href="#login" current>
          <State state="waiting">Needs review</State>
        </ListRow>
        <ListRow name="Update the icons" href="#icons">
          <State state="running">In progress</State>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) auto;max-width:26rem">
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
]);
