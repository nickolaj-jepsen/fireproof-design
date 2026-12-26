import { examples } from "../../contract.ts";
import { Panel, Panels } from "../panels/panels.tsx";
import { Prose } from "../prose/prose.tsx";
import { Contents } from "./contents.tsx";

export default examples([
  {
    name: "In a rail",
    about: "It has 2 levels. The mark is on the heading the reader is at.",
    frame: { "data-place": "rail" },
    react: (
      <Contents
        headings={[
          { depth: 2, slug: "why", text: "Why it snaps" },
          { depth: 2, slug: "print", text: "Print it" },
          { depth: 3, slug: "material", text: "Which material" },
          { depth: 3, slug: "supports", text: "Supports, and how to print without them" },
          { depth: 2, slug: "mount", text: "Mount it on the pegboard" },
          { depth: 2, slug: "changelog", text: "Changelog" },
        ]}
      />
    ),
    html: `<nav class="fp-contents" aria-label="On this page" data-fp-contents>
  <p class="fp-contents-title" aria-hidden="true">On this page</p>
  <ul role="list">
    <li><a class="fp-contents-link" href="#why">Why it snaps</a></li>
    <li>
      <a class="fp-contents-link" href="#print">Print it</a>
      <ul role="list">
        <li><a class="fp-contents-link" href="#material">Which material</a></li>
        <li><a class="fp-contents-link" href="#supports">Supports, and how to print without them</a></li>
      </ul>
    </li>
    <li><a class="fp-contents-link" href="#mount">Mount it on the pegboard</a></li>
    <li><a class="fp-contents-link" href="#changelog">Changelog</a></li>
  </ul>
</nav>`,
  },
  {
    name: "With its text",
    about:
      "Use a link, or scroll the text. The last sections are short and still get their turn. On a phone the whole page scrolls.",
    react: (
      <Panels layout="sidebar" fill height="20rem">
        <Panel as="div">
          <Contents
            label="In this story"
            headings={[
              { depth: 2, slug: "boat", text: "From a boat" },
              { depth: 2, slug: "ridges", text: "The ridges" },
              { depth: 2, slug: "morning", text: "Morning" },
              { depth: 2, slug: "sizes", text: "Sizes" },
            ]}
          />
        </Panel>
        <Panel bodyProps={{ tabIndex: 0, role: "region", "aria-label": "Fog on the fjord" }}>
          <Prose size="small">
            <h2 id="boat">From a boat</h2>
            <p>
              The ridges come from a map of the coast, seen from a boat 2 km out. Each one is a
              little lighter than the one before it, the way fog takes the dark out of a mountain.
            </p>
            <h2 id="ridges">The ridges</h2>
            <p>
              The first version had 7. They made one gray area on a phone, so only 3 are left. The
              nearest one is the darkest, and that is where the eye starts.
            </p>
            <h2 id="morning">Morning</h2>
            <p>In the light theme the same picture turns into a morning.</p>
            <h2 id="sizes">Sizes</h2>
            <p>A tall one for a phone, and 2 wide ones for a desk.</p>
          </Prose>
        </Panel>
      </Panels>
    ),
    html: `<div class="fp-panels" data-surface="panels" data-layout="sidebar" data-fill style="--fp-panels-height:20rem">
  <div class="fp-panels-panel">
    <div class="fp-panels-body">
      <nav class="fp-contents" aria-label="In this story" data-fp-contents>
        <p class="fp-contents-title" aria-hidden="true">In this story</p>
        <ul role="list">
          <li><a class="fp-contents-link" href="#boat">From a boat</a></li>
          <li><a class="fp-contents-link" href="#ridges">The ridges</a></li>
          <li><a class="fp-contents-link" href="#morning">Morning</a></li>
          <li><a class="fp-contents-link" href="#sizes">Sizes</a></li>
        </ul>
      </nav>
    </div>
  </div>
  <section class="fp-panels-panel">
    <div class="fp-panels-body" tabindex="0" role="region" aria-label="Fog on the fjord">
      <div class="fp-prose" data-size="small">
        <h2 id="boat">From a boat</h2>
        <p>The ridges come from a map of the coast, seen from a boat 2 km out. Each one is a little lighter than the one before it, the way fog takes the dark out of a mountain.</p>
        <h2 id="ridges">The ridges</h2>
        <p>The first version had 7. They made one gray area on a phone, so only 3 are left. The nearest one is the darkest, and that is where the eye starts.</p>
        <h2 id="morning">Morning</h2>
        <p>In the light theme the same picture turns into a morning.</p>
        <h2 id="sizes">Sizes</h2>
        <p>A tall one for a phone, and 2 wide ones for a desk.</p>
      </div>
    </div>
  </section>
</div>`,
  },
]);
