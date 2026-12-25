import { examples } from "../../contract.ts";
import { combBags, combFront, combSide, fog, roofs } from "../plate/pictures.examples.ts";
import { Plate } from "../plate/plate.tsx";
import { Gallery } from "./gallery.tsx";

export default examples([
  {
    name: "Pictures of one part",
    about: "Swipe, scroll, use the arrow keys, or pick a small picture.",
    react: (
      <Gallery
        label="Pictures of the bag comb"
        thumbs={[
          { id: "comb-front", src: combFront, alt: "Front" },
          { id: "comb-side", src: combSide, alt: "Side" },
          { id: "comb-bags", src: combBags, alt: "With bags" },
        ]}
      >
        <Plate
          id="comb-front"
          src={combFront}
          alt=""
          width={900}
          height={600}
          loading="eager"
          caption="The front. Each of the 3 slots has a round end."
        />
        <Plate
          id="comb-side"
          src={combSide}
          alt=""
          width={900}
          height={600}
          caption="The side. The 2 hooks go into the board."
        />
        <Plate
          id="comb-bags"
          src={combBags}
          alt=""
          width={900}
          height={600}
          caption="In use, with 3 bags. The clip of a bag rests in the round end."
        />
      </Gallery>
    ),
    html: `<div class="fp-gallery">
  <div class="fp-gallery-row" role="group" aria-label="Pictures of the bag comb" tabindex="0">
    <figure class="fp-plate" id="comb-front">
      <div class="fp-plate-frame">
        <img src="${combFront}" alt="" width="900" height="600" loading="eager">
      </div>
      <figcaption class="fp-plate-caption">The front. Each of the 3 slots has a round end.</figcaption>
    </figure>
    <figure class="fp-plate" id="comb-side">
      <div class="fp-plate-frame">
        <img src="${combSide}" alt="" width="900" height="600" loading="lazy">
      </div>
      <figcaption class="fp-plate-caption">The side. The 2 hooks go into the board.</figcaption>
    </figure>
    <figure class="fp-plate" id="comb-bags">
      <div class="fp-plate-frame">
        <img src="${combBags}" alt="" width="900" height="600" loading="lazy">
      </div>
      <figcaption class="fp-plate-caption">In use, with 3 bags. The clip of a bag rests in the round end.</figcaption>
    </figure>
  </div>
  <ul role="list" class="fp-gallery-thumbs" data-fp-gallery>
    <li><a class="fp-gallery-thumb" href="#comb-front"><img src="${combFront}" alt="Front" loading="lazy"></a></li>
    <li><a class="fp-gallery-thumb" href="#comb-side"><img src="${combSide}" alt="Side" loading="lazy"></a></li>
    <li><a class="fp-gallery-thumb" href="#comb-bags"><img src="${combBags}" alt="With bags" loading="lazy"></a></li>
  </ul>
</div>`,
  },
  {
    name: "A pair",
    about: "The edge of the next picture is enough, so there are no small ones.",
    react: (
      <Gallery label="Pictures from the same morning">
        <Plate
          src={fog}
          alt="Fog between the hills of a fjord."
          width={900}
          height={600}
          loading="eager"
        />
        <Plate src={roofs} alt="Red and brown roofs in the rain." width={900} height={600} />
      </Gallery>
    ),
    html: `<div class="fp-gallery">
  <div class="fp-gallery-row" role="group" aria-label="Pictures from the same morning" tabindex="0">
    <figure class="fp-plate">
      <div class="fp-plate-frame">
        <img src="${fog}" alt="Fog between the hills of a fjord." width="900" height="600" loading="eager">
      </div>
    </figure>
    <figure class="fp-plate">
      <div class="fp-plate-frame">
        <img src="${roofs}" alt="Red and brown roofs in the rain." width="900" height="600" loading="lazy">
      </div>
    </figure>
  </div>
</div>`,
  },
]);
