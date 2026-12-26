import { examples } from "../../contract.ts";
import { Segmented, SegmentedLink, SegmentedNav } from "./segmented.tsx";

export default examples([
  {
    name: "In a form",
    about: "The field set holds the question.",
    react: <Segmented label="Shape" name="shape" options={["16:9", "16:10", "21:9"]} />,
    html: `<fieldset class="fp-field">
  <legend class="fp-field-label">Shape</legend>
  <div class="fp-segmented">
    <label class="fp-segmented-item"><input type="radio" name="shape" value="16:9" checked>16:9</label>
    <label class="fp-segmented-item"><input type="radio" name="shape" value="16:10">16:10</label>
    <label class="fp-segmented-item"><input type="radio" name="shape" value="21:9">21:9</label>
  </div>
</fieldset>`,
  },
  {
    name: "Above what it changes",
    about: "Without a question in sight, `aria-label` names it for a screen reader.",
    react: (
      <Segmented
        aria-label="State"
        name="state"
        options={[
          { value: "all", label: "All" },
          { value: "waiting", label: "To review" },
          { value: "running", label: "In progress" },
          { value: "done", label: "Done" },
        ]}
        defaultValue={"waiting"}
      />
    ),
    html: `<div class="fp-segmented" role="radiogroup" aria-label="State">
  <label class="fp-segmented-item"><input type="radio" name="state" value="all">All</label>
  <label class="fp-segmented-item"><input type="radio" name="state" value="waiting" checked>To review</label>
  <label class="fp-segmented-item"><input type="radio" name="state" value="running">In progress</label>
  <label class="fp-segmented-item"><input type="radio" name="state" value="done">Done</label>
</div>`,
  },
  {
    name: "Underline",
    react: (
      <Segmented
        aria-label="View"
        name="view"
        variant="underline"
        options={[
          { value: "assembled", label: "Assembled" },
          { value: "parts", label: "Parts" },
          { value: "plate", label: "On the plate" },
        ]}
      />
    ),
    html: `<div class="fp-segmented" role="radiogroup" aria-label="View" data-variant="underline">
  <label class="fp-segmented-item"><input type="radio" name="view" value="assembled" checked>Assembled</label>
  <label class="fp-segmented-item"><input type="radio" name="view" value="parts">Parts</label>
  <label class="fp-segmented-item"><input type="radio" name="view" value="plate">On the plate</label>
</div>`,
  },
  {
    name: "As links",
    about: "For views with an address of their own, so they can be shared and gone back to.",
    react: (
      <SegmentedNav aria-label="Tasks">
        <SegmentedLink href="#open" current>
          Open
        </SegmentedLink>
        <SegmentedLink href="#closed">Closed</SegmentedLink>
      </SegmentedNav>
    ),
    html: `<nav class="fp-segmented" aria-label="Tasks">
  <a class="fp-segmented-item" href="#open" aria-current="page">Open</a>
  <a class="fp-segmented-item" href="#closed">Closed</a>
</nav>`,
  },
  {
    name: "Not available",
    react: (
      <Segmented
        aria-label="Quality"
        name="quality"
        options={[
          { value: "draft", label: "Draft" },
          { value: "normal", label: "Normal" },
          { value: "fine", label: "Fine", disabled: true },
        ]}
        defaultValue={"normal"}
      />
    ),
    html: `<div class="fp-segmented" role="radiogroup" aria-label="Quality">
  <label class="fp-segmented-item"><input type="radio" name="quality" value="draft">Draft</label>
  <label class="fp-segmented-item"><input type="radio" name="quality" value="normal" checked>Normal</label>
  <label class="fp-segmented-item"><input type="radio" name="quality" value="fine" disabled>Fine</label>
</div>`,
  },
]);
