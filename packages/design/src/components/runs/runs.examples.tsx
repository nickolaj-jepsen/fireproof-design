import { examples } from "../../contract.ts";
import { Link } from "../link/link.tsx";
import { Row } from "../row/row.tsx";
import { State } from "../state/state.tsx";
import { Table } from "../table/table.tsx";
import { Runs, RunsKey, type RunsState, RunsStrip } from "./runs.tsx";

const comb: RunsState[] = [
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
];
const backup: RunsState[] = [
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "off",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "failed",
  "failed",
  "failed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
];
const contrast: RunsState[] = [
  "passed",
  "passed",
  "failed",
  "passed",
  "passed",
  "passed",
  "passed",
  "waiting",
  "passed",
  "passed",
  "passed",
  "passed",
  "failed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "waiting",
  "passed",
  "passed",
  "passed",
  "passed",
  "passed",
  "failed",
  "passed",
  "passed",
  "running",
];

export default examples([
  {
    name: "One job",
    about:
      "The key says what the tall ticks are, and has the links. A tick is too thin to point at.",
    react: (
      <Runs
        title="Check the contrast"
        status={<State state="running">Running</State>}
        text="24 of the last 30 runs passed."
        runs={contrast}
        start="Nov 28"
        end="Dec 27"
      >
        <RunsKey state="failed" label="Failed">
          <Link href="#run-1203">Nov 30</Link>, <Link href="#run-1213">Dec 10</Link>,{" "}
          <Link href="#run-1227">Dec 24</Link>
        </RunsKey>
        <RunsKey state="waiting" label="Needs review">
          <Link href="#run-1208">Dec 5</Link>, <Link href="#run-1221">Dec 18</Link>
        </RunsKey>
      </Runs>
    ),
    html: `<div class="fp-runs">
  <div class="fp-runs-head">
    <h3 class="fp-runs-title">Check the contrast</h3>
    <span class="fp-state" data-state="running">Running</span>
  </div>
  <p class="fp-runs-text">24 of the last 30 runs passed.</p>
  <span class="fp-runs-strip" aria-hidden="true"><i></i><i></i><i data-state="failed"></i><i></i><i></i><i></i><i></i><i data-state="waiting"></i><i></i><i></i><i></i><i></i><i data-state="failed"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i data-state="waiting"></i><i></i><i></i><i></i><i></i><i></i><i data-state="failed"></i><i></i><i></i><i data-state="running"></i></span>
  <div class="fp-runs-dates"><span>Nov 28</span><span>Dec 27</span></div>
  <dl class="fp-runs-key">
    <div data-state="failed"><dt>Failed</dt><dd><a class="fp-link" href="#run-1203">Nov 30</a>, <a class="fp-link" href="#run-1213">Dec 10</a>, <a class="fp-link" href="#run-1227">Dec 24</a></dd></div>
    <div data-state="waiting"><dt>Needs review</dt><dd><a class="fp-link" href="#run-1208">Dec 5</a>, <a class="fp-link" href="#run-1221">Dec 18</a></dd></div>
  </dl>
</div>`,
  },
  {
    name: "In a table of jobs",
    about:
      "Each strip has the same number of runs, so they line up. The words are in its `aria-label`, and the caption says what goes through the line.",
    react: (
      <Table
        id="jobs"
        caption="The last 30 runs of each job, oldest first. A failed one goes through the line."
      >
        <thead>
          <tr>
            <th scope="col">Job</th>
            <th scope="col">Runs</th>
            <th scope="col" data-align="end">
              Took
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <a href="#comb">Export the bag comb</a>
            </th>
            <td>
              <RunsStrip runs={comb} aria-label="All of the last 30 runs passed." />
            </td>
            <td data-align="end">2 min</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="#backup">Nightly backup</a>
            </th>
            <td>
              <RunsStrip
                runs={backup}
                aria-label="26 of the last 30 runs passed. Failed: Dec 16, Dec 17, Dec 18. Skipped: Dec 5."
              />
            </td>
            <td data-align="end">11 min</td>
          </tr>
          <tr>
            <th scope="row">
              <a href="#contrast">Check the contrast</a>
            </th>
            <td>
              <Row>
                <RunsStrip
                  runs={contrast}
                  aria-label="24 of the last 30 runs passed. Failed: Nov 30, Dec 10, Dec 24. Needs review: Dec 5, Dec 18. 1 is running."
                />{" "}
                <State state="running">Running</State>
              </Row>
            </td>
            <td data-align="end">48 s</td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" id="jobs" role="group" tabindex="0" aria-labelledby="jobs-caption">
  <table>
    <caption id="jobs-caption">The last 30 runs of each job, oldest first. A failed one goes through the line.</caption>
    <thead>
      <tr><th scope="col">Job</th><th scope="col">Runs</th><th scope="col" data-align="end">Took</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><a href="#comb">Export the bag comb</a></th>
        <td><span class="fp-runs-strip" role="img" aria-label="All of the last 30 runs passed."><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></td>
        <td data-align="end">2 min</td>
      </tr>
      <tr>
        <th scope="row"><a href="#backup">Nightly backup</a></th>
        <td><span class="fp-runs-strip" role="img" aria-label="26 of the last 30 runs passed. Failed: Dec 16, Dec 17, Dec 18. Skipped: Dec 5."><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i data-state="off"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i data-state="failed"></i><i data-state="failed"></i><i data-state="failed"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span></td>
        <td data-align="end">11 min</td>
      </tr>
      <tr>
        <th scope="row"><a href="#contrast">Check the contrast</a></th>
        <td>
          <div class="fp-row">
            <span class="fp-runs-strip" role="img" aria-label="24 of the last 30 runs passed. Failed: Nov 30, Dec 10, Dec 24. Needs review: Dec 5, Dec 18. 1 is running."><i></i><i></i><i data-state="failed"></i><i></i><i></i><i></i><i></i><i data-state="waiting"></i><i></i><i></i><i></i><i></i><i data-state="failed"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i data-state="waiting"></i><i></i><i></i><i></i><i></i><i></i><i data-state="failed"></i><i></i><i></i><i data-state="running"></i></span>
            <span class="fp-state" data-state="running">Running</span>
          </div>
        </td>
        <td data-align="end">48 s</td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
  {
    name: "All went well",
    about: "No key, because nothing needs one.",
    react: (
      <Runs
        title="Export the bag comb"
        text="All of the last 30 runs passed."
        runs={comb}
        start="Nov 28"
        end="Dec 27"
      />
    ),
    html: `<div class="fp-runs">
  <div class="fp-runs-head">
    <h3 class="fp-runs-title">Export the bag comb</h3>
  </div>
  <p class="fp-runs-text">All of the last 30 runs passed.</p>
  <span class="fp-runs-strip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
  <div class="fp-runs-dates"><span>Nov 28</span><span>Dec 27</span></div>
</div>`,
  },
  {
    name: "In a rail",
    about: "The ticks are closer and shorter. A skipped run leaves a gap.",
    frame: { "data-place": "rail" },
    react: (
      <Runs
        title="Nightly backup"
        text="26 of the last 30 runs passed."
        runs={backup}
        start="Nov 28"
        end="Dec 27"
      >
        <RunsKey state="failed" label="Failed">
          <Link href="#run-219">Dec 16</Link>, <Link href="#run-220">Dec 17</Link>,{" "}
          <Link href="#run-221">Dec 18</Link>
        </RunsKey>
        <RunsKey state="off" label="Skipped">
          <Link href="#run-208">Dec 5</Link>
        </RunsKey>
      </Runs>
    ),
    html: `<div class="fp-runs">
  <div class="fp-runs-head">
    <h3 class="fp-runs-title">Nightly backup</h3>
  </div>
  <p class="fp-runs-text">26 of the last 30 runs passed.</p>
  <span class="fp-runs-strip" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i data-state="off"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i data-state="failed"></i><i data-state="failed"></i><i data-state="failed"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
  <div class="fp-runs-dates"><span>Nov 28</span><span>Dec 27</span></div>
  <dl class="fp-runs-key">
    <div data-state="failed"><dt>Failed</dt><dd><a class="fp-link" href="#run-219">Dec 16</a>, <a class="fp-link" href="#run-220">Dec 17</a>, <a class="fp-link" href="#run-221">Dec 18</a></dd></div>
    <div data-state="off"><dt>Skipped</dt><dd><a class="fp-link" href="#run-208">Dec 5</a></dd></div>
  </dl>
</div>`,
  },
]);
