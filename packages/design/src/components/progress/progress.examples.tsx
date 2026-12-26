import { examples } from "../../contract.ts";
import { List, ListEnd, ListRow } from "../list/list.tsx";
import { Progress, ProgressBar } from "./progress.tsx";

export default examples([
  {
    name: "With a count",
    about: "Say it in the unit the work is counted in. The bar is as wide as its place.",
    frame: { "data-place": "narrow" },
    react: <Progress id="render" label="Rendering wallpapers" value={4} max={12} text="4 of 12" />,
    html: `<div class="fp-progress">
  <label for="render">Rendering wallpapers</label>
  <span class="fp-progress-value">4 of 12</span>
  <progress class="fp-progress-bar" id="render" value="4" max="12">4 of 12</progress>
</div>`,
  },
  {
    name: "With a percentage",
    frame: { "data-place": "narrow" },
    react: <Progress id="upload" label="Uploading bag-comb.3mf" value={72} />,
    html: `<div class="fp-progress">
  <label for="upload">Uploading bag-comb.3mf</label>
  <span class="fp-progress-value">72%</span>
  <progress class="fp-progress-bar" id="upload" value="72" max="100">72%</progress>
</div>`,
  },
  {
    name: "How far isn't known",
    about: "No value. The dashes stand still for people who ask for less motion.",
    frame: { "data-place": "narrow" },
    react: <Progress id="slice" label="Slicing the bag comb" />,
    html: `<div class="fp-progress">
  <label for="slice">Slicing the bag comb</label>
  <progress class="fp-progress-bar" id="slice" max="100"></progress>
</div>`,
  },
  {
    name: "In a row",
    about: "The bar alone, named with `aria-label`.",
    react: (
      <List columns="minmax(0, 1fr) 8rem 6ch">
        <ListRow name="Fog on the fjord">
          <ProgressBar value={90} max={100} aria-label="Fog on the fjord" />
          <ListEnd>90%</ListEnd>
        </ListRow>
        <ListRow name="Roofs in rain">
          <ProgressBar value={15} max={100} aria-label="Roofs in rain" />
          <ListEnd>15%</ListEnd>
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list" style="--fp-list-columns:minmax(0, 1fr) 8rem 6ch">
  <li class="fp-list-row">
    <span class="fp-list-name">Fog on the fjord</span>
    <progress class="fp-progress-bar" value="90" max="100" aria-label="Fog on the fjord"></progress>
    <span class="fp-list-end">90%</span>
  </li>
  <li class="fp-list-row">
    <span class="fp-list-name">Roofs in rain</span>
    <progress class="fp-progress-bar" value="15" max="100" aria-label="Roofs in rain"></progress>
    <span class="fp-list-end">15%</span>
  </li>
</ul>`,
  },
]);
