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
import { Gallery, GalleryItem, GallerySet } from "./gallery.tsx";

export default examples([
  {
    name: "Pictures of one part",
    about: "Choose a small picture, or open the large view and use the arrow keys.",
    react: (
      <Gallery aria-label="Pictures of the bag comb">
        <GalleryItem name="Front" caption="The front. Each of the 3 slots has a round end.">
          <img src={partFront} alt="A yellow bar with 3 slots." loading="eager" />
        </GalleryItem>
        <GalleryItem name="Side" caption="The side. The 2 hooks go into the board.">
          <img src={partSide} alt="The bar from its end, with 2 hooks behind it." loading="lazy" />
        </GalleryItem>
        <GalleryItem
          name="With bags"
          caption="In use, with 3 bags. The clip of a bag rests in the round end."
        >
          <img src={partBags} alt="The bar with a bag in each slot." loading="lazy" />
        </GalleryItem>
      </Gallery>
    ),
    html: `<div class="fp-gallery" role="group" aria-label="Pictures of the bag comb" data-fp-gallery>
  <div class="fp-gallery-set">
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partFront}" alt="A yellow bar with 3 slots." loading="eager"></div>
      <div class="fp-gallery-caption">
        <p>The front. Each of the 3 slots has a round end.</p>
        <a class="fp-button" data-variant="underline" href="${partFront}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="bag-comb" value="Front" checked><img src="${partFront}" alt="" loading="lazy"><span>Front</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partSide}" alt="The bar from its end, with 2 hooks behind it." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>The side. The 2 hooks go into the board.</p>
        <a class="fp-button" data-variant="underline" href="${partSide}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="bag-comb" value="Side"><img src="${partSide}" alt="" loading="lazy"><span>Side</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partBags}" alt="The bar with a bag in each slot." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>In use, with 3 bags. The clip of a bag rests in the round end.</p>
        <a class="fp-button" data-variant="underline" href="${partBags}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="bag-comb" value="With bags"><img src="${partBags}" alt="" loading="lazy"><span>With bags</span></label>
    </div>
  </div>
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
      >
        <GallerySet name="Morning">
          <GalleryItem name="Fog">
            <img src={fog} alt="Fog between the hills of a fjord." loading="eager" />
          </GalleryItem>
          <GalleryItem name="Roofs">
            <img src={roofs} alt="Red and brown roofs in the rain." loading="lazy" />
          </GalleryItem>
        </GallerySet>
        <GallerySet name="Night">
          <GalleryItem name="Harbor">
            <img src={harbor} alt="Lights on the water of a harbor." loading="lazy" />
          </GalleryItem>
          <GalleryItem name="Dunes">
            <img src={dunes} alt="Dunes in the last light." loading="lazy" />
          </GalleryItem>
        </GallerySet>
      </Gallery>
    ),
    html: `<div class="fp-gallery" role="group" aria-label="Pictures from the pier" data-fit="cover" data-fp-gallery style="--fp-gallery-ratio:3 / 2">
  <div class="fp-gallery-bar">
    <div class="fp-segmented" role="radiogroup" aria-label="Show">
      <label class="fp-segmented-item"><input type="radio" name="pier" value="Morning" checked>Morning</label>
      <label class="fp-segmented-item"><input type="radio" name="pier" value="Night">Night</label>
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
      <label class="fp-gallery-thumb"><input type="radio" name="pier-morning" value="Fog" checked><img src="${fog}" alt="" loading="lazy"><span>Fog</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${roofs}" alt="Red and brown roofs in the rain." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Roofs</p>
        <a class="fp-button" data-variant="underline" href="${roofs}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="pier-morning" value="Roofs"><img src="${roofs}" alt="" loading="lazy"><span>Roofs</span></label>
    </div>
  </div>
  <div class="fp-gallery-set">
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${harbor}" alt="Lights on the water of a harbor." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Harbor</p>
        <a class="fp-button" data-variant="underline" href="${harbor}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="pier-night" value="Harbor" checked><img src="${harbor}" alt="" loading="lazy"><span>Harbor</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${dunes}" alt="Dunes in the last light." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Dunes</p>
        <a class="fp-button" data-variant="underline" href="${dunes}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Expand</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="pier-night" value="Dunes"><img src="${dunes}" alt="" loading="lazy"><span>Dunes</span></label>
    </div>
  </div>
</div>`,
  },
  {
    name: "In another language",
    about: "The words of the large view come from `words`, and here they are Danish.",
    react: (
      <Gallery
        aria-label="Billeder af posekammen"
        lang="da"
        words={{
          expand: "Vis stort",
          previous: "Forrige billede",
          next: "Næste billede",
          zoom: "Fuld størrelse",
          close: "Luk",
          count: "{n} af {all}",
        }}
      >
        <GalleryItem name="Forfra">
          <img src={partFront} alt="En gul stang med 3 riller." loading="lazy" />
        </GalleryItem>
        <GalleryItem name="Fra siden">
          <img src={partSide} alt="Stangen fra enden, med 2 kroge bagpå." loading="lazy" />
        </GalleryItem>
      </Gallery>
    ),
    html: `<div class="fp-gallery" role="group" aria-label="Billeder af posekammen" lang="da" data-fp-gallery data-fp-gallery-words='{"expand":"Vis stort","previous":"Forrige billede","next":"Næste billede","zoom":"Fuld størrelse","close":"Luk","count":"{n} af {all}"}'>
  <div class="fp-gallery-set">
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partFront}" alt="En gul stang med 3 riller." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Forfra</p>
        <a class="fp-button" data-variant="underline" href="${partFront}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Vis stort</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="posekam" value="Forfra" checked><img src="${partFront}" alt="" loading="lazy"><span>Forfra</span></label>
    </div>
    <div class="fp-gallery-item">
      <div class="fp-gallery-picture"><img src="${partSide}" alt="Stangen fra enden, med 2 kroge bagpå." loading="lazy"></div>
      <div class="fp-gallery-caption">
        <p>Fra siden</p>
        <a class="fp-button" data-variant="underline" href="${partSide}" data-fp-gallery-expand><span class="fp-icon" data-icon="expand"></span>Vis stort</a>
      </div>
      <label class="fp-gallery-thumb"><input type="radio" name="posekam" value="Fra siden"><img src="${partSide}" alt="" loading="lazy"><span>Fra siden</span></label>
    </div>
  </div>
</div>`,
  },
]);
