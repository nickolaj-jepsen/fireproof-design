import { examples } from "../../contract.ts";
import { combDrawing, fog, harbor } from "./pictures.examples.ts";
import { Plate } from "./plate.tsx";

export default examples([
  {
    name: "With a caption",
    react: (
      <Plate
        src={fog}
        alt="A dark ridge over a fjord, with fog between the hills."
        width={480}
        height={320}
        caption="Fog on the fjord, before the first ferry."
        credit="Photo: Ida Holm"
      />
    ),
    html: `<figure class="fp-plate">
  <div class="fp-plate-frame">
    <img src="${fog}" alt="A dark ridge over a fjord, with fog between the hills." width="480" height="320" loading="lazy">
  </div>
  <figcaption class="fp-plate-caption">
    Fog on the fjord, before the first ferry. <span class="fp-plate-credit">Photo: Ida Holm</span>
  </figcaption>
</figure>`,
  },
  {
    name: "A link to the full size",
    about: "The whole picture is the link, and its frame gets darker under the pointer.",
    react: (
      <Plate
        href="#harbor-3840"
        src={harbor}
        alt="Harbor at night, full size"
        width={480}
        height={320}
      />
    ),
    html: `<figure class="fp-plate">
  <a class="fp-plate-frame" href="#harbor-3840">
    <img src="${harbor}" alt="Harbor at night, full size" width="480" height="320" loading="lazy">
  </a>
</figure>`,
  },
  {
    name: "Without a background",
    about: "The picture gets a ground, and space around it.",
    react: (
      <Plate
        ground="raised"
        src={combDrawing}
        alt="The bag comb from the front. It has 3 slots."
        width={280}
        height={120}
        caption="The bag comb. Each slot holds one bag by its clip."
      />
    ),
    html: `<figure class="fp-plate" data-ground="raised">
  <div class="fp-plate-frame">
    <img src="${combDrawing}" alt="The bag comb from the front. It has 3 slots." width="280" height="120" loading="lazy">
  </div>
  <figcaption class="fp-plate-caption">The bag comb. Each slot holds one bag by its clip.</figcaption>
</figure>`,
  },
  {
    name: "A drawing on the page",
    about: "An inline SVG with `currentColor` follows the theme.",
    react: (
      <Plate ground="none" caption="Side view. The hooks go into the holes of the board.">
        <svg
          viewBox="0 0 200 80"
          width="200"
          height="80"
          fill="none"
          stroke="currentColor"
          role="img"
          aria-label="A flat plate with 2 hooks on its back."
        >
          <path d="M80.5 8.5h12v63h-12zM92.5 20.5h24v-6h6v12h-30M92.5 56.5h24v-6h6v12h-30" />
        </svg>
      </Plate>
    ),
    html: `<figure class="fp-plate" data-ground="none">
  <div class="fp-plate-frame">
    <svg viewBox="0 0 200 80" width="200" height="80" fill="none" stroke="currentColor" role="img" aria-label="A flat plate with 2 hooks on its back.">
      <path d="M80.5 8.5h12v63h-12zM92.5 20.5h24v-6h6v12h-30M92.5 56.5h24v-6h6v12h-30"></path>
    </svg>
  </div>
  <figcaption class="fp-plate-caption">Side view. The hooks go into the holes of the board.</figcaption>
</figure>`,
  },
]);
