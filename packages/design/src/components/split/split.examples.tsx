import { examples } from "../../contract.ts";
import { Prose } from "../prose/prose.tsx";
import { Section } from "../section/section.tsx";
import { Split, SplitPart } from "./split.tsx";

export default examples([
  {
    name: "What fills the disk",
    about: "The sentence gives the whole and what stands out. That part is in ink.",
    react: (
      <Section id="disk" title="What fills the disk, in GB">
        <Prose size="small">
          <p>1,640 of 2,000 used. Pictures take almost half of it.</p>
        </Prose>
        <Split>
          <SplitPart value={742} label="Pictures" main />
          <SplitPart value={431} label="Print previews" />
          <SplitPart value={268} label="Builds" />
          <SplitPart value={199} label="Everything else" />
        </Split>
      </Section>
    ),
    html: `<section class="fp-section" id="disk" aria-labelledby="disk-title">
  <div class="fp-section-head"><h2 class="fp-section-title" id="disk-title">What fills the disk, in GB</h2></div>
  <div class="fp-prose" data-size="small"><p>1,640 of 2,000 used. Pictures take almost half of it.</p></div>
  <dl class="fp-split">
    <div style="--fp-split-value:742" data-main><dt>Pictures</dt><dd>742</dd></div>
    <div style="--fp-split-value:431"><dt>Print previews</dt><dd>431</dd></div>
    <div style="--fp-split-value:268"><dt>Builds</dt><dd>268</dd></div>
    <div style="--fp-split-value:199"><dt>Everything else</dt><dd>199</dd></div>
  </dl>
</section>`,
  },
  {
    name: "Runs that passed and failed",
    about:
      "A part with a state is taller, and its name has the mark. Without one, all of it is gray.",
    react: (
      <Split>
        <SplitPart value={671} label="Passed" />
        <SplitPart value={48} label="Failed" state="failed" />
      </Split>
    ),
    html: `<dl class="fp-split">
  <div style="--fp-split-value:671"><dt>Passed</dt><dd>671</dd></div>
  <div style="--fp-split-value:48" data-state="failed"><dt><span class="fp-state" data-state="failed">Failed</span></dt><dd>48</dd></div>
</dl>`,
  },
  {
    name: "5 parts, and longer numbers",
    about:
      "Downloads of the wallpapers in December. 5 is the most, so 4 of them share the last part. A name that is longer than its part covers the line there.",
    react: (
      <Split numberWidth="5ch">
        <SplitPart value={1284} text="1,284" label="Fog on the fjord" main />
        <SplitPart value={967} label="Night ferry" />
        <SplitPart value={803} label="First snow" />
        <SplitPart value={655} label="Pines at blue hour" />
        <SplitPart value={1111} text="1,111" label="The other 4" />
      </Split>
    ),
    html: `<dl class="fp-split" style="--fp-split-number:5ch">
  <div style="--fp-split-value:1284" data-main><dt>Fog on the fjord</dt><dd>1,284</dd></div>
  <div style="--fp-split-value:967"><dt>Night ferry</dt><dd>967</dd></div>
  <div style="--fp-split-value:803"><dt>First snow</dt><dd>803</dd></div>
  <div style="--fp-split-value:655"><dt>Pines at blue hour</dt><dd>655</dd></div>
  <div style="--fp-split-value:1111"><dt>The other 4</dt><dd>1,111</dd></div>
</dl>`,
  },
  {
    name: "In a rail",
    about:
      "The last 30 runs of one job. In a place narrower than this, the lines go and the names stay.",
    frame: { "data-place": "rail" },
    react: (
      <Split numberWidth="2ch">
        <SplitPart value={24} label="Passed" />
        <SplitPart value={4} label="Failed" state="failed" />
        <SplitPart value={2} label="Too slow" state="warning" />
      </Split>
    ),
    html: `<dl class="fp-split" style="--fp-split-number:2ch">
  <div style="--fp-split-value:24"><dt>Passed</dt><dd>24</dd></div>
  <div style="--fp-split-value:4" data-state="failed"><dt><span class="fp-state" data-state="failed">Failed</span></dt><dd>4</dd></div>
  <div style="--fp-split-value:2" data-state="warning"><dt><span class="fp-state" data-state="warning">Too slow</span></dt><dd>2</dd></div>
</dl>`,
  },
]);
