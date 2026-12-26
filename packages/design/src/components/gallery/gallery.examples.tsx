import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import {
  dunes,
  fog,
  harbor,
  partBags,
  partFront,
  partSide,
  roofs,
} from "../plate/pictures.examples.ts";
import { Gallery } from "./gallery.tsx";

export default examples([
  {
    name: "Pictures of one part",
    about: "Choose a small picture, or open the large view and use the arrow keys.",
    react: (
      <Gallery
        aria-label="Pictures of the bag comb"
        pictures={[
          {
            name: "Front",
            src: partFront,
            alt: "A yellow bar with 3 slots.",
            caption: "The front. Each of the 3 slots has a round end.",
          },
          {
            name: "Side",
            src: partSide,
            alt: "The bar from its end, with 2 hooks behind it.",
            caption: "The side. The 2 hooks go into the board.",
          },
          {
            name: "With bags",
            src: partBags,
            alt: "The bar with a bag in each slot.",
            caption: "In use, with 3 bags. The clip of a bag rests in the round end.",
          },
        ]}
      />
    ),
    html: `<div class="fp-gallery" role="group" aria-label="Pictures of the bag comb" data-fp-gallery>
  <div class="fp-gallery-set">
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partFront}" alt="A yellow bar with 3 slots." loading="eager"></div>
      <div class="fp-gallery-caption">
        <p>The front. Each of the 3 slots has a round end.</p>
        <a class="fp-button" data-variant="underline" href="${partFront}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="comb" value="Front" checked><img src="${partFront}" alt="" loading="lazy"><span>Front</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partSide}" alt="The bar from its end, with 2 hooks behind it." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>The side. The 2 hooks go into the board.</p>
        <a class="fp-button" data-variant="underline" href="${partSide}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="comb" value="Side"><img src="${partSide}" alt="" loading="lazy"><span>Side</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partBags}" alt="The bar with a bag in each slot." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>In use, with 3 bags. The clip of a bag rests in the round end.</p>
        <a class="fp-button" data-variant="underline" href="${partBags}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="comb" value="With bags"><img src="${partBags}" alt="" loading="lazy"><span>With bags</span></label>
    </div>
  </div>
  <dialog class="fp-gallery-view" aria-label="Pictures of the bag comb">
    <div class="fp-gallery-head">
      <p></p>
      <p class="fp-gallery-count" data-fp-gallery-count></p>
      <button type="button" class="fp-button" data-variant="icon" title="Full size" aria-pressed="false" data-fp-gallery-zoom><span class="fp-icon" data-icon="zoom"></span><span class="fp-visually-hidden">Full size</span></button>
      <button type="button" class="fp-button" data-variant="icon" title="Previous picture" data-fp-gallery-step="-1"><span class="fp-icon" data-icon="arrow-left"></span><span class="fp-visually-hidden">Previous picture</span></button>
      <button type="button" class="fp-button" data-variant="icon" title="Next picture" data-fp-gallery-step="1"><span class="fp-icon" data-icon="arrow-right"></span><span class="fp-visually-hidden">Next picture</span></button>
      <form method="dialog"><button type="submit" class="fp-button" data-variant="icon" title="Close"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button></form>
    </div>
    <div class="fp-gallery-large"><img alt=""></div>
  </dialog>
</div>`,
  },
  {
    name: "Photos in 2 sets",
    about: "Photos can fill their place. The small ones then have the shape of the photos.",
    react: (
      <Gallery
        aria-label="Pictures from the pier"
        fit="cover"
        ratio="3 / 2"
        actions={<Button icon="download">All of them</Button>}
        sets={[
          {
            name: "Morning",
            pictures: [
              { name: "Fog", src: fog, alt: "Fog between the hills of a fjord." },
              { name: "Roofs", src: roofs, alt: "Red and brown roofs in the rain." },
            ],
          },
          {
            name: "Night",
            pictures: [
              { name: "Harbor", src: harbor, alt: "Lights on the water of a harbor." },
              { name: "Dunes", src: dunes, alt: "Dunes in the last light." },
            ],
          },
        ]}
      />
    ),
    html: `<div class="fp-gallery" role="group" aria-label="Pictures from the pier" data-fit="cover" data-fp-gallery style="--fp-gallery-ratio:3 / 2">
  <div class="fp-gallery-bar">
    <div class="fp-segmented" role="radiogroup" aria-label="Show">
      <label class="fp-segmented-item"><input type="radio" name="weather" value="Morning" checked>Morning</label>
      <label class="fp-segmented-item"><input type="radio" name="weather" value="Night">Night</label>
    </div>
    <button type="button" class="fp-button"><span class="fp-icon" data-icon="download"></span>All of them</button>
  </div>
  <div class="fp-gallery-set">
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${fog}" alt="Fog between the hills of a fjord." loading="eager"></div>
      <div class="fp-gallery-caption">
        <p>Fog</p>
        <a class="fp-button" data-variant="underline" href="${fog}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="weather-morning" value="Fog" checked><img src="${fog}" alt="" loading="lazy"><span>Fog</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${roofs}" alt="Red and brown roofs in the rain." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Roofs</p>
        <a class="fp-button" data-variant="underline" href="${roofs}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="weather-morning" value="Roofs"><img src="${roofs}" alt="" loading="lazy"><span>Roofs</span></label>
    </div>
  </div>
  <div class="fp-gallery-set">
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${harbor}" alt="Lights on the water of a harbor." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Harbor</p>
        <a class="fp-button" data-variant="underline" href="${harbor}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="weather-night" value="Harbor" checked><img src="${harbor}" alt="" loading="lazy"><span>Harbor</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${dunes}" alt="Dunes in the last light." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Dunes</p>
        <a class="fp-button" data-variant="underline" href="${dunes}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="weather-night" value="Dunes"><img src="${dunes}" alt="" loading="lazy"><span>Dunes</span></label>
    </div>
  </div>
  <dialog class="fp-gallery-view" aria-label="Pictures from the pier">
    <div class="fp-gallery-head">
      <p></p>
      <p class="fp-gallery-count" data-fp-gallery-count></p>
      <button type="button" class="fp-button" data-variant="icon" title="Full size" aria-pressed="false" data-fp-gallery-zoom><span class="fp-icon" data-icon="zoom"></span><span class="fp-visually-hidden">Full size</span></button>
      <button type="button" class="fp-button" data-variant="icon" title="Previous picture" data-fp-gallery-step="-1"><span class="fp-icon" data-icon="arrow-left"></span><span class="fp-visually-hidden">Previous picture</span></button>
      <button type="button" class="fp-button" data-variant="icon" title="Next picture" data-fp-gallery-step="1"><span class="fp-icon" data-icon="arrow-right"></span><span class="fp-visually-hidden">Next picture</span></button>
      <form method="dialog"><button type="submit" class="fp-button" data-variant="icon" title="Close"><span class="fp-icon" data-icon="close"></span><span class="fp-visually-hidden">Close</span></button></form>
    </div>
    <div class="fp-gallery-large"><img alt=""></div>
  </dialog>
</div>`,
  },
]);
