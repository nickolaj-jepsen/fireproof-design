import { examples } from "../../contract.ts";
import { Link } from "./link.tsx";

const column = { maxWidth: "24rem" } as const;
const columnHtml = 'style="max-width:24rem"';

export default examples([
  {
    name: "In a sentence",
    about: "The words around it say where it goes.",
    react: (
      <p style={column}>
        Print the <Link href="#coupon">test piece with 3 throats</Link> first, and set the neck to
        the one that holds your bags.
      </p>
    ),
    html: `<p ${columnHtml}>
  Print the <a class="fp-link" href="#coupon">test piece with 3 throats</a> first, and set the neck to the one that holds your bags.
</p>`,
  },
  {
    name: "To another site",
    about: "The icon stays with the last word when the line breaks.",
    react: (
      <p style={column}>
        The parts are written in{" "}
        <Link href="https://openscad.org" external>
          OpenSCAD
        </Link>
        , and the pictures are drawn with{" "}
        <Link href="https://www.blender.org/features/rendering" external>
          the Cycles renderer in Blender
        </Link>
        .
      </p>
    ),
    html: `<p ${columnHtml}>
  The parts are written in <a class="fp-link" href="https://openscad.org" rel="external">OpenSCAD<span class="fp-visually-hidden">, external site</span></a>, and the pictures are drawn with <a class="fp-link" href="https://www.blender.org/features/rendering" rel="external">the Cycles renderer in Blender<span class="fp-visually-hidden">, external site</span></a>.
</p>`,
  },
  {
    name: "In a list of links",
    about: "Quiet, because a list of links already looks like one.",
    react: (
      <ul role="list">
        <li>
          <Link variant="quiet" href="#wallpapers">
            Wallpapers
          </Link>
        </li>
        <li>
          <Link variant="quiet" href="#parts">
            Printed parts
          </Link>
        </li>
        <li>
          <Link variant="quiet" href="https://github.com" external>
            Source on GitHub
          </Link>
        </li>
      </ul>
    ),
    html: `<ul role="list">
  <li><a class="fp-link" data-variant="quiet" href="#wallpapers">Wallpapers</a></li>
  <li><a class="fp-link" data-variant="quiet" href="#parts">Printed parts</a></li>
  <li><a class="fp-link" data-variant="quiet" href="https://github.com" rel="external">Source on GitHub<span class="fp-visually-hidden">, external site</span></a></li>
</ul>`,
  },
]);
