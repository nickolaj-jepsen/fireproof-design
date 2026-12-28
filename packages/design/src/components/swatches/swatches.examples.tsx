import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Fact, Facts } from "../facts/facts.tsx";
import { List, ListRow } from "../list/list.tsx";
import { Row } from "../row/row.tsx";
import { Swatches } from "./swatches.tsx";

export default examples([
  {
    name: "Beside a name",
    about: "A color can be a custom property, and follows it when it changes.",
    react: (
      <p>
        Ember <Swatches colors={["var(--fp-bg)", "var(--fp-text)", "var(--fp-accent)"]} />
      </p>
    ),
    html: `<p>Ember <span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: var(--fp-bg)"></span><span class="fp-swatches-color" style="--fp-swatches-color: var(--fp-text)"></span><span class="fp-swatches-color" style="--fp-swatches-color: var(--fp-accent)"></span></span></p>`,
  },
  {
    name: "In a button",
    about: "For a choice between themes.",
    react: (
      <Row>
        <Button aria-pressed="true">
          <Swatches colors={["#1C1B1A", "#DAD8CE", "#CF6A4C"]} />
          Ember
        </Button>
        <Button aria-pressed="false">
          <Swatches colors={["#EEF1F2", "#2B3338", "#3E7C93"]} />
          Fog
        </Button>
        <Button aria-pressed="false">
          <Swatches colors={["#FBF3E4", "#4A3B2A", "#C98A2B"]} />
          Dunes
        </Button>
      </Row>
    ),
    html: `<div class="fp-row">
  <button type="button" class="fp-button" aria-pressed="true"><span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: #1C1B1A"></span><span class="fp-swatches-color" style="--fp-swatches-color: #DAD8CE"></span><span class="fp-swatches-color" style="--fp-swatches-color: #CF6A4C"></span></span>Ember</button>
  <button type="button" class="fp-button" aria-pressed="false"><span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: #EEF1F2"></span><span class="fp-swatches-color" style="--fp-swatches-color: #2B3338"></span><span class="fp-swatches-color" style="--fp-swatches-color: #3E7C93"></span></span>Fog</button>
  <button type="button" class="fp-button" aria-pressed="false"><span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: #FBF3E4"></span><span class="fp-swatches-color" style="--fp-swatches-color: #4A3B2A"></span><span class="fp-swatches-color" style="--fp-swatches-color: #C98A2B"></span></span>Dunes</button>
</div>`,
  },
  {
    name: "In a list",
    react: (
      <List>
        <ListRow name="Ember" href="#ember">
          <Swatches colors={["#1C1B1A", "#DAD8CE", "#CF6A4C"]} />
        </ListRow>
        <ListRow name="Fog" href="#fog">
          <Swatches colors={["#EEF1F2", "#2B3338", "#3E7C93"]} />
        </ListRow>
        <ListRow name="Dunes" href="#dunes">
          <Swatches colors={["#FBF3E4", "#4A3B2A", "#C98A2B"]} />
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#ember">Ember</a>
    <span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: #1C1B1A"></span><span class="fp-swatches-color" style="--fp-swatches-color: #DAD8CE"></span><span class="fp-swatches-color" style="--fp-swatches-color: #CF6A4C"></span></span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#fog">Fog</a>
    <span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: #EEF1F2"></span><span class="fp-swatches-color" style="--fp-swatches-color: #2B3338"></span><span class="fp-swatches-color" style="--fp-swatches-color: #3E7C93"></span></span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#dunes">Dunes</a>
    <span class="fp-swatches" aria-hidden="true"><span class="fp-swatches-color" style="--fp-swatches-color: #FBF3E4"></span><span class="fp-swatches-color" style="--fp-swatches-color: #4A3B2A"></span><span class="fp-swatches-color" style="--fp-swatches-color: #C98A2B"></span></span>
  </li>
</ul>`,
  },
  {
    name: "With a name of its own",
    about: "No words say which colors it has, so a screen reader needs them in `aria-label`.",
    react: (
      <Facts>
        <Fact label="Filament">
          <Swatches aria-label="Orange and black" colors={["#CF6A4C", "#282726"]} />
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts">
  <div><dt>Filament</dt><dd><span class="fp-swatches" role="img" aria-label="Orange and black"><span class="fp-swatches-color" style="--fp-swatches-color: #CF6A4C"></span><span class="fp-swatches-color" style="--fp-swatches-color: #282726"></span></span></dd></div>
</dl>`,
  },
]);
