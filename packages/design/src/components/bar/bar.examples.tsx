import { examples } from "../../contract.ts";
import { List, ListRow } from "../list/list.tsx";
import { Table } from "../table/table.tsx";
import { Bar } from "./bar.tsx";

export default examples([
  {
    name: "In a list",
    about:
      "The number stands in the row, and the bar on the line under it. The first row has the highest one, so its bar is as wide as the list.",
    react: (
      <List>
        <ListRow name="Fog on the fjord" href="#fog-on-the-fjord" end="1,284">
          <Bar value={1284} max={1284} />
        </ListRow>
        <ListRow name="Night ferry" href="#night-ferry" end="967">
          <Bar value={967} max={1284} />
        </ListRow>
        <ListRow name="First snow" href="#first-snow" end="803">
          <Bar value={803} max={1284} />
        </ListRow>
        <ListRow name="Harbor in March" href="#harbor-in-march" end="412">
          <Bar value={412} max={1284} />
        </ListRow>
        <ListRow name="Last light on the dunes" href="#last-light-on-the-dunes" end="97">
          <Bar value={97} max={1284} />
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#fog-on-the-fjord">Fog on the fjord</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:1284;--fp-bar-max:1284"></span>
    <span class="fp-list-end">1,284</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#night-ferry">Night ferry</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:967;--fp-bar-max:1284"></span>
    <span class="fp-list-end">967</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#first-snow">First snow</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:803;--fp-bar-max:1284"></span>
    <span class="fp-list-end">803</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#harbor-in-march">Harbor in March</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:412;--fp-bar-max:1284"></span>
    <span class="fp-list-end">412</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#last-light-on-the-dunes">Last light on the dunes</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:97;--fp-bar-max:1284"></span>
    <span class="fp-list-end">97</span>
  </li>
</ul>`,
  },
  {
    name: "This month and the month before",
    about:
      "The bar is this month, and the mark is the month before. In the first row it went up, so the bar has passed the mark. “First snow” is new, and has no mark.",
    react: (
      <Table
        id="months"
        caption="Downloads of each wallpaper. The bar is December, and the mark is November."
      >
        <thead>
          <tr>
            <th scope="col">Wallpaper</th>
            <th scope="col" data-align="end">
              November
            </th>
            <th scope="col" data-align="end">
              December
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              Fog on the fjord
              <Bar value={1284} max={1284} before={912} />
            </th>
            <td data-align="end">912</td>
            <td data-align="end">1,284</td>
          </tr>
          <tr>
            <th scope="row">
              Night ferry
              <Bar value={967} max={1284} before={1150} />
            </th>
            <td data-align="end">1,150</td>
            <td data-align="end">967</td>
          </tr>
          <tr>
            <th scope="row">
              First snow
              <Bar value={803} max={1284} />
            </th>
            <td data-align="end">None</td>
            <td data-align="end">803</td>
          </tr>
          <tr>
            <th scope="row">
              Harbor in March
              <Bar value={412} max={1284} before={655} />
            </th>
            <td data-align="end">655</td>
            <td data-align="end">412</td>
          </tr>
          <tr>
            <th scope="row">
              Last light on the dunes
              <Bar value={97} max={1284} before={388} />
            </th>
            <td data-align="end">388</td>
            <td data-align="end">97</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" id="months" role="group" tabindex="0" aria-labelledby="months-caption">
  <table>
    <caption id="months-caption">Downloads of each wallpaper. The bar is December, and the mark is November.</caption>
    <thead>
      <tr><th scope="col">Wallpaper</th><th scope="col" data-align="end">November</th><th scope="col" data-align="end">December</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Fog on the fjord<span class="fp-bar" aria-hidden="true" style="--fp-bar-value:1284;--fp-bar-max:1284;--fp-bar-before:912"></span></th>
        <td data-align="end">912</td>
        <td data-align="end">1,284</td>
      </tr>
      <tr>
        <th scope="row">Night ferry<span class="fp-bar" aria-hidden="true" style="--fp-bar-value:967;--fp-bar-max:1284;--fp-bar-before:1150"></span></th>
        <td data-align="end">1,150</td>
        <td data-align="end">967</td>
      </tr>
      <tr>
        <th scope="row">First snow<span class="fp-bar" aria-hidden="true" style="--fp-bar-value:803;--fp-bar-max:1284"></span></th>
        <td data-align="end">None</td>
        <td data-align="end">803</td>
      </tr>
      <tr>
        <th scope="row">Harbor in March<span class="fp-bar" aria-hidden="true" style="--fp-bar-value:412;--fp-bar-max:1284;--fp-bar-before:655"></span></th>
        <td data-align="end">655</td>
        <td data-align="end">412</td>
      </tr>
      <tr>
        <th scope="row">Last light on the dunes<span class="fp-bar" aria-hidden="true" style="--fp-bar-value:97;--fp-bar-max:1284;--fp-bar-before:388"></span></th>
        <td data-align="end">388</td>
        <td data-align="end">97</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "Rows that go somewhere",
    about: "The link still makes the whole row the target. The bar of the current row is in ink.",
    react: (
      <Table id="projects" caption="Tokens this week, in millions">
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col" data-align="end">
              Runs
            </th>
            <th scope="col" data-align="end">
              Tokens
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href="#fireproof-design">fireproof-design</a>
              <Bar value={9.4} max={9.4} />
            </th>
            <td data-align="end">104</td>
            <td data-align="end">9.4</td>
          </tr>
          <tr aria-current="true">
            <th scope="row">
              <a href="#small-parts">small-parts</a>
              <Bar value={2.6} max={9.4} />
            </th>
            <td data-align="end">35</td>
            <td data-align="end">2.6</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="#errands">errands</a>
              <Bar value={1.5} max={9.4} />
            </th>
            <td data-align="end">28</td>
            <td data-align="end">1.5</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="#slow-weather">slow-weather</a>
              <Bar value={0.7} max={9.4} />
            </th>
            <td data-align="end">11</td>
            <td data-align="end">0.7</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" id="projects" role="group" tabindex="0" aria-labelledby="projects-caption">
  <table>
    <caption id="projects-caption">Tokens this week, in millions</caption>
    <thead>
      <tr><th scope="col">Project</th><th scope="col" data-align="end">Runs</th><th scope="col" data-align="end">Tokens</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><a href="#fireproof-design">fireproof-design</a><span class="fp-bar" aria-hidden="true" style="--fp-bar-value:9.4;--fp-bar-max:9.4"></span></th>
        <td data-align="end">104</td>
        <td data-align="end">9.4</td>
      </tr>
      <tr aria-current="true">
        <th scope="row"><a href="#small-parts">small-parts</a><span class="fp-bar" aria-hidden="true" style="--fp-bar-value:2.6;--fp-bar-max:9.4"></span></th>
        <td data-align="end">35</td>
        <td data-align="end">2.6</td>
      </tr>
      <tr>
        <th scope="row"><a href="#errands">errands</a><span class="fp-bar" aria-hidden="true" style="--fp-bar-value:1.5;--fp-bar-max:9.4"></span></th>
        <td data-align="end">28</td>
        <td data-align="end">1.5</td>
      </tr>
      <tr>
        <th scope="row"><a href="#slow-weather">slow-weather</a><span class="fp-bar" aria-hidden="true" style="--fp-bar-value:0.7;--fp-bar-max:9.4"></span></th>
        <td data-align="end">11</td>
        <td data-align="end">0.7</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "In a rail, in compact",
    about: "What fills the disk, in GB, beside the part that is open.",
    frame: { "data-place": "rail", "data-density": "compact" },
    react: (
      <List>
        <ListRow name="Pictures" href="#pictures" end="742">
          <Bar value={742} max={742} />
        </ListRow>
        <ListRow name="Print previews" href="#print-previews" current end="431">
          <Bar value={431} max={742} />
        </ListRow>
        <ListRow name="Builds" href="#builds" end="268">
          <Bar value={268} max={742} />
        </ListRow>
        <ListRow name="Models" href="#models" end="121">
          <Bar value={121} max={742} />
        </ListRow>
        <ListRow name="Everything else" href="#everything-else" end="78">
          <Bar value={78} max={742} />
        </ListRow>
      </List>
    ),
    html: `<ul role="list" class="fp-list">
  <li class="fp-list-row">
    <a class="fp-list-name" href="#pictures">Pictures</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:742;--fp-bar-max:742"></span>
    <span class="fp-list-end">742</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#print-previews" aria-current="true">Print previews</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:431;--fp-bar-max:742"></span>
    <span class="fp-list-end">431</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#builds">Builds</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:268;--fp-bar-max:742"></span>
    <span class="fp-list-end">268</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#models">Models</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:121;--fp-bar-max:742"></span>
    <span class="fp-list-end">121</span>
  </li>
  <li class="fp-list-row">
    <a class="fp-list-name" href="#everything-else">Everything else</a>
    <span class="fp-bar" aria-hidden="true" style="--fp-bar-value:78;--fp-bar-max:742"></span>
    <span class="fp-list-end">78</span>
  </li>
</ul>`,
  },
]);
