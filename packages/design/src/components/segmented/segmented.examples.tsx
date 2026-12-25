import { examples } from "../../contract.ts";
import { FieldSet } from "../field/field.tsx";
import { Segmented, SegmentedLink, SegmentedNav, SegmentedOption } from "./segmented.tsx";

export default examples([
  {
    name: "In a form",
    about: "The field set holds the question.",
    react: (
      <FieldSet label="Shape">
        <Segmented>
          <SegmentedOption name="shape" value="16:9" defaultChecked>
            16:9
          </SegmentedOption>
          <SegmentedOption name="shape" value="16:10">
            16:10
          </SegmentedOption>
          <SegmentedOption name="shape" value="21:9">
            21:9
          </SegmentedOption>
        </Segmented>
      </FieldSet>
    ),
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
    about: "Without a question in sight, `label` names it for a screen reader.",
    react: (
      <Segmented label="State">
        <SegmentedOption name="state" value="all">
          All
        </SegmentedOption>
        <SegmentedOption name="state" value="waiting" defaultChecked>
          To review
        </SegmentedOption>
        <SegmentedOption name="state" value="running">
          In progress
        </SegmentedOption>
        <SegmentedOption name="state" value="done">
          Done
        </SegmentedOption>
      </Segmented>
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
      <Segmented label="View" variant="underline">
        <SegmentedOption name="view" value="assembled" defaultChecked>
          Assembled
        </SegmentedOption>
        <SegmentedOption name="view" value="parts">
          Parts
        </SegmentedOption>
        <SegmentedOption name="view" value="plate">
          On the plate
        </SegmentedOption>
      </Segmented>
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
      <SegmentedNav label="Tasks">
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
      <Segmented label="Quality">
        <SegmentedOption name="quality" value="draft">
          Draft
        </SegmentedOption>
        <SegmentedOption name="quality" value="normal" defaultChecked>
          Normal
        </SegmentedOption>
        <SegmentedOption name="quality" value="fine" disabled>
          Fine
        </SegmentedOption>
      </Segmented>
    ),
    html: `<div class="fp-segmented" role="radiogroup" aria-label="Quality">
  <label class="fp-segmented-item"><input type="radio" name="quality" value="draft">Draft</label>
  <label class="fp-segmented-item"><input type="radio" name="quality" value="normal" checked>Normal</label>
  <label class="fp-segmented-item"><input type="radio" name="quality" value="fine" disabled>Fine</label>
</div>`,
  },
]);
