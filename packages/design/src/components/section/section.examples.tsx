import { examples } from "../../contract.ts";
import { List, ListEnd, ListRow, ListText } from "../list/list.tsx";
import { Prose } from "../prose/prose.tsx";
import { Section } from "./section.tsx";

export default examples([
  {
    name: "Sections of a page",
    about: "Rows hang from the line under the head. Anything else gets space above it.",
    react: (
      <div>
        <Section id="parts" title="Parts" count={3} end="Newest first">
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
        </Section>
        <Section id="printing" title="Before you print">
          <Prose>
            <p>
              Print the small test piece first. It takes 20 minutes and shows which size holds your
              bags without tearing them.
            </p>
          </Prose>
        </Section>
      </div>
    ),
    html: `<div>
  <section class="fp-section" id="parts" aria-labelledby="parts-title">
    <div class="fp-section-head">
      <h2 class="fp-section-title" id="parts-title">Parts</h2>
      <span class="fp-section-count">3</span>
      <div class="fp-section-end">Newest first</div>
    </div>
    <ul role="list" class="fp-list">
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
    </ul>
  </section>
  <section class="fp-section" id="printing" aria-labelledby="printing-title">
    <div class="fp-section-head">
      <h2 class="fp-section-title" id="printing-title">Before you print</h2>
    </div>
    <div class="fp-prose">
      <p>Print the small test piece first. It takes 20 minutes and shows which size holds your bags without tearing them.</p>
    </div>
  </section>
</div>`,
  },
  {
    name: "With a link to the rest",
    about: "Say what the link leads to. In a narrow place it goes under the title.",
    react: (
      <Section
        id="from-norway"
        title="Wallpapers from Norway"
        count={6}
        end={<a href="#all">See all 42 wallpapers</a>}
      >
        <Prose>
          <p>All taken from the same pier, between October and March.</p>
        </Prose>
      </Section>
    ),
    html: `<section class="fp-section" id="from-norway" aria-labelledby="from-norway-title">
  <div class="fp-section-head">
    <h2 class="fp-section-title" id="from-norway-title">Wallpapers from Norway</h2>
    <span class="fp-section-count">6</span>
    <div class="fp-section-end"><a href="#all">See all 42 wallpapers</a></div>
  </div>
  <div class="fp-prose">
    <p>All taken from the same pier, between October and March.</p>
  </div>
</section>`,
  },
]);
