import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Stack } from "../stack/stack.tsx";
import { Notice } from "./notice.tsx";

export default examples([
  {
    name: "Aside",
    react: (
      <Notice>
        <p>The first build takes a few minutes. After that, only what changed is built again.</p>
      </Notice>
    ),
    html: `<div class="fp-notice">
  <p>The first build takes a few minutes. After that, only what changed is built again.</p>
</div>`,
  },
  {
    name: "Every tone",
    about: "The words say what the color says.",
    react: (
      <Stack>
        <Notice tone="info">
          <p>Version 2 is out. This page is about version 1.</p>
        </Notice>
        <Notice tone="success">
          <p>The theme is saved and used by every app.</p>
        </Notice>
        <Notice tone="warning" title="Not yet printed">
          <p>The model builds, but no one has held one. Sizes may change.</p>
        </Notice>
        <Notice tone="danger" title="This removes the old recordings">
          <p>Anything older than 30 days is deleted, and there is no copy.</p>
        </Notice>
      </Stack>
    ),
    html: `<div class="fp-stack">
  <div class="fp-notice" data-tone="info">
    <p>Version 2 is out. This page is about version 1.</p>
  </div>
  <div class="fp-notice" data-tone="success">
    <p>The theme is saved and used by every app.</p>
  </div>
  <div class="fp-notice" data-tone="warning">
    <p class="fp-notice-title">Not yet printed</p>
    <p>The model builds, but no one has held one. Sizes may change.</p>
  </div>
  <div class="fp-notice" data-tone="danger">
    <p class="fp-notice-title">This removes the old recordings</p>
    <p>Anything older than 30 days is deleted, and there is no copy.</p>
  </div>
</div>`,
  },
  {
    name: "After something went wrong",
    about: 'With `role="alert"` a screen reader says it as soon as it appears.',
    react: (
      <Notice
        tone="danger"
        role="alert"
        actions={
          <>
            <Button variant="underline">Try again</Button>
            <Button variant="underline">Show details</Button>
          </>
        }
      >
        <p>Could not save the theme. Your changes are still here.</p>
      </Notice>
    ),
    html: `<div class="fp-notice" data-tone="danger" role="alert">
  <p>Could not save the theme. Your changes are still here.</p>
  <div class="fp-notice-actions">
    <button type="button" class="fp-button" data-variant="underline">Try again</button>
    <button type="button" class="fp-button" data-variant="underline">Show details</button>
  </div>
</div>`,
  },
  {
    name: "Form errors",
    about: "Above a form after submit: say how many fields need fixing and link to each.",
    react: (
      <Notice tone="danger" role="alert" title="2 things to fix">
        <ul role="list">
          <li>
            <a href="#part-name">Enter a name for the part</a>
          </li>
          <li>
            <a href="#part-width">Width must be at least 10 mm</a>
          </li>
        </ul>
      </Notice>
    ),
    html: `<div class="fp-notice" data-tone="danger" role="alert">
  <p class="fp-notice-title">2 things to fix</p>
  <ul role="list">
    <li><a href="#part-name">Enter a name for the part</a></li>
    <li><a href="#part-width">Width must be at least 10 mm</a></li>
  </ul>
</div>`,
  },
]);
