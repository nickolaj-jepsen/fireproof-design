import { examples } from "../../contract.ts";
import { combDrawing, dunes, fog, harbor, roofs } from "../plate/pictures.examples.ts";
import { Grid, GridTile } from "./grid.tsx";

export default examples([
  {
    name: "Wallpapers",
    react: (
      <Grid min="14rem">
        <GridTile
          name="Fog on the fjord"
          href="#fog"
          picture={<img src={fog} alt="" loading="lazy" />}
          meta="3840 × 2160"
        />
        <GridTile
          name="Roofs in rain"
          href="#roofs"
          picture={<img src={roofs} alt="" loading="lazy" />}
          meta="5120 × 2880"
        />
        <GridTile
          name="Harbor at night"
          href="#harbor"
          picture={<img src={harbor} alt="" loading="lazy" />}
          meta="3840 × 2160"
        />
        <GridTile
          name="Dunes at noon"
          href="#dunes"
          picture={<img src={dunes} alt="" loading="lazy" />}
          meta="6016 × 3384"
        />
      </Grid>
    ),
    html: `<ul role="list" class="fp-grid" style="--fp-grid-min:14rem">
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${fog}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#fog">Fog on the fjord</a>
    <div class="fp-grid-meta">3840 × 2160</div>
  </li>
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${roofs}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#roofs">Roofs in rain</a>
    <div class="fp-grid-meta">5120 × 2880</div>
  </li>
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${harbor}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#harbor">Harbor at night</a>
    <div class="fp-grid-meta">3840 × 2160</div>
  </li>
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${dunes}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#dunes">Dunes at noon</a>
    <div class="fp-grid-meta">6016 × 3384</div>
  </li>
</ul>`,
  },
  {
    name: "Parts",
    about: "The whole part shows. Each has a sentence, and each fact is in its own element.",
    react: (
      <Grid min="10rem" ratio="4 / 3" fit="contain">
        <GridTile
          name="Bag comb"
          href="#bag-comb"
          picture={<img src={combDrawing} alt="" loading="lazy" />}
          text="Keeps 6 bags apart on a pegboard."
          meta={
            <>
              <span>41 g</span>
              <span>2 h 10 min</span>
            </>
          }
        />
        <GridTile
          name="Cable clip"
          href="#cable-clip"
          picture={
            <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M30.5 24.5h42a16 16 0 0 1 0 32h-42v-8h40a8 8 0 0 0 0-16h-40z" />
            </svg>
          }
          text="Holds one cable to the edge of a desk."
          meta={
            <>
              <span>3 g</span>
              <span>15 min</span>
            </>
          }
        />
      </Grid>
    ),
    html: `<ul role="list" class="fp-grid" data-fit="contain" style="--fp-grid-min:10rem;--fp-grid-ratio:4 / 3">
  <li class="fp-grid-tile">
    <div class="fp-grid-picture"><img src="${combDrawing}" alt="" loading="lazy"></div>
    <a class="fp-grid-name" href="#bag-comb">Bag comb</a>
    <p class="fp-grid-text">Keeps 6 bags apart on a pegboard.</p>
    <div class="fp-grid-meta"><span>41 g</span><span>2 h 10 min</span></div>
  </li>
  <li class="fp-grid-tile">
    <div class="fp-grid-picture">
      <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M30.5 24.5h42a16 16 0 0 1 0 32h-42v-8h40a8 8 0 0 0 0-16h-40z"></path>
      </svg>
    </div>
    <a class="fp-grid-name" href="#cable-clip">Cable clip</a>
    <p class="fp-grid-text">Holds one cable to the edge of a desk.</p>
    <div class="fp-grid-meta"><span>3 g</span><span>15 min</span></div>
  </li>
</ul>`,
  },
]);
