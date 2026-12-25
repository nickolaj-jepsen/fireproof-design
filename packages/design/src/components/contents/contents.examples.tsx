import { examples } from "../../contract.ts";
import { Contents } from "./contents.tsx";

const text = {
  height: "16rem",
  overflowY: "auto",
  paddingInlineEnd: "var(--fp-space-4)",
  fontSize: "var(--fp-size-ui)",
  lineHeight: "var(--fp-line-ui)",
} as const;
const textHtml =
  'style="height:16rem;overflow-y:auto;padding-inline-end:var(--fp-space-4);font-size:var(--fp-size-ui);line-height:var(--fp-line-ui)"';
const heading = { paddingBlock: "var(--fp-space-3) var(--fp-space-1)" } as const;
const headingHtml = 'style="padding-block:var(--fp-space-3) var(--fp-space-1)"';

export default examples([
  {
    name: "In a rail",
    about: "It has 2 levels. The mark is on the heading the reader is at.",
    react: (
      <div style={{ maxWidth: "18rem" }}>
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
      </div>
    ),
    html: `<div style="max-width:18rem">
  <nav class="fp-contents" aria-label="On this page" data-fp-contents>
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
  </nav>
</div>`,
  },
  {
    name: "With its text",
    about: "Scroll the text, or use a link. The last sections are short and still get their turn.",
    react: (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
          gap: "var(--fp-space-5)",
        }}
      >
        <Contents
          label="In this story"
          headings={[
            { depth: 2, slug: "boat", text: "From a boat" },
            { depth: 2, slug: "ridges", text: "The ridges" },
            { depth: 2, slug: "morning", text: "Morning" },
            { depth: 2, slug: "sizes", text: "Sizes" },
          ]}
        />
        <div style={text} tabIndex={0} role="region" aria-label="Fog on the fjord">
          <h2 id="boat" style={heading}>
            <strong>From a boat</strong>
          </h2>
          <p>
            The ridges come from a map of the coast, seen from a boat 2 km out. Each one is a little
            lighter than the one before it, the way fog takes the dark out of a mountain.
          </p>
          <h2 id="ridges" style={heading}>
            <strong>The ridges</strong>
          </h2>
          <p>
            The first version had 7. They made one gray area on a phone, so only 3 are left. The
            nearest one is the darkest, and that is where the eye starts.
          </p>
          <h2 id="morning" style={heading}>
            <strong>Morning</strong>
          </h2>
          <p>In the light theme the same picture turns into a morning.</p>
          <h2 id="sizes" style={heading}>
            <strong>Sizes</strong>
          </h2>
          <p>A tall one for a phone, and 2 wide ones for a desk.</p>
        </div>
      </div>
    ),
    html: `<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(min(100%, 14rem), 1fr));gap:var(--fp-space-5)">
  <nav class="fp-contents" aria-label="In this story" data-fp-contents>
    <p class="fp-contents-title" aria-hidden="true">In this story</p>
    <ul role="list">
      <li><a class="fp-contents-link" href="#boat">From a boat</a></li>
      <li><a class="fp-contents-link" href="#ridges">The ridges</a></li>
      <li><a class="fp-contents-link" href="#morning">Morning</a></li>
      <li><a class="fp-contents-link" href="#sizes">Sizes</a></li>
    </ul>
  </nav>
  <div ${textHtml} tabindex="0" role="region" aria-label="Fog on the fjord">
    <h2 id="boat" ${headingHtml}><strong>From a boat</strong></h2>
    <p>The ridges come from a map of the coast, seen from a boat 2 km out. Each one is a little lighter than the one before it, the way fog takes the dark out of a mountain.</p>
    <h2 id="ridges" ${headingHtml}><strong>The ridges</strong></h2>
    <p>The first version had 7. They made one gray area on a phone, so only 3 are left. The nearest one is the darkest, and that is where the eye starts.</p>
    <h2 id="morning" ${headingHtml}><strong>Morning</strong></h2>
    <p>In the light theme the same picture turns into a morning.</p>
    <h2 id="sizes" ${headingHtml}><strong>Sizes</strong></h2>
    <p>A tall one for a phone, and 2 wide ones for a desk.</p>
  </div>
</div>`,
  },
]);
