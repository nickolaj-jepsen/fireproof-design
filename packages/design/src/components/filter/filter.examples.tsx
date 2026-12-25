import { examples } from "../../contract.ts";
import { Details } from "../details/details.tsx";
import { List, ListEnd, ListRow, ListText } from "../list/list.tsx";
import { Section } from "../section/section.tsx";
import { Filter, FilterNone } from "./filter.tsx";

export default examples([
  {
    name: "Above a list",
    about: "`data-fp-filter-words` adds what people may look for and the row doesn't say.",
    react: (
      <>
        <Filter list="parts" things="parts" />
        <List id="parts">
          <ListRow name="Bag comb" href="#bag-comb" data-fp-filter-words="holder kitchen">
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
          <ListRow name="Magnet puck" href="#magnet-puck">
            <ListText>Holds tools on a steel panel</ListText>
            <ListEnd>2026-06-02</ListEnd>
          </ListRow>
        </List>
      </>
    ),
    html: `<div class="fp-filter" data-fp-script>
  <div class="fp-filter-field">
    <span class="fp-icon" data-icon="search"></span>
    <input class="fp-input" type="search" aria-label="Search parts" placeholder="Search parts" autocomplete="off" data-fp-filter="parts">
    <button type="button" class="fp-filter-clear" title="Clear" data-fp-filter-clear><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Clear</span></button>
  </div>
  <span class="fp-filter-count" data-fp-filter-count></span>
  <p class="fp-filter-none" data-fp-filter-none hidden>No parts match “<span data-fp-filter-term></span>”. <button type="button" class="fp-button" data-variant="underline" data-fp-filter-clear>Clear the search</button></p>
</div>
<ul role="list" class="fp-list" id="parts">
  <li class="fp-list-row" data-fp-filter-words="holder kitchen">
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
  <li class="fp-list-row">
    <a class="fp-list-name" href="#magnet-puck">Magnet puck</a>
    <span class="fp-list-text">Holds tools on a steel panel</span>
    <span class="fp-list-end">2026-06-02</span>
  </li>
</ul>`,
  },
  {
    name: "Nothing matches",
    about:
      "It repeats the search, so a typing mistake is easy to see. The message stands where the list was.",
    react: (
      <>
        <Filter list="wallpapers" things="wallpapers" defaultValue="fjrod" />
        <List id="wallpapers" columns="minmax(0, 1fr) auto">
          <ListRow name="Fog on the fjord" href="#fog">
            <ListEnd>2026-11-02</ListEnd>
          </ListRow>
          <ListRow name="Roofs in rain" href="#roofs">
            <ListEnd>2026-10-21</ListEnd>
          </ListRow>
        </List>
      </>
    ),
    html: `<div class="fp-filter" data-fp-script>
  <div class="fp-filter-field">
    <span class="fp-icon" data-icon="search"></span>
    <input class="fp-input" type="search" value="fjrod" aria-label="Search wallpapers" placeholder="Search wallpapers" autocomplete="off" data-fp-filter="wallpapers">
    <button type="button" class="fp-filter-clear" title="Clear" data-fp-filter-clear><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Clear</span></button>
  </div>
  <span class="fp-filter-count" data-fp-filter-count></span>
  <p class="fp-filter-none" data-fp-filter-none hidden>No wallpapers match “<span data-fp-filter-term></span>”. <button type="button" class="fp-button" data-variant="underline" data-fp-filter-clear>Clear the search</button></p>
</div>
<ul role="list" class="fp-list" id="wallpapers" style="--fp-list-columns:minmax(0, 1fr) auto">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#fog">Fog on the fjord</a>
    <span class="fp-list-end">2026-11-02</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#roofs">Roofs in rain</a>
    <span class="fp-list-end">2026-10-21</span>
  </li>
</ul>`,
  },
  {
    name: "Groups, a key and the address",
    about:
      "Each item is marked, and a group without a match is hidden. The key `/` goes to the field, and the search is kept in the address as `?q=`.",
    react: (
      <>
        <Filter list="plugins" things="plugins" slash url="q" />
        <div id="plugins">
          <Details summary="Writing" open>
            <List columns="minmax(0, 1fr)">
              <ListRow name="spellfix" code data-fp-filter-item="" />
              <ListRow name="docfix" code data-fp-filter-item="" />
            </List>
          </Details>
          <Details summary="Reading">
            <List columns="minmax(0, 1fr)">
              <ListRow name="image-preview" code data-fp-filter-item="" />
              <ListRow name="footer" code data-fp-filter-item="" />
            </List>
          </Details>
        </div>
      </>
    ),
    html: `<div class="fp-filter" data-fp-script>
  <div class="fp-filter-field">
    <span class="fp-icon" data-icon="search"></span>
    <input class="fp-input" type="search" aria-label="Search plugins" placeholder="Search plugins" autocomplete="off" aria-keyshortcuts="/" data-fp-filter="plugins" data-fp-filter-url="q">
    <kbd class="fp-filter-key" aria-hidden="true">/</kbd>
    <button type="button" class="fp-filter-clear" title="Clear" data-fp-filter-clear><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Clear</span></button>
  </div>
  <span class="fp-filter-count" data-fp-filter-count></span>
  <p class="fp-filter-none" data-fp-filter-none hidden>No plugins match “<span data-fp-filter-term></span>”. <button type="button" class="fp-button" data-variant="underline" data-fp-filter-clear>Clear the search</button></p>
</div>
<div id="plugins">
  <details class="fp-details" open>
    <summary class="fp-details-summary">Writing</summary>
    <div class="fp-details-body">
      <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr)">
        <li class="fp-list-row" data-fp-filter-item><code class="fp-list-name">spellfix</code></li>
        <li class="fp-list-row" data-fp-filter-item><code class="fp-list-name">docfix</code></li>
      </ul>
    </div>
  </details>
  <details class="fp-details">
    <summary class="fp-details-summary">Reading</summary>
    <div class="fp-details-body">
      <ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr)">
        <li class="fp-list-row" data-fp-filter-item><code class="fp-list-name">image-preview</code></li>
        <li class="fp-list-row" data-fp-filter-item><code class="fp-list-name">footer</code></li>
      </ul>
    </div>
  </details>
</div>`,
  },
  {
    name: "In the head of a section",
    about: "What it says when nothing matches goes after the list, and takes its place.",
    react: (
      <Section
        id="gallery"
        title="Wallpapers"
        count={3}
        end={<Filter list="gallery-list" things="wallpapers" none={false} defaultValue="harbor" />}
      >
        <List id="gallery-list" columns="minmax(0, 1fr) auto">
          <ListRow name="Fog on the fjord" href="#fog-2">
            <ListEnd>2026-11-02</ListEnd>
          </ListRow>
          <ListRow name="Roofs in rain" href="#roofs-2">
            <ListEnd>2026-10-21</ListEnd>
          </ListRow>
          <ListRow name="First snow" href="#snow">
            <ListEnd>2026-10-02</ListEnd>
          </ListRow>
        </List>
        <FilterNone things="wallpapers" />
      </Section>
    ),
    html: `<section class="fp-section" id="gallery" aria-labelledby="gallery-title">
  <div class="fp-section-head">
    <h2 class="fp-section-title" id="gallery-title">Wallpapers</h2>
    <span class="fp-section-count">3</span>
    <div class="fp-section-end">
      <div class="fp-filter" data-fp-script>
        <div class="fp-filter-field">
          <span class="fp-icon" data-icon="search"></span>
          <input class="fp-input" type="search" value="harbor" aria-label="Search wallpapers" placeholder="Search wallpapers" autocomplete="off" data-fp-filter="gallery-list">
          <button type="button" class="fp-filter-clear" title="Clear" data-fp-filter-clear><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Clear</span></button>
        </div>
        <span class="fp-filter-count" data-fp-filter-count></span>
      </div>
    </div>
  </div>
  <ul role="list" class="fp-list" id="gallery-list" style="--fp-list-columns:minmax(0, 1fr) auto">
    <li class="fp-list-row">
      <a class="fp-list-name" href="#fog-2">Fog on the fjord</a>
      <span class="fp-list-end">2026-11-02</span>
    </li>
    <li class="fp-list-row">
      <a class="fp-list-name" href="#roofs-2">Roofs in rain</a>
      <span class="fp-list-end">2026-10-21</span>
    </li>
    <li class="fp-list-row">
      <a class="fp-list-name" href="#snow">First snow</a>
      <span class="fp-list-end">2026-10-02</span>
    </li>
  </ul>
  <p class="fp-filter-none" data-fp-filter-none hidden>No wallpapers match “<span data-fp-filter-term></span>”. <button type="button" class="fp-button" data-variant="underline" data-fp-filter-clear>Clear the search</button></p>
</section>`,
  },
]);
