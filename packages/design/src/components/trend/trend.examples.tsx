import { examples } from "../../contract.ts";
import { Fact, Facts } from "../facts/facts.tsx";
import { Prose } from "../prose/prose.tsx";
import { Table } from "../table/table.tsx";
import { Trend } from "./trend.tsx";

export default examples([
  {
    name: "In a sentence",
    about:
      "The words say the same as the drawings, so those are hidden from a screen reader. The `span` keeps a line from ending before the number.",
    react: (
      <Prose>
        <p>
          Since October, fireproof-design went from almost nothing to{" "}
          <span>
            <Trend
              values={[0.4, 0.6, 0.5, 1.1, 1.8, 2.4, 2.2, 3.1, 4.6, 5.2, 7.9, 9.4]}
              aria-hidden
            />{" "}
            9.4
          </span>{" "}
          million tokens a week. The work on small-parts held steady all the time, and took{" "}
          <span>
            <Trend
              values={[3.2, 3.6, 2.9, 3.4, 4.1, 3.8, 3.3, 3.6, 2.7, 2.9, 2.4, 2.6]}
              max={9.4}
              aria-hidden
            />{" "}
            2.6
          </span>{" "}
          million this week.
        </p>
      </Prose>
    ),
    html: `<div class="fp-prose">
  <p>Since October, fireproof-design went from almost nothing to <span><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M4.17 100V93M12.5 100V93M20.83 100V93M29.17 100V88.3M37.5 100V80.85M45.83 100V74.47M54.17 100V76.6M62.5 100V67.02M70.83 100V51.06M79.17 100V44.68M87.5 100V15.96"/><path class="fp-trend-last" d="M95.83 100V0"/></svg> 9.4</span> million tokens a week. The work on small-parts held steady all the time, and took <span><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M4.17 100V65.96M12.5 100V61.7M20.83 100V69.15M29.17 100V63.83M37.5 100V56.38M45.83 100V59.57M54.17 100V64.89M62.5 100V61.7M70.83 100V71.28M79.17 100V69.15M87.5 100V74.47"/><path class="fp-trend-last" d="M95.83 100V72.34"/></svg> 2.6</span> million this week.</p>
</div>`,
  },
  {
    name: "In a table",
    about: "All 4 have the same `max`, so their columns can be compared from one row to the next.",
    react: (
      <Table id="tokens" caption="Tokens a week for 12 weeks, in millions">
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col" data-align="end">
              This week
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">fireproof-design</th>
            <td data-align="end">
              <Trend
                values={[0.4, 0.6, 0.5, 1.1, 1.8, 2.4, 2.2, 3.1, 4.6, 5.2, 7.9, 9.4]}
                max={9.4}
                aria-label="12 weeks, rising"
              />{" "}
              9.4
            </td>
          </tr>
          <tr>
            <th scope="row">small-parts</th>
            <td data-align="end">
              <Trend
                values={[3.2, 3.6, 2.9, 3.4, 4.1, 3.8, 3.3, 3.6, 2.7, 2.9, 2.4, 2.6]}
                max={9.4}
                aria-label="12 weeks, fairly steady"
              />{" "}
              2.6
            </td>
          </tr>
          <tr>
            <th scope="row">errands</th>
            <td data-align="end">
              <Trend
                values={[0.8, 0.9, 1.2, 0.9, 0.7, 1, 5.8, 2.1, 1.2, 1.4, 1.6, 1.5]}
                max={9.4}
                aria-label="12 weeks, steady but for one peak"
              />{" "}
              1.5
            </td>
          </tr>
          <tr>
            <th scope="row">slow-weather</th>
            <td data-align="end">
              <Trend
                values={[1.9, 1.7, 2.1, 1.6, 1.4, 1.5, 1.2, 1.3, 0.9, 1.1, 0.6, 0.7]}
                max={9.4}
                aria-label="12 weeks, falling"
              />{" "}
              0.7
            </td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" role="group" tabindex="0" id="tokens" aria-labelledby="tokens-caption">
  <table>
    <caption id="tokens-caption">Tokens a week for 12 weeks, in millions</caption>
    <thead>
      <tr><th scope="col">Project</th><th scope="col" data-align="end">This week</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">fireproof-design</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="12 weeks, rising"><path d="M4.17 100V93M12.5 100V93M20.83 100V93M29.17 100V88.3M37.5 100V80.85M45.83 100V74.47M54.17 100V76.6M62.5 100V67.02M70.83 100V51.06M79.17 100V44.68M87.5 100V15.96"/><path class="fp-trend-last" d="M95.83 100V0"/></svg> 9.4</td>
      </tr>
      <tr>
        <th scope="row">small-parts</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="12 weeks, fairly steady"><path d="M4.17 100V65.96M12.5 100V61.7M20.83 100V69.15M29.17 100V63.83M37.5 100V56.38M45.83 100V59.57M54.17 100V64.89M62.5 100V61.7M70.83 100V71.28M79.17 100V69.15M87.5 100V74.47"/><path class="fp-trend-last" d="M95.83 100V72.34"/></svg> 2.6</td>
      </tr>
      <tr>
        <th scope="row">errands</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="12 weeks, steady but for one peak"><path d="M4.17 100V91.49M12.5 100V90.43M20.83 100V87.23M29.17 100V90.43M37.5 100V92.55M45.83 100V89.36M54.17 100V38.3M62.5 100V77.66M70.83 100V87.23M79.17 100V85.11M87.5 100V82.98"/><path class="fp-trend-last" d="M95.83 100V84.04"/></svg> 1.5</td>
      </tr>
      <tr>
        <th scope="row">slow-weather</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="12 weeks, falling"><path d="M4.17 100V79.79M12.5 100V81.91M20.83 100V77.66M29.17 100V82.98M37.5 100V85.11M45.83 100V84.04M54.17 100V87.23M62.5 100V86.17M70.83 100V90.43M79.17 100V88.3M87.5 100V93"/><path class="fp-trend-last" d="M95.83 100V92.55"/></svg> 0.7</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "In facts in a rail",
    about:
      "A day without a failed run leaves a gap. The 2 count different things, so each has a scale of its own.",
    frame: { "data-place": "rail" },
    react: (
      <Facts layout="stack">
        <Fact label="Runs a day, for 28 days" mono>
          <Trend
            values={[
              33, 38, 32, 17, 36, 12, 11, 38, 33, 29, 37, 17, 8, 12, 24, 41, 39, 23, 27, 14, 20, 21,
              20, 41, 34, 35, 10, 17,
            ]}
            aria-label="28 days, fewer on weekends"
          />{" "}
          17 today
        </Fact>
        <Fact label="Failed a day" mono>
          <Trend
            values={[
              2, 3, 1, 1, 0, 0, 1, 2, 11, 1, 0, 6, 1, 1, 2, 6, 1, 1, 1, 1, 0, 0, 1, 1, 1, 2, 0, 1,
            ]}
            aria-label="28 days, with a few peaks"
          />{" "}
          1 today
        </Fact>
        <Fact label="Agents" mono>
          4
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" data-layout="stack">
  <div><dt>Runs a day, for 28 days</dt><dd data-mono><svg class="fp-trend" style="--fp-trend-count:28" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="28 days, fewer on weekends"><path d="M1.79 100V19.51M5.36 100V7.32M8.93 100V21.95M12.5 100V58.54M16.07 100V12.2M19.64 100V70.73M23.21 100V73.17M26.79 100V7.32M30.36 100V19.51M33.93 100V29.27M37.5 100V9.76M41.07 100V58.54M44.64 100V80.49M48.21 100V70.73M51.79 100V41.46M55.36 100V0M58.93 100V4.88M62.5 100V43.9M66.07 100V34.15M69.64 100V65.85M73.21 100V51.22M76.79 100V48.78M80.36 100V51.22M83.93 100V0M87.5 100V17.07M91.07 100V14.63M94.64 100V75.61"/><path class="fp-trend-last" d="M98.21 100V58.54"/></svg> 17 today</dd></div>
  <div><dt>Failed a day</dt><dd data-mono><svg class="fp-trend" style="--fp-trend-count:28" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="28 days, with a few peaks"><path d="M1.79 100V81.82M5.36 100V72.73M8.93 100V90.91M12.5 100V90.91M16.07 100V100M19.64 100V100M23.21 100V90.91M26.79 100V81.82M30.36 100V0M33.93 100V90.91M37.5 100V100M41.07 100V45.45M44.64 100V90.91M48.21 100V90.91M51.79 100V81.82M55.36 100V45.45M58.93 100V90.91M62.5 100V90.91M66.07 100V90.91M69.64 100V90.91M73.21 100V100M76.79 100V100M80.36 100V90.91M83.93 100V90.91M87.5 100V90.91M91.07 100V81.82M94.64 100V100"/><path class="fp-trend-last" d="M98.21 100V90.91"/></svg> 1 today</dd></div>
  <div><dt>Agents</dt><dd data-mono>4</dd></div>
</dl>`,
  },
  {
    name: "With a week nobody counted",
    about:
      "It is `null` and leaves a gap, and the caption says why. The numbers differ in length, so the trends have a column of their own.",
    react: (
      <Table id="downloads" caption="Downloads a week. Nobody counted in the week of November 9.">
        <thead>
          <tr>
            <th scope="col">Wallpaper</th>
            <th scope="col" data-align="end">
              12 weeks
            </th>
            <th scope="col" data-align="end">
              This week
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Fog on the fjord</th>
            <td data-align="end">
              <Trend
                values={[310, 420, 380, 560, 610, null, 720, 690, 880, 940, 1120, 1284]}
                max={1284}
                aria-label="Rising, 1 week not counted"
              />
            </td>
            <td data-align="end">1,284</td>
          </tr>
          <tr>
            <th scope="row">Night ferry</th>
            <td data-align="end">
              <Trend
                values={[640, 610, 700, 590, 660, null, 620, 680, 640, 710, 650, 667]}
                max={1284}
                aria-label="Steady, 1 week not counted"
              />
            </td>
            <td data-align="end">667</td>
          </tr>
          <tr>
            <th scope="row">Last light on the dunes</th>
            <td data-align="end">
              <Trend
                values={[410, 360, 330, 300, 240, null, 190, 170, 120, 140, 90, 97]}
                max={1284}
                aria-label="Falling, 1 week not counted"
              />
            </td>
            <td data-align="end">97</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" role="group" tabindex="0" id="downloads" aria-labelledby="downloads-caption">
  <table>
    <caption id="downloads-caption">Downloads a week. Nobody counted in the week of November 9.</caption>
    <thead>
      <tr><th scope="col">Wallpaper</th><th scope="col" data-align="end">12 weeks</th><th scope="col" data-align="end">This week</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Fog on the fjord</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Rising, 1 week not counted"><path d="M4.17 100V75.86M12.5 100V67.29M20.83 100V70.4M29.17 100V56.39M37.5 100V52.49M54.17 100V43.93M62.5 100V46.26M70.83 100V31.46M79.17 100V26.79M87.5 100V12.77"/><path class="fp-trend-last" d="M95.83 100V0"/></svg></td>
        <td data-align="end">1,284</td>
      </tr>
      <tr>
        <th scope="row">Night ferry</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Steady, 1 week not counted"><path d="M4.17 100V50.16M12.5 100V52.49M20.83 100V45.48M29.17 100V54.05M37.5 100V48.6M54.17 100V51.71M62.5 100V47.04M70.83 100V50.16M79.17 100V44.7M87.5 100V49.38"/><path class="fp-trend-last" d="M95.83 100V48.05"/></svg></td>
        <td data-align="end">667</td>
      </tr>
      <tr>
        <th scope="row">Last light on the dunes</th>
        <td data-align="end"><svg class="fp-trend" style="--fp-trend-count:12" viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Falling, 1 week not counted"><path d="M4.17 100V68.07M12.5 100V71.96M20.83 100V74.3M29.17 100V76.64M37.5 100V81.31M54.17 100V85.2M62.5 100V86.76M70.83 100V90.65M79.17 100V89.1M87.5 100V92.99"/><path class="fp-trend-last" d="M95.83 100V92.45"/></svg></td>
        <td data-align="end">97</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
]);
