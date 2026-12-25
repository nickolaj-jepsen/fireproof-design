import { examples } from "../../contract.ts";
import { State } from "./state.tsx";

const row = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--fp-space-3) var(--fp-space-5)",
} as const;
const rowHtml =
  'style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--fp-space-3) var(--fp-space-5)"';

export default examples([
  {
    name: "Every state",
    react: (
      <div style={row}>
        <State state="waiting">Needs review</State>
        <State state="failed">Failed</State>
        <State state="running">In progress</State>
        <State state="done">Done</State>
        <State state="warning">Not yet printed</State>
        <State state="queued">Queued</State>
        <State state="on">On</State>
        <State state="off">Off</State>
        <State>PLA</State>
      </div>
    ),
    html: `<div ${rowHtml}>
  <span class="fp-state" data-state="waiting">Needs review</span>
  <span class="fp-state" data-state="failed">Failed</span>
  <span class="fp-state" data-state="running">In progress</span>
  <span class="fp-state" data-state="done">Done</span>
  <span class="fp-state" data-state="warning">Not yet printed</span>
  <span class="fp-state" data-state="queued">Queued</span>
  <span class="fp-state" data-state="on">On</span>
  <span class="fp-state" data-state="off">Off</span>
  <span class="fp-state">PLA</span>
</div>`,
  },
  {
    name: "Tag",
    about: "Where it stands alone, such as beside a title.",
    react: (
      <div style={row}>
        <State variant="tag" state="running">
          In progress
        </State>
        <State variant="tag" state="failed">
          Failed
        </State>
        <State variant="tag">PLA</State>
      </div>
    ),
    html: `<div ${rowHtml}>
  <span class="fp-state" data-state="running" data-variant="tag">In progress</span>
  <span class="fp-state" data-state="failed" data-variant="tag">Failed</span>
  <span class="fp-state" data-variant="tag">PLA</span>
</div>`,
  },
  {
    name: "Tint",
    about: "When state is the main thing people scan for.",
    react: (
      <div style={row}>
        <State variant="tint" state="waiting">
          Needs review
        </State>
        <State variant="tint" state="failed">
          Failed
        </State>
        <State variant="tint" state="running">
          In progress
        </State>
        <State variant="tint" state="done">
          Done
        </State>
        <State variant="tint">Queued</State>
      </div>
    ),
    html: `<div ${rowHtml}>
  <span class="fp-state" data-state="waiting" data-variant="tint">Needs review</span>
  <span class="fp-state" data-state="failed" data-variant="tint">Failed</span>
  <span class="fp-state" data-state="running" data-variant="tint">In progress</span>
  <span class="fp-state" data-state="done" data-variant="tint">Done</span>
  <span class="fp-state" data-variant="tint">Queued</span>
</div>`,
  },
]);
