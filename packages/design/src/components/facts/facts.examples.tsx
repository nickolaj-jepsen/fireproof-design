import { examples } from "../../contract.ts";
import { Link } from "../link/link.tsx";
import { State } from "../state/state.tsx";
import { Fact, Facts } from "./facts.tsx";

export default examples([
  {
    name: "On a page",
    about:
      "Values that are counted or copied are set in mono. Where it is narrow, the label goes over the value.",
    react: (
      <Facts>
        <Fact label="Size" mono>
          180 × 42 × 24 mm
        </Fact>
        <Fact label="Print time" mono>
          2 h 40 min
        </Fact>
        <Fact label="Material">
          PETG, or PLA for anywhere warm and dry.{" "}
          <Link href="#test-piece">Print the test piece</Link> to see which one holds your bags.
        </Fact>
        <Fact label="State">
          <State state="warning">Not yet printed</State>
        </Fact>
        <Fact label="Updated" mono>
          <time dateTime="2026-11-30">2026-11-30</time>
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts">
  <div><dt>Size</dt><dd data-mono>180 × 42 × 24 mm</dd></div>
  <div><dt>Print time</dt><dd data-mono>2 h 40 min</dd></div>
  <div><dt>Material</dt><dd>PETG, or PLA for anywhere warm and dry. <a class="fp-link" href="#test-piece">Print the test piece</a> to see which one holds your bags.</dd></div>
  <div><dt>State</dt><dd><span class="fp-state" data-state="warning">Not yet printed</span></dd></div>
  <div><dt>Updated</dt><dd data-mono><time datetime="2026-11-30">2026-11-30</time></dd></div>
</dl>`,
  },
  {
    name: "Under a title",
    about: "A few short facts side by side. The longest value is last, where it has the most room.",
    react: (
      <Facts layout="columns">
        <Fact label="Agent" mono>
          worker-2
        </Fact>
        <Fact label="Started" mono>
          22:14
        </Fact>
        <Fact label="Running for" mono>
          3 min
        </Fact>
        <Fact label="Branch" mono>
          check-slate-theme
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" data-layout="columns">
  <div><dt>Agent</dt><dd data-mono>worker-2</dd></div>
  <div><dt>Started</dt><dd data-mono>22:14</dd></div>
  <div><dt>Running for</dt><dd data-mono>3 min</dd></div>
  <div><dt>Branch</dt><dd data-mono>check-slate-theme</dd></div>
</dl>`,
  },
  {
    name: "In a rail",
    about: "Stacked at every width, so the values start on one edge with the rest of the rail.",
    frame: { "data-place": "rail" },
    react: (
      <Facts layout="stack">
        <Fact label="Taken" mono>
          <time dateTime="2026-11-02">2026-11-02</time>
        </Fact>
        <Fact label="Place">The pier at Hella, Norway</Fact>
        <Fact label="License">
          <Link href="https://creativecommons.org/licenses/by/4.0/" external>
            CC BY 4.0
          </Link>
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" data-layout="stack">
  <div><dt>Taken</dt><dd data-mono><time datetime="2026-11-02">2026-11-02</time></dd></div>
  <div><dt>Place</dt><dd>The pier at Hella, Norway</dd></div>
  <div><dt>License</dt><dd><a class="fp-link" href="https://creativecommons.org/licenses/by/4.0/" rel="external">CC BY 4.0<span class="fp-visually-hidden">, external site</span></a></dd></div>
</dl>`,
  },
  {
    name: "A few values, and short labels",
    about: "Set the width of the label when all of them are short.",
    react: (
      <Facts labelWidth="6rem">
        <Fact label="Works in">
          <ul role="list">
            <li>Claude Code</li>
            <li>pi</li>
          </ul>
        </Fact>
        <Fact label="Needs" mono>
          node 24
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" style="--fp-facts-label:6rem">
  <div><dt>Works in</dt><dd><ul role="list"><li>Claude Code</li><li>pi</li></ul></dd></div>
  <div><dt>Needs</dt><dd data-mono>node 24</dd></div>
</dl>`,
  },
  {
    name: "The numbers a page is about",
    about:
      "The label goes on from the number, so the 2 read as one: “719 runs in 28 days”. The last value says what the number is measured against.",
    react: (
      <Facts size="large">
        <Fact label="runs in 28 days" change="90 more than the 28 days before">
          719
        </Fact>
        <Fact label="failed" change="17 fewer than before">
          48
        </Fact>
        <Fact
          label="spent in December"
          change={
            <>
              <State state="failed">$3.10 over</State> the $40 limit
            </>
          }
        >
          $43.10
        </Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" data-size="large">
  <div><dt>runs in 28 days</dt><dd>719</dd><dd>90 more than the 28 days before</dd></div>
  <div><dt>failed</dt><dd>48</dd><dd>17 fewer than before</dd></div>
  <div><dt>spent in December</dt><dd>$43.10</dd><dd><span class="fp-state" data-state="failed">$3.10 over</span> the $40 limit</dd></div>
</dl>`,
  },
  {
    name: "Large, in a rail",
    about: "The words take more lines, and the numbers stay on the first 2.",
    frame: { "data-place": "rail" },
    react: (
      <Facts size="large">
        <Fact label="million tokens this week" change="1.7 million more than last week">
          14.2
        </Fact>
        <Fact label="tasks waiting for you">3</Fact>
      </Facts>
    ),
    html: `<dl class="fp-facts" data-size="large">
  <div><dt>million tokens this week</dt><dd>14.2</dd><dd>1.7 million more than last week</dd></div>
  <div><dt>tasks waiting for you</dt><dd>3</dd></div>
</dl>`,
  },
]);
