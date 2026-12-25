import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { State } from "../state/state.tsx";
import { Item, ItemList } from "./item.tsx";

export default examples([
  {
    name: "Name and facts",
    about: "`metaWidth` gives every fact the same least width, so they line up.",
    react: (
      <ItemList metaWidth="8rem">
        <Item
          name="Move the settings out of the menu and onto their own page"
          href="#settings"
          meta={
            <>
              <State state="running">In progress</State>
              <span>agents</span>
              <span>12 min</span>
            </>
          }
        />
        <Item
          name="Print the drawer divider"
          href="#divider"
          meta={
            <>
              <State state="failed">Failed</State>
              <span>CADastrophe</span>
              <span>2 h</span>
            </>
          }
        />
      </ItemList>
    ),
    html: `<ul role="list" class="fp-item-list" style="--fp-item-meta:8rem">
  <li class="fp-item">
    <a class="fp-item-name" href="#settings">Move the settings out of the menu and onto their own page</a>
    <div class="fp-item-meta">
      <span class="fp-state" data-state="running">In progress</span>
      <span>agents</span>
      <span>12 min</span>
    </div>
  </li>
  <li class="fp-item">
    <a class="fp-item-name" href="#divider">Print the drawer divider</a>
    <div class="fp-item-meta">
      <span class="fp-state" data-state="failed">Failed</span>
      <span>CADastrophe</span>
      <span>2 h</span>
    </div>
  </li>
</ul>`,
  },
  {
    name: "Card",
    about: "The text in a card stays on the edge of the text around it.",
    react: (
      <ItemList>
        <Item
          variant="card"
          name="Fog on the fjord"
          href="#fog"
          text="Taken before the first ferry, from the end of the pier."
          meta={
            <>
              <span>3840 × 2160</span>
              <span>2026-11-02</span>
            </>
          }
        />
        <Item
          variant="card"
          name="Roofs in rain"
          href="#roofs"
          text="The same street as last year, one floor up."
          meta={
            <>
              <span>5120 × 2880</span>
              <span>2026-10-21</span>
            </>
          }
        />
      </ItemList>
    ),
    html: `<ul role="list" class="fp-item-list">
  <li class="fp-item" data-variant="card">
    <a class="fp-item-name" href="#fog">Fog on the fjord</a>
    <p class="fp-item-text">Taken before the first ferry, from the end of the pier.</p>
    <div class="fp-item-meta"><span>3840 × 2160</span><span>2026-11-02</span></div>
  </li>
  <li class="fp-item" data-variant="card">
    <a class="fp-item-name" href="#roofs">Roofs in rain</a>
    <p class="fp-item-text">The same street as last year, one floor up.</p>
    <div class="fp-item-meta"><span>5120 × 2880</span><span>2026-10-21</span></div>
  </li>
</ul>`,
  },
  {
    name: "With an action",
    react: (
      <ItemList>
        <Item
          name="Nightly backup"
          meta={<State state="on">On</State>}
          actions={<Button variant="underline">Run now</Button>}
        />
      </ItemList>
    ),
    html: `<ul role="list" class="fp-item-list">
  <li class="fp-item">
    <span class="fp-item-name">Nightly backup</span>
    <div class="fp-item-meta"><span class="fp-state" data-state="on">On</span></div>
    <div class="fp-item-actions"><button type="button" class="fp-button" data-variant="underline">Run now</button></div>
  </li>
</ul>`,
  },
  {
    name: "Beside what is open",
    about: "The one whose page or panel is open is marked.",
    react: (
      <ItemList style={{ maxWidth: "26rem" }}>
        <Item
          name="Fix the login redirect"
          href="#login"
          current
          meta={<State state="waiting">Needs review</State>}
        />
        <Item
          name="Update the icons"
          href="#icons"
          meta={<State state="running">In progress</State>}
        />
      </ItemList>
    ),
    html: `<ul role="list" class="fp-item-list" style="max-width:26rem">
  <li class="fp-item">
    <a class="fp-item-name" href="#login" aria-current="true">Fix the login redirect</a>
    <div class="fp-item-meta"><span class="fp-state" data-state="waiting">Needs review</span></div>
  </li>
  <li class="fp-item">
    <a class="fp-item-name" href="#icons">Update the icons</a>
    <div class="fp-item-meta"><span class="fp-state" data-state="running">In progress</span></div>
  </li>
</ul>`,
  },
]);
