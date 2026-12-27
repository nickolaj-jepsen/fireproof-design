import { examples } from "../../contract.ts";
import { Pager } from "./pager.tsx";

export default examples([
  {
    name: "Previous and next",
    react: (
      <Pager
        aria-label="Printed parts"
        prev={{ href: "#bag-comb", title: "Bag comb" }}
        next={{ href: "#drawer-divider", title: "Drawer divider" }}
      />
    ),
    html: `<nav class="fp-pager" aria-label="Printed parts">
  <a class="fp-pager-link" rel="prev" href="#bag-comb">
    <span class="fp-pager-label"><span class="fp-icon" data-icon="arrow-left"></span>Previous</span>
    <span class="fp-pager-title">Bag comb</span>
  </a>
  <a class="fp-pager-link" rel="next" href="#drawer-divider">
    <span class="fp-pager-label">Next<span class="fp-icon" data-icon="arrow-right"></span></span>
    <span class="fp-pager-title">Drawer divider</span>
  </a>
</nav>`,
  },
  {
    name: "Long titles",
    about: "Each has half the width. `prevLabel` and `nextLabel` can say what the order is.",
    react: (
      <Pager
        aria-label="Posts"
        prevLabel="Older"
        prev={{ href: "#gears", title: "Printing gears that mesh on the first try" }}
        nextLabel="Newer"
        next={{ href: "#agents", title: "What 6 agents did while I slept, and what I had to undo" }}
      />
    ),
    html: `<nav class="fp-pager" aria-label="Posts">
  <a class="fp-pager-link" rel="prev" href="#gears">
    <span class="fp-pager-label"><span class="fp-icon" data-icon="arrow-left"></span>Older</span>
    <span class="fp-pager-title">Printing gears that mesh on the first try</span>
  </a>
  <a class="fp-pager-link" rel="next" href="#agents">
    <span class="fp-pager-label">Newer<span class="fp-icon" data-icon="arrow-right"></span></span>
    <span class="fp-pager-title">What 6 agents did while I slept, and what I had to undo</span>
  </a>
</nav>`,
  },
  {
    name: "The first page of a series",
    about: "The next page stays on its own side.",
    react: <Pager aria-label="Wallpapers" next={{ href: "#fog", title: "Fog on the fjord" }} />,
    html: `<nav class="fp-pager" aria-label="Wallpapers">
  <a class="fp-pager-link" rel="next" href="#fog">
    <span class="fp-pager-label">Next<span class="fp-icon" data-icon="arrow-right"></span></span>
    <span class="fp-pager-title">Fog on the fjord</span>
  </a>
</nav>`,
  },
]);
