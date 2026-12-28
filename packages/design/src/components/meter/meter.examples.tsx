import { examples } from "../../contract.ts";
import { Fact, Facts } from "../facts/facts.tsx";
import { State } from "../state/state.tsx";
import { Table } from "../table/table.tsx";
import { Meter, MeterBar } from "./meter.tsx";

export default examples([
  {
    name: "With room left",
    about:
      "The number is the first thing to read, and the drawing says how close it is to the limit. Put the unit in the words after it.",
    frame: { "data-place": "narrow" },
    react: <Meter label="Disk" text="1,640" limit="GB of 2,000" value={1640} max={2000} />,
    html: `<div class="fp-meter" style="--fp-meter-value:1640;--fp-meter-max:2000">
  <p class="fp-meter-label">Disk</p>
  <p class="fp-meter-value"><b>1,640</b> GB of 2,000</p>
  <span class="fp-meter-bar" aria-hidden="true"></span>
</div>`,
  },
  {
    name: "Over the limit",
    about:
      "What is over goes on past the end of the rule. The state says it in words, and the color only repeats it.",
    react: (
      <Meter
        label="Budget in December"
        text="$43.10"
        limit="of $40"
        status={<State state="failed">$3.10 over</State>}
        value={43.1}
        max={40}
        mark={{ at: 33.55, text: "Even pace $33.55" }}
        scale={["0", "10", "20", "30", "$40"]}
        ticks={40}
      />
    ),
    html: `<div class="fp-meter" style="--fp-meter-value:43.1;--fp-meter-max:40;--fp-meter-ticks:40;--fp-meter-scale:4;--fp-meter-mark:33.55">
  <p class="fp-meter-label">Budget in December</p>
  <p class="fp-meter-value"><b>$43.10</b> of $40</p>
  <p class="fp-meter-status"><span class="fp-state" data-state="failed">$3.10 over</span></p>
  <p class="fp-meter-mark">Even pace $33.55</p>
  <span class="fp-meter-bar" aria-hidden="true" data-state="failed"></span>
  <p class="fp-meter-scale" aria-hidden="true"><span>0</span><span>10</span><span>20</span><span>30</span><span>$40</span></p>
</div>`,
  },
  {
    name: "Against an even pace",
    about:
      "The mark says how much would be used by now if every day took the same. This week is under it.",
    react: (
      <Meter
        label="Tokens this week"
        text="14.2"
        limit="million of 20"
        status="2.9 million under an even pace"
        value={14.2}
        max={20}
        mark={{ at: 17.1, text: "Even pace 17.1" }}
        scale={["0", "5", "10", "15", "20"]}
        ticks={20}
      />
    ),
    html: `<div class="fp-meter" style="--fp-meter-value:14.2;--fp-meter-max:20;--fp-meter-ticks:20;--fp-meter-scale:4;--fp-meter-mark:17.1">
  <p class="fp-meter-label">Tokens this week</p>
  <p class="fp-meter-value"><b>14.2</b> million of 20</p>
  <p class="fp-meter-status">2.9 million under an even pace</p>
  <p class="fp-meter-mark">Even pace 17.1</p>
  <span class="fp-meter-bar" aria-hidden="true"></span>
  <p class="fp-meter-scale" aria-hidden="true"><span>0</span><span>5</span><span>10</span><span>15</span><span>20</span></p>
</div>`,
  },
  {
    name: "In facts, in a rail",
    about:
      "The rule alone, under the words that say the numbers. With the state `warning`, the end of the line is yellow.",
    frame: { "data-place": "rail" },
    react: (
      <Facts layout="stack">
        <Fact label="Context" mono>
          84k of 200k tokens <MeterBar value={84} max={200} />
        </Fact>
        <Fact label="Disk" mono>
          1,640 of 2,000 GB <MeterBar value={1640} max={2000} />
        </Fact>
        <Fact label="Requests this hour" mono>
          58 of 60 <State state="warning">2 left</State>{" "}
          <MeterBar value={58} max={60} state="warning" />
        </Fact>
        <Fact label="Budget in December" mono>
          $43.10 of $40 <State state="failed">$3.10 over</State> <MeterBar value={43.1} max={40} />
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" data-layout="stack">
  <div>
    <dt>Context</dt>
    <dd data-mono>84k of 200k tokens <span class="fp-meter-bar" aria-hidden="true" style="--fp-meter-value:84;--fp-meter-max:200"></span></dd>
  </div>
  <div>
    <dt>Disk</dt>
    <dd data-mono>1,640 of 2,000 GB <span class="fp-meter-bar" aria-hidden="true" style="--fp-meter-value:1640;--fp-meter-max:2000"></span></dd>
  </div>
  <div>
    <dt>Requests this hour</dt>
    <dd data-mono>58 of 60 <span class="fp-state" data-state="warning">2 left</span> <span class="fp-meter-bar" aria-hidden="true" data-state="warning" style="--fp-meter-value:58;--fp-meter-max:60"></span></dd>
  </div>
  <div>
    <dt>Budget in December</dt>
    <dd data-mono>$43.10 of $40 <span class="fp-state" data-state="failed">$3.10 over</span> <span class="fp-meter-bar" aria-hidden="true" data-state="failed" style="--fp-meter-value:43.1;--fp-meter-max:40"></span></dd>
  </div>
</dl>`,
  },
  {
    name: "In a table",
    about: "The rules have the last column. On a phone each one goes under the words of its row.",
    react: (
      <Table id="limits" caption="Limits on December 27">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col" data-align="end">
              Used
            </th>
            <th scope="col" data-align="end">
              Limit
            </th>
            <th scope="col" aria-hidden="true"></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Context</th>
            <td data-align="end">84k</td>
            <td data-align="end">200k</td>
            <td aria-hidden="true">
              <MeterBar value={84} max={200} />
            </td>
          </tr>
          <tr>
            <th scope="row">Tokens this week</th>
            <td data-align="end">14.2 M</td>
            <td data-align="end">20 M</td>
            <td aria-hidden="true">
              <MeterBar value={14.2} max={20} />
            </td>
          </tr>
          <tr>
            <th scope="row">Disk</th>
            <td data-align="end">1,640 GB</td>
            <td data-align="end">2,000 GB</td>
            <td aria-hidden="true">
              <MeterBar value={1640} max={2000} />
            </td>
          </tr>
          <tr>
            <th scope="row">
              Requests this hour <State state="warning">2 left</State>
            </th>
            <td data-align="end">58</td>
            <td data-align="end">60</td>
            <td aria-hidden="true">
              <MeterBar value={58} max={60} state="warning" />
            </td>
          </tr>
          <tr>
            <th scope="row">
              Budget in December <State state="failed">$3.10 over</State>
            </th>
            <td data-align="end">$43.10</td>
            <td data-align="end">$40</td>
            <td aria-hidden="true">
              <MeterBar value={43.1} max={40} />
            </td>
          </tr>
        </tbody>
      </Table>
    ),
    html: `<div class="fp-table" id="limits" role="group" tabindex="0" aria-labelledby="limits-caption">
  <table>
    <caption id="limits-caption">Limits on December 27</caption>
    <thead>
      <tr><th scope="col">Name</th><th scope="col" data-align="end">Used</th><th scope="col" data-align="end">Limit</th><th scope="col" aria-hidden="true"></th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Context</th>
        <td data-align="end">84k</td><td data-align="end">200k</td>
        <td aria-hidden="true"><span class="fp-meter-bar" aria-hidden="true" style="--fp-meter-value:84;--fp-meter-max:200"></span></td>
      </tr>
      <tr>
        <th scope="row">Tokens this week</th>
        <td data-align="end">14.2 M</td><td data-align="end">20 M</td>
        <td aria-hidden="true"><span class="fp-meter-bar" aria-hidden="true" style="--fp-meter-value:14.2;--fp-meter-max:20"></span></td>
      </tr>
      <tr>
        <th scope="row">Disk</th>
        <td data-align="end">1,640 GB</td><td data-align="end">2,000 GB</td>
        <td aria-hidden="true"><span class="fp-meter-bar" aria-hidden="true" style="--fp-meter-value:1640;--fp-meter-max:2000"></span></td>
      </tr>
      <tr>
        <th scope="row">Requests this hour <span class="fp-state" data-state="warning">2 left</span></th>
        <td data-align="end">58</td><td data-align="end">60</td>
        <td aria-hidden="true"><span class="fp-meter-bar" aria-hidden="true" data-state="warning" style="--fp-meter-value:58;--fp-meter-max:60"></span></td>
      </tr>
      <tr>
        <th scope="row">Budget in December <span class="fp-state" data-state="failed">$3.10 over</span></th>
        <td data-align="end">$43.10</td><td data-align="end">$40</td>
        <td aria-hidden="true"><span class="fp-meter-bar" aria-hidden="true" data-state="failed" style="--fp-meter-value:43.1;--fp-meter-max:40"></span></td>
      </tr>
    </tbody>
  </table>
</div>`,
  },
]);
