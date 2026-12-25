import { examples } from "../../contract.ts";
import { State } from "../state/state.tsx";
import { Table } from "./table.tsx";

export default examples([
  {
    name: "Text and numbers",
    about: "Numbers line up on their last digit, and so does the word above them.",
    react: (
      <Table id="exports" caption="Fog on the fjord, in every size">
        <thead>
          <tr>
            <th scope="col">Size</th>
            <th scope="col">For</th>
            <th scope="col" data-align="end">
              Pixels
            </th>
            <th scope="col" data-align="end">
              File
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">4K</th>
            <td>A monitor or a TV</td>
            <td data-align="end">3840 × 2160</td>
            <td data-align="end">9.4 MB</td>
          </tr>
          <tr>
            <th scope="row">Laptop</th>
            <td>A screen up to 16 inches</td>
            <td data-align="end">2880 × 1800</td>
            <td data-align="end">6.1 MB</td>
          </tr>
          <tr>
            <th scope="row">Phone</th>
            <td>A lock screen</td>
            <td data-align="end">1440 × 3120</td>
            <td data-align="end">980 kB</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" id="exports" role="group" tabindex="0" aria-labelledby="exports-caption">
  <table>
    <caption id="exports-caption">Fog on the fjord, in every size</caption>
    <thead>
      <tr><th scope="col">Size</th><th scope="col">For</th><th scope="col" data-align="end">Pixels</th><th scope="col" data-align="end">File</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row">4K</th><td>A monitor or a TV</td><td data-align="end">3840 × 2160</td><td data-align="end">9.4 MB</td></tr>
      <tr><th scope="row">Laptop</th><td>A screen up to 16 inches</td><td data-align="end">2880 × 1800</td><td data-align="end">6.1 MB</td></tr>
      <tr><th scope="row">Phone</th><td>A lock screen</td><td data-align="end">1440 × 3120</td><td data-align="end">980 kB</td></tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "Rows that go somewhere",
    about:
      "The link is the first cell, and the whole row is the target. One row is the current one.",
    react: (
      <Table id="runs" caption="Runs of the nightly backup" minWidth="32rem">
        <thead>
          <tr>
            <th scope="col">Run</th>
            <th scope="col">Result</th>
            <th scope="col">Started by</th>
            <th scope="col" data-align="end">
              Time
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href="#run-214">214</a>
            </th>
            <td>
              <State state="running">In progress</State>
            </td>
            <td>Schedule</td>
            <td data-align="end">2 min</td>
          </tr>
          <tr aria-current="true">
            <th scope="row">
              <a href="#run-213">213</a>
            </th>
            <td>
              <State state="failed">Failed</State>
            </td>
            <td>Schedule</td>
            <td data-align="end">14 min</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="#run-212">212</a>
            </th>
            <td>
              <State state="done">Done</State>
            </td>
            <td>By hand</td>
            <td data-align="end">11 min</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" id="runs" role="group" tabindex="0" aria-labelledby="runs-caption" style="--fp-table-min:32rem">
  <table>
    <caption id="runs-caption">Runs of the nightly backup</caption>
    <thead>
      <tr><th scope="col">Run</th><th scope="col">Result</th><th scope="col">Started by</th><th scope="col" data-align="end">Time</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><a href="#run-214">214</a></th>
        <td><span class="fp-state" data-state="running">In progress</span></td>
        <td>Schedule</td>
        <td data-align="end">2 min</td>
      </tr>
      <tr aria-current="true">
        <th scope="row"><a href="#run-213">213</a></th>
        <td><span class="fp-state" data-state="failed">Failed</span></td>
        <td>Schedule</td>
        <td data-align="end">14 min</td>
      </tr>
      <tr>
        <th scope="row"><a href="#run-212">212</a></th>
        <td><span class="fp-state" data-state="done">Done</span></td>
        <td>By hand</td>
        <td data-align="end">11 min</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "Groups under a heading",
    about:
      "A heading already names this table, so it has no caption. Each group has a body of its own.",
    react: (
      <section>
        <h3
          id="parameters"
          style={{
            color: "var(--fp-text-strong)",
            fontSize: "var(--fp-size-h3)",
            fontWeight: "var(--fp-weight-strong)",
          }}
        >
          Parameters
        </h3>
        <Table aria-labelledby="parameters" minWidth="34rem">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col" data-align="end">
                Default
              </th>
              <th scope="col">What it sets</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="rowgroup" colSpan={3}>
                The strip
              </th>
            </tr>
            <tr>
              <th scope="row">
                <code>slots</code>
              </th>
              <td data-align="end">6</td>
              <td>How many bags it holds</td>
            </tr>
            <tr>
              <th scope="row">
                <code>tilt</code>
              </th>
              <td data-align="end">12°</td>
              <td>
                How far the slots lean back, so that a bag can't slide out when the door slams
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr>
              <th scope="rowgroup" colSpan={3}>
                The throat
              </th>
            </tr>
            <tr>
              <th scope="row">
                <code>neck</code>
              </th>
              <td data-align="end">4.0 mm</td>
              <td>The narrowest gap a bag goes through</td>
            </tr>
          </tbody>
        </Table>
      </section>
    ),
    html: `<section>
  <h3 id="parameters" style="color:var(--fp-text-strong);font-size:var(--fp-size-h3);font-weight:var(--fp-weight-strong)">Parameters</h3>
  <div class="fp-table" role="group" tabindex="0" aria-labelledby="parameters" style="--fp-table-min:34rem">
    <table>
      <thead>
        <tr><th scope="col">Name</th><th scope="col" data-align="end">Default</th><th scope="col">What it sets</th></tr>
      </thead>
      <tbody>
        <tr><th scope="rowgroup" colspan="3">The strip</th></tr>
        <tr><th scope="row"><code>slots</code></th><td data-align="end">6</td><td>How many bags it holds</td></tr>
        <tr><th scope="row"><code>tilt</code></th><td data-align="end">12°</td><td>How far the slots lean back, so that a bag can't slide out when the door slams</td></tr>
      </tbody>
      <tbody>
        <tr><th scope="rowgroup" colspan="3">The throat</th></tr>
        <tr><th scope="row"><code>neck</code></th><td data-align="end">4.0 mm</td><td>The narrowest gap a bag goes through</td></tr>
      </tbody>
    </table>
  </div>
</section>`,
  },
]);
