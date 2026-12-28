import { examples } from "../../contract.ts";
import { Timeline, TimelineStep } from "./timeline.tsx";

export default examples([
  {
    name: "A run that is done",
    about:
      "“Draw the pictures” and “Make the print preview” started together. 2 steps took a few seconds, and still show.",
    react: (
      <Timeline
        id="export"
        caption="Export the bag comb, 4:02 in all"
        max={242}
        scale={[
          { at: 0, text: "0 min" },
          { at: 60, text: "1" },
          { at: 120, text: "2" },
          { at: 180, text: "3" },
          { at: 240, text: "4" },
        ]}
      >
        <TimelineStep name="Read the model" start={0} took={3} startText="0:00" tookText="0:03" />
        <TimelineStep
          name="Cut it into layers"
          start={3}
          took={64}
          startText="0:03"
          tookText="1:04"
        />
        <TimelineStep
          name="Draw the pictures"
          start={67}
          took={171}
          startText="1:07"
          tookText="2:51"
        />
        <TimelineStep
          name="Make the print preview"
          start={67}
          took={48}
          startText="1:07"
          tookText="0:48"
        />
        <TimelineStep
          name="Write the files"
          start={238}
          took={4}
          startText="3:58"
          tookText="0:04"
        />
      </Timeline>
    ),
    html: `<div class="fp-table fp-timeline" id="export" role="group" tabindex="0" aria-labelledby="export-caption" style="--fp-timeline-max:242;--fp-timeline-every:60">
  <table>
    <caption id="export-caption">Export the bag comb, 4:02 in all</caption>
    <thead>
      <tr><th scope="col">Step</th><th scope="col" data-align="end">Start</th><th scope="col" data-align="end">Took</th></tr>
    </thead>
    <tbody>
      <tr style="--fp-timeline-start:0;--fp-timeline-took:3">
        <th scope="row"><span class="fp-timeline-name">Read the model</span></th>
        <td data-align="end">0:00</td>
        <td data-align="end">0:03</td>
      </tr>
      <tr style="--fp-timeline-start:3;--fp-timeline-took:64">
        <th scope="row"><span class="fp-timeline-name">Cut it into layers</span></th>
        <td data-align="end">0:03</td>
        <td data-align="end">1:04</td>
      </tr>
      <tr style="--fp-timeline-start:67;--fp-timeline-took:171">
        <th scope="row"><span class="fp-timeline-name">Draw the pictures</span></th>
        <td data-align="end">1:07</td>
        <td data-align="end">2:51</td>
      </tr>
      <tr style="--fp-timeline-start:67;--fp-timeline-took:48">
        <th scope="row"><span class="fp-timeline-name">Make the print preview</span></th>
        <td data-align="end">1:07</td>
        <td data-align="end">0:48</td>
      </tr>
      <tr style="--fp-timeline-start:238;--fp-timeline-took:4">
        <th scope="row"><span class="fp-timeline-name">Write the files</span></th>
        <td data-align="end">3:58</td>
        <td data-align="end">0:04</td>
      </tr>
    </tbody>
    <tfoot aria-hidden="true">
      <tr>
        <td class="fp-timeline-scale" colspan="3"><span style="--fp-timeline-at:0">0 min</span><span style="--fp-timeline-at:60">1</span><span style="--fp-timeline-at:120">2</span><span style="--fp-timeline-at:180">3</span><span style="--fp-timeline-at:240">4</span></td>
      </tr>
    </tfoot>
  </table>
</div>`,
  },
  {
    name: "A run that failed",
    about:
      "The step that failed has a stop at its end. The bar of the current step is in ink, and each row is a link.",
    react: (
      <Timeline
        id="update"
        caption="Update the icons, failed after 5:04"
        max={304}
        scale={[
          { at: 0, text: "0 min" },
          { at: 60, text: "1" },
          { at: 120, text: "2" },
          { at: 180, text: "3" },
          { at: 240, text: "4" },
          { at: 300, text: "5" },
        ]}
      >
        <TimelineStep
          name="Read the icons"
          href="#read"
          start={0}
          took={38}
          startText="0:00"
          tookText="0:38"
        />
        <TimelineStep
          name="Draw 4 new ones"
          href="#draw"
          current
          start={38}
          took={121}
          startText="0:38"
          tookText="2:01"
        />
        <TimelineStep
          name="Check at 16 px"
          href="#check"
          start={96}
          took={74}
          startText="1:36"
          tookText="1:14"
        />
        <TimelineStep
          name="Build the package"
          href="#build"
          start={170}
          took={46}
          startText="2:50"
          tookText="0:46"
        />
        <TimelineStep
          name="Take the pictures"
          href="#pictures"
          state="failed"
          start={216}
          took={88}
          startText="3:36"
          tookText="1:28"
        />
      </Timeline>
    ),
    html: `<div class="fp-table fp-timeline" id="update" role="group" tabindex="0" aria-labelledby="update-caption" style="--fp-timeline-max:304;--fp-timeline-every:60">
  <table>
    <caption id="update-caption">Update the icons, failed after 5:04</caption>
    <thead>
      <tr><th scope="col">Step</th><th scope="col" data-align="end">Start</th><th scope="col" data-align="end">Took</th></tr>
    </thead>
    <tbody>
      <tr style="--fp-timeline-start:0;--fp-timeline-took:38">
        <th scope="row"><a href="#read"><span class="fp-timeline-name">Read the icons</span></a></th>
        <td data-align="end">0:00</td>
        <td data-align="end">0:38</td>
      </tr>
      <tr aria-current="true" style="--fp-timeline-start:38;--fp-timeline-took:121">
        <th scope="row"><a href="#draw"><span class="fp-timeline-name">Draw 4 new ones</span></a></th>
        <td data-align="end">0:38</td>
        <td data-align="end">2:01</td>
      </tr>
      <tr style="--fp-timeline-start:96;--fp-timeline-took:74">
        <th scope="row"><a href="#check"><span class="fp-timeline-name">Check at 16 px</span></a></th>
        <td data-align="end">1:36</td>
        <td data-align="end">1:14</td>
      </tr>
      <tr style="--fp-timeline-start:170;--fp-timeline-took:46">
        <th scope="row"><a href="#build"><span class="fp-timeline-name">Build the package</span></a></th>
        <td data-align="end">2:50</td>
        <td data-align="end">0:46</td>
      </tr>
      <tr data-state="failed" style="--fp-timeline-start:216;--fp-timeline-took:88">
        <th scope="row"><a href="#pictures"><span class="fp-timeline-name">Take the pictures</span> <span class="fp-state" data-state="failed">Failed</span></a></th>
        <td data-align="end">3:36</td>
        <td data-align="end">1:28</td>
      </tr>
    </tbody>
    <tfoot aria-hidden="true">
      <tr>
        <td class="fp-timeline-scale" colspan="3"><span style="--fp-timeline-at:0">0 min</span><span style="--fp-timeline-at:60">1</span><span style="--fp-timeline-at:120">2</span><span style="--fp-timeline-at:180">3</span><span style="--fp-timeline-at:240">4</span><span style="--fp-timeline-at:300">5</span></td>
      </tr>
    </tfoot>
  </table>
</div>`,
  },
  {
    name: "A run that is still going",
    about:
      "A step that runs has gaps at its end, because it has none yet. One that waits for a person is hollow. The last step hasn't started, so it has no bar.",
    react: (
      <Timeline
        id="posters"
        caption="Make the autumn posters, 6:12 so far"
        max={372}
        scale={[
          { at: 0, text: "0 min" },
          { at: 60, text: "1" },
          { at: 120, text: "2" },
          { at: 180, text: "3" },
          { at: 240, text: "4" },
          { at: 300, text: "5" },
          { at: 360, text: "6" },
        ]}
      >
        <TimelineStep
          name="Read the brief"
          href="#brief"
          start={0}
          took={38}
          startText="0:00"
          tookText="0:38"
        />
        <TimelineStep
          name="Draw 3 versions"
          href="#versions"
          start={38}
          took={121}
          startText="0:38"
          tookText="2:01"
        />
        <TimelineStep
          name="Choose one"
          href="#choose"
          state="waiting"
          start={159}
          took={213}
          startText="2:39"
          tookText="3:33"
        />
        <TimelineStep
          name="Write the texts"
          href="#texts"
          start={159}
          took={96}
          startText="2:39"
          tookText="1:36"
        />
        <TimelineStep
          name="Check the spelling"
          href="#spelling"
          state="running"
          start={255}
          took={117}
          startText="4:15"
          tookText="1:57"
        />
        <TimelineStep
          name="Export for print"
          href="#print"
          start={null}
          took={null}
          startText="Not yet"
          tookText="Not yet"
        />
      </Timeline>
    ),
    html: `<div class="fp-table fp-timeline" id="posters" role="group" tabindex="0" aria-labelledby="posters-caption" style="--fp-timeline-max:372;--fp-timeline-every:60">
  <table>
    <caption id="posters-caption">Make the autumn posters, 6:12 so far</caption>
    <thead>
      <tr><th scope="col">Step</th><th scope="col" data-align="end">Start</th><th scope="col" data-align="end">Took</th></tr>
    </thead>
    <tbody>
      <tr style="--fp-timeline-start:0;--fp-timeline-took:38">
        <th scope="row"><a href="#brief"><span class="fp-timeline-name">Read the brief</span></a></th>
        <td data-align="end">0:00</td>
        <td data-align="end">0:38</td>
      </tr>
      <tr style="--fp-timeline-start:38;--fp-timeline-took:121">
        <th scope="row"><a href="#versions"><span class="fp-timeline-name">Draw 3 versions</span></a></th>
        <td data-align="end">0:38</td>
        <td data-align="end">2:01</td>
      </tr>
      <tr data-state="waiting" style="--fp-timeline-start:159;--fp-timeline-took:213">
        <th scope="row"><a href="#choose"><span class="fp-timeline-name">Choose one</span> <span class="fp-state" data-state="waiting">Needs review</span></a></th>
        <td data-align="end">2:39</td>
        <td data-align="end">3:33</td>
      </tr>
      <tr style="--fp-timeline-start:159;--fp-timeline-took:96">
        <th scope="row"><a href="#texts"><span class="fp-timeline-name">Write the texts</span></a></th>
        <td data-align="end">2:39</td>
        <td data-align="end">1:36</td>
      </tr>
      <tr data-state="running" style="--fp-timeline-start:255;--fp-timeline-took:117">
        <th scope="row"><a href="#spelling"><span class="fp-timeline-name">Check the spelling</span> <span class="fp-state" data-state="running">Running</span></a></th>
        <td data-align="end">4:15</td>
        <td data-align="end">1:57</td>
      </tr>
      <tr>
        <th scope="row"><a href="#print"><span class="fp-timeline-name">Export for print</span></a></th>
        <td data-align="end">Not yet</td>
        <td data-align="end">Not yet</td>
      </tr>
    </tbody>
    <tfoot aria-hidden="true">
      <tr>
        <td class="fp-timeline-scale" colspan="3"><span style="--fp-timeline-at:0">0 min</span><span style="--fp-timeline-at:60">1</span><span style="--fp-timeline-at:120">2</span><span style="--fp-timeline-at:180">3</span><span style="--fp-timeline-at:240">4</span><span style="--fp-timeline-at:300">5</span><span style="--fp-timeline-at:360">6</span></td>
      </tr>
    </tfoot>
  </table>
</div>`,
  },
  {
    name: "In a narrow place",
    about:
      "In compact. The line under each row is as wide as the table, so there is as much room for the times as for the words.",
    frame: { "data-place": "narrow", "data-density": "compact" },
    react: (
      <Timeline
        id="check"
        caption="Check the icons, 5:16 in all"
        max={316}
        scale={[
          { at: 0, text: "0 min" },
          { at: 60, text: "1" },
          { at: 120, text: "2" },
          { at: 180, text: "3" },
          { at: 240, text: "4" },
          { at: 300, text: "5" },
        ]}
      >
        <TimelineStep
          name="Read the icons"
          href="#step-1"
          start={0}
          took={3}
          startText="0:00"
          tookText="0:03"
        />
        <TimelineStep
          name="Check at 16 px"
          href="#step-2"
          start={3}
          took={2}
          startText="0:03"
          tookText="0:02"
        />
        <TimelineStep
          name="Check at 24 px"
          href="#step-3"
          start={3}
          took={4}
          startText="0:03"
          tookText="0:04"
        />
        <TimelineStep
          name="Build the package"
          href="#step-4"
          start={7}
          took={4}
          startText="0:07"
          tookText="0:04"
        />
        <TimelineStep
          name="Take the pictures"
          href="#step-5"
          start={11}
          took={300}
          startText="0:11"
          tookText="5:00"
        />
        <TimelineStep
          name="Check the pictures"
          href="#step-6"
          current
          state="failed"
          start={311}
          took={3}
          startText="5:11"
          tookText="0:03"
        />
        <TimelineStep
          name="Check the pictures again"
          href="#step-7"
          start={314}
          took={2}
          startText="5:14"
          tookText="0:02"
        />
      </Timeline>
    ),
    html: `<div class="fp-table fp-timeline" id="check" role="group" tabindex="0" aria-labelledby="check-caption" style="--fp-timeline-max:316;--fp-timeline-every:60">
  <table>
    <caption id="check-caption">Check the icons, 5:16 in all</caption>
    <thead>
      <tr><th scope="col">Step</th><th scope="col" data-align="end">Start</th><th scope="col" data-align="end">Took</th></tr>
    </thead>
    <tbody>
      <tr style="--fp-timeline-start:0;--fp-timeline-took:3">
        <th scope="row"><a href="#step-1"><span class="fp-timeline-name">Read the icons</span></a></th>
        <td data-align="end">0:00</td>
        <td data-align="end">0:03</td>
      </tr>
      <tr style="--fp-timeline-start:3;--fp-timeline-took:2">
        <th scope="row"><a href="#step-2"><span class="fp-timeline-name">Check at 16 px</span></a></th>
        <td data-align="end">0:03</td>
        <td data-align="end">0:02</td>
      </tr>
      <tr style="--fp-timeline-start:3;--fp-timeline-took:4">
        <th scope="row"><a href="#step-3"><span class="fp-timeline-name">Check at 24 px</span></a></th>
        <td data-align="end">0:03</td>
        <td data-align="end">0:04</td>
      </tr>
      <tr style="--fp-timeline-start:7;--fp-timeline-took:4">
        <th scope="row"><a href="#step-4"><span class="fp-timeline-name">Build the package</span></a></th>
        <td data-align="end">0:07</td>
        <td data-align="end">0:04</td>
      </tr>
      <tr style="--fp-timeline-start:11;--fp-timeline-took:300">
        <th scope="row"><a href="#step-5"><span class="fp-timeline-name">Take the pictures</span></a></th>
        <td data-align="end">0:11</td>
        <td data-align="end">5:00</td>
      </tr>
      <tr data-state="failed" aria-current="true" style="--fp-timeline-start:311;--fp-timeline-took:3">
        <th scope="row"><a href="#step-6"><span class="fp-timeline-name">Check the pictures</span> <span class="fp-state" data-state="failed">Failed</span></a></th>
        <td data-align="end">5:11</td>
        <td data-align="end">0:03</td>
      </tr>
      <tr style="--fp-timeline-start:314;--fp-timeline-took:2">
        <th scope="row"><a href="#step-7"><span class="fp-timeline-name">Check the pictures again</span></a></th>
        <td data-align="end">5:14</td>
        <td data-align="end">0:02</td>
      </tr>
    </tbody>
    <tfoot aria-hidden="true">
      <tr>
        <td class="fp-timeline-scale" colspan="3"><span style="--fp-timeline-at:0">0 min</span><span style="--fp-timeline-at:60">1</span><span style="--fp-timeline-at:120">2</span><span style="--fp-timeline-at:180">3</span><span style="--fp-timeline-at:240">4</span><span style="--fp-timeline-at:300">5</span></td>
      </tr>
    </tfoot>
  </table>
</div>`,
  },
]);
