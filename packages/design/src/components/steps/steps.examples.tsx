import { examples } from "../../contract.ts";
import { Section } from "../section/section.tsx";
import { State } from "../state/state.tsx";
import { Step, StepLine, Steps } from "./steps.tsx";

export default examples([
  {
    name: "The log of a task",
    about: "The step that needs someone is open. The others say how they went.",
    react: (
      <Steps>
        <Step name="bag-comb.scad" end={<State state="warning">Too wide</State>} open>
          <StepLine end="182 mm">Width</StepLine>
          <StepLine end="180 mm">Print bed</StepLine>
        </Step>
        <Step name="cable-clip.scad" end="Fits">
          <StepLine end="24 mm">Width</StepLine>
          <StepLine end="180 mm">Print bed</StepLine>
        </Step>
        <Step name="lamp-foot.scad" end="Fits">
          <StepLine end="120 mm">Width</StepLine>
          <StepLine end="180 mm">Print bed</StepLine>
        </Step>
      </Steps>
    ),
    html: `<div class="fp-steps">
  <details class="fp-steps-step" open>
    <summary class="fp-steps-head"><span class="fp-steps-name">bag-comb.scad</span> <span class="fp-steps-end"><span class="fp-state" data-state="warning">Too wide</span></span></summary>
    <ul role="list" class="fp-steps-lines">
      <li><span>Width</span> <span class="fp-steps-end">182 mm</span></li>
      <li><span>Print bed</span> <span class="fp-steps-end">180 mm</span></li>
    </ul>
  </details>
  <details class="fp-steps-step">
    <summary class="fp-steps-head"><span class="fp-steps-name">cable-clip.scad</span> <span class="fp-steps-end">Fits</span></summary>
    <ul role="list" class="fp-steps-lines">
      <li><span>Width</span> <span class="fp-steps-end">24 mm</span></li>
      <li><span>Print bed</span> <span class="fp-steps-end">180 mm</span></li>
    </ul>
  </details>
  <details class="fp-steps-step">
    <summary class="fp-steps-head"><span class="fp-steps-name">lamp-foot.scad</span> <span class="fp-steps-end">Fits</span></summary>
    <ul role="list" class="fp-steps-lines">
      <li><span>Width</span> <span class="fp-steps-end">120 mm</span></li>
      <li><span>Print bed</span> <span class="fp-steps-end">180 mm</span></li>
    </ul>
  </details>
</div>`,
  },
  {
    name: "While it runs",
    about:
      "The line under the heading fills up as the steps are done. A step that has not started has nothing to open.",
    react: (
      <Section id="log" title="Log" end="4 of 7 checks">
        <Steps value={4} max={7} barLabel="Checks done">
          <Step name="tokens.ts" end="4 of 4">
            <StepLine end="36 passed">Roles in light</StepLine>
            <StepLine end="36 passed">Roles in dark</StepLine>
            <StepLine end="4 passed">Accent presets</StepLine>
            <StepLine end="10 passed">Code colors</StepLine>
          </Step>
          <Step name="components" end="0 of 3" open>
            <StepLine end="212 of 556">Light</StepLine>
            <StepLine>Dark is next, then forced colors</StepLine>
          </Step>
          <Step name="astro" end="Waiting" />
        </Steps>
      </Section>
    ),
    html: `<section class="fp-section" id="log" aria-labelledby="log-title">
  <div class="fp-section-head">
    <h2 class="fp-section-title" id="log-title">Log</h2>
    <div class="fp-section-end">4 of 7 checks</div>
  </div>
  <div class="fp-steps">
    <progress class="fp-steps-bar" value="4" max="7" aria-label="Checks done"></progress>
    <details class="fp-steps-step">
      <summary class="fp-steps-head"><span class="fp-steps-name">tokens.ts</span> <span class="fp-steps-end">4 of 4</span></summary>
      <ul role="list" class="fp-steps-lines">
        <li><span>Roles in light</span> <span class="fp-steps-end">36 passed</span></li>
        <li><span>Roles in dark</span> <span class="fp-steps-end">36 passed</span></li>
        <li><span>Accent presets</span> <span class="fp-steps-end">4 passed</span></li>
        <li><span>Code colors</span> <span class="fp-steps-end">10 passed</span></li>
      </ul>
    </details>
    <details class="fp-steps-step" open>
      <summary class="fp-steps-head"><span class="fp-steps-name">components</span> <span class="fp-steps-end">0 of 3</span></summary>
      <ul role="list" class="fp-steps-lines">
        <li><span>Light</span> <span class="fp-steps-end">212 of 556</span></li>
        <li><span>Dark is next, then forced colors</span></li>
      </ul>
    </details>
    <div class="fp-steps-step">
      <div class="fp-steps-head"><span class="fp-steps-name">astro</span> <span class="fp-steps-end">Waiting</span></div>
    </div>
  </div>
</section>`,
  },
]);
