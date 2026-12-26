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
  <figure class="fp-gallery-item" data-name="Front">
    <div class="fp-gallery-picture"><img src="${partFront}" alt="A yellow bar with 3 slots." loading="eager"></div>
    <figcaption class="fp-gallery-caption"><p>The front. Each of the 3 slots has a round end.</p></figcaption>
  </figure>
  <figure class="fp-gallery-item" data-name="Side">
    <div class="fp-gallery-picture"><img src="${partSide}" alt="The bar from its end, with 2 hooks behind it." loading="lazy"></div>
    <figcaption class="fp-gallery-caption"><p>The side. The 2 hooks go into the board.</p></figcaption>
  </figure>
  <figure class="fp-gallery-item" data-name="With bags">
    <div class="fp-gallery-picture"><img src="${partBags}" alt="The bar with a bag in each slot." loading="lazy"></div>
    <figcaption class="fp-gallery-caption"><p>In use, with 3 bags. The clip of a bag rests in the round end.</p></figcaption>
  </figure>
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
    <button type="button" class="fp-button"><span class="fp-icon" data-icon="download"></span>All of them</button>
  </div>
  <div class="fp-gallery-set" data-name="Morning">
    <figure class="fp-gallery-item" data-name="Fog">
      <div class="fp-gallery-picture"><img src="${fog}" alt="Fog between the hills of a fjord." loading="eager"></div>
      <figcaption class="fp-gallery-caption"><p>Fog</p></figcaption>
    </figure>
    <figure class="fp-gallery-item" data-name="Roofs">
      <div class="fp-gallery-picture"><img src="${roofs}" alt="Red and brown roofs in the rain." loading="lazy"></div>
      <figcaption class="fp-gallery-caption"><p>Roofs</p></figcaption>
    </figure>
  </div>
  <div class="fp-gallery-set" data-name="Night">
    <figure class="fp-gallery-item" data-name="Harbor">
      <div class="fp-gallery-picture"><img src="${harbor}" alt="Lights on the water of a harbor." loading="lazy"></div>
      <figcaption class="fp-gallery-caption"><p>Harbor</p></figcaption>
    </figure>
    <figure class="fp-gallery-item" data-name="Dunes">
      <div class="fp-gallery-picture"><img src="${dunes}" alt="Dunes in the last light." loading="lazy"></div>
      <figcaption class="fp-gallery-caption"><p>Dunes</p></figcaption>
    </figure>
  </div>
</div>`,
  },
]);
