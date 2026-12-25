import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { State } from "../state/state.tsx";
import { Item, ItemList } from "./item.tsx";

export default examples([
  {
    name: "Name and details",
    about: "`detail` gives every detail the same least width, so they line up.",
    react: (
      <ItemList detail="8rem">
        <Item
          name="Move the settings out of the menu and onto their own page"
          href="#settings"
          details={
            <>
              <State state="running">In progress</State>
              <span>agents</span>
              <span>12m</span>
            </>
          }
        />
        <Item
          name="Print the drawer divider"
          href="#divider"
          details={
            <>
              <State state="failed">Failed</State>
              <span>CADastrophe</span>
              <span>2h</span>
            </>
          }
        />
      </ItemList>
    ),
    html: `<ul role="list" class="fp-item-list" style="--fp-item-detail:8rem">
  <li class="fp-item">
    <a class="fp-item-name" href="#settings">Move the settings out of the menu and onto their own page</a>
    <div class="fp-item-details">
      <span class="fp-state" data-state="running">In progress</span>
      <span>agents</span>
      <span>12m</span>
    </div>
  </li>
  <li class="fp-item">
    <a class="fp-item-name" href="#divider">Print the drawer divider</a>
    <div class="fp-item-details">
      <span class="fp-state" data-state="failed">Failed</span>
      <span>CADastrophe</span>
      <span>2h</span>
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
          details={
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
          details={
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
    <div class="fp-item-details"><span>3840 × 2160</span><span>2026-11-02</span></div>
  </li>
  <li class="fp-item" data-variant="card">
    <a class="fp-item-name" href="#roofs">Roofs in rain</a>
    <p class="fp-item-text">The same street as last year, one floor up.</p>
    <div class="fp-item-details"><span>5120 × 2880</span><span>2026-10-21</span></div>
  </li>
</ul>`,
  },
  {
    name: "With an action",
    react: (
      <ItemList>
        <Item
          name="Nightly backup"
          details={<State state="on">On</State>}
          actions={<Button variant="underline">Run now</Button>}
        />
      </ItemList>
    ),
    html: `<ul role="list" class="fp-item-list">
  <li class="fp-item">
    <span class="fp-item-name">Nightly backup</span>
    <div class="fp-item-details"><span class="fp-state" data-state="on">On</span></div>
    <div class="fp-item-actions"><button type="button" class="fp-button" data-variant="underline">Run now</button></div>
  </li>
</ul>`,
  },
]);
