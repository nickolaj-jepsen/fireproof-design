import { examples } from "../../contract.ts";
import { Breadcrumb, Breadcrumbs } from "./breadcrumbs.tsx";

export default examples([
  {
    name: "Above a title",
    about: "The title right under it says which page this is, so the trail stops one step above.",
    react: (
      <Breadcrumbs>
        <Breadcrumb href="#parts">Parts</Breadcrumb>
        <Breadcrumb href="#workshop">Workshop</Breadcrumb>
      </Breadcrumbs>
    ),
    html: `<nav class="fp-breadcrumbs" aria-label="Breadcrumbs">
  <ol role="list">
    <li><a href="#parts">Parts</a></li>
    <li><a href="#workshop">Workshop</a></li>
  </ol>
</nav>`,
  },
  {
    name: "With the current page",
    about: "Where the title is somewhere else, the last step is the page itself.",
    react: (
      <Breadcrumbs aria-label="Where you are">
        <Breadcrumb href="#wallpapers">Wallpapers</Breadcrumb>
        <Breadcrumb href="#norway">Norway</Breadcrumb>
        <Breadcrumb>Fog on the fjord</Breadcrumb>
      </Breadcrumbs>
    ),
    html: `<nav class="fp-breadcrumbs" aria-label="Where you are">
  <ol role="list">
    <li><a href="#wallpapers">Wallpapers</a></li>
    <li><a href="#norway">Norway</a></li>
    <li><span aria-current="page">Fog on the fjord</span></li>
  </ol>
</nav>`,
  },
]);
