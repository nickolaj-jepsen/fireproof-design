import { examples } from "../../contract.ts";
import { Action } from "../action/action.tsx";
import { Breadcrumb, Breadcrumbs } from "../breadcrumbs/breadcrumbs.tsx";
import { Button } from "../button/button.tsx";
import { State } from "../state/state.tsx";
import { Intro } from "./intro.tsx";

export default examples([
  {
    name: "Title and lead",
    about: "Most pages need no more than this.",
    react: (
      <Intro
        title="Parts for the workshop"
        lead={
          <>
            Small things that keep a workshop in order. Print them as they are, or{" "}
            <a href="#sizes">change the sizes</a> first.
          </>
        }
      />
    ),
    html: `<header class="fp-intro">
  <h1 class="fp-intro-title">Parts for the workshop</h1>
  <p class="fp-intro-lead">Small things that keep a workshop in order. Print them as they are, or <a href="#sizes">change the sizes</a> first.</p>
</header>`,
  },
  {
    name: "Everything it can hold",
    about: "From the top: where it is, what it is, the facts, and what to do.",
    react: (
      <Intro
        breadcrumbs={
          <Breadcrumbs>
            <Breadcrumb href="#parts">Parts</Breadcrumb>
          </Breadcrumbs>
        }
        title="Bag comb"
        lead="A strip for a pegboard that keeps 6 bags apart, so you can see what you have."
        meta={
          <>
            <State state="warning">Not yet printed</State>
            <span>180 × 42 mm</span>
            <span>2026-11-30</span>
          </>
        }
        actions={
          <>
            <Action icon="download" hint="1.2 MB" href="#bag-comb.stl">
              Download STL
            </Action>
            <Button variant="underline" href="#source">
              See the source
            </Button>
          </>
        }
      />
    ),
    html: `<header class="fp-intro">
  <nav class="fp-breadcrumbs" aria-label="Breadcrumbs">
    <ol role="list">
      <li><a href="#parts">Parts</a></li>
    </ol>
  </nav>
  <h1 class="fp-intro-title">Bag comb</h1>
  <p class="fp-intro-lead">A strip for a pegboard that keeps 6 bags apart, so you can see what you have.</p>
  <div class="fp-intro-meta">
    <span class="fp-state" data-state="warning">Not yet printed</span>
    <span>180 × 42 mm</span>
    <span>2026-11-30</span>
  </div>
  <div class="fp-intro-actions">
    <a class="fp-action" href="#bag-comb.stl">
      <span class="fp-icon" data-icon="download"></span>
      <span class="fp-action-label">Download STL</span>
      <span class="fp-action-hint">1.2 MB</span>
    </a>
    <a href="#source" class="fp-button" data-variant="underline">See the source</a>
  </div>
</header>`,
  },
  {
    name: "A name that is typed",
    about: "In mono, so each character can be told apart.",
    react: (
      <Intro
        code
        title="fireproof-theme-editor"
        lead="Change the colors of every app at once, and see them before you save."
        meta={
          <>
            <span>1.4.0</span>
            <span>GPL-3.0</span>
          </>
        }
      />
    ),
    html: `<header class="fp-intro">
  <h1 class="fp-intro-title"><code>fireproof-theme-editor</code></h1>
  <p class="fp-intro-lead">Change the colors of every app at once, and see them before you save.</p>
  <div class="fp-intro-meta"><span>1.4.0</span><span>GPL-3.0</span></div>
</header>`,
  },
  {
    name: "A long title",
    about: "The lines are made about as long as each other.",
    react: (
      <Intro
        title="Move the settings out of the menu and onto their own page"
        meta={
          <>
            <State state="running">In progress</State>
            <span>agents</span>
            <span>12 min</span>
          </>
        }
      />
    ),
    html: `<header class="fp-intro">
  <h1 class="fp-intro-title">Move the settings out of the menu and onto their own page</h1>
  <div class="fp-intro-meta">
    <span class="fp-state" data-state="running">In progress</span>
    <span>agents</span>
    <span>12 min</span>
  </div>
</header>`,
  },
]);
