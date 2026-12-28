import { examples } from "../../contract.ts";
import { Action } from "../action/action.tsx";
import { Breadcrumb, Breadcrumbs } from "../breadcrumbs/breadcrumbs.tsx";
import { Details } from "../details/details.tsx";
import { Fact, Facts } from "../facts/facts.tsx";
import { Intro } from "../intro/intro.tsx";
import { List, ListRow } from "../list/list.tsx";
import { Nav, NavGroup, NavLink } from "../nav/nav.tsx";
import { Section } from "../section/section.tsx";
import { State } from "../state/state.tsx";
import { Page, PageMain, PageRail } from "./page.tsx";

export default examples([
  {
    name: "Without a rail",
    about: "The main part is as wide as the page. Text in it keeps its own measure.",
    frame: { "data-place": "window" },
    react: (
      <Page>
        <PageMain>
          <Intro
            title="Parts for the workshop"
            lead="Small things that keep a workshop in order. Print them as they are, or change the sizes first."
          />
          <Section title="Parts" count={2}>
            <List>
              <ListRow
                name="Bag comb"
                href="#bag-comb"
                text="Keeps 6 bags apart on a pegboard"
                end="2026-11-30"
              />
              <ListRow
                name="Cable clip"
                href="#cable-clip"
                text="Holds one cable to the edge of a desk"
                end="2026-10-04"
              />
            </List>
          </Section>
        </PageMain>
      </Page>
    ),
    html: `<div class="fp-page">
  <main class="fp-page-main" id="main">
    <header class="fp-intro">
      <h1 class="fp-intro-title">Parts for the workshop</h1>
      <p class="fp-intro-lead">Small things that keep a workshop in order. Print them as they are, or change the sizes first.</p>
    </header>
    <section class="fp-section">
      <div class="fp-section-head">
        <h2 class="fp-section-title">Parts</h2>
        <span class="fp-section-count">2</span>
      </div>
      <ul role="list" class="fp-list">
        <li class="fp-list-row">
          <a class="fp-list-name" href="#bag-comb">Bag comb</a>
          <span class="fp-list-text">Keeps 6 bags apart on a pegboard</span>
          <span class="fp-list-end">2026-11-30</span>
        </li>
        <li class="fp-list-row">
          <a class="fp-list-name" href="#cable-clip">Cable clip</a>
          <span class="fp-list-text">Holds one cable to the edge of a desk</span>
          <span class="fp-list-end">2026-10-04</span>
        </li>
      </ul>
    </section>
  </main>
</div>`,
  },
  {
    name: "Facts in a rail",
    about:
      "The rail stays in view while the page scrolls. Where it doesn't fit, it goes below. On a page of its own the id is `main`, which is what `PageMain` sets.",
    frame: { "data-place": "window" },
    react: (
      <Page>
        <PageMain id="main-facts">
          <Intro
            breadcrumbs={
              <Breadcrumbs>
                <Breadcrumb href="#parts">Parts</Breadcrumb>
              </Breadcrumbs>
            }
            title="Bag comb"
            lead="A strip for a pegboard that keeps 6 bags apart, so you can see what you have."
            actions={
              <Action icon="download" href="#bag-comb.stl">
                Download STL
              </Action>
            }
          />
          <p>
            Print the small test piece first. It takes 20 minutes and shows which size holds your
            bags without tearing them. Then print one strip for every 6 bags.
          </p>
        </PageMain>
        <PageRail as="aside" aria-label="Facts">
          <Facts>
            <Fact label="Size" mono>
              180 × 42 mm
            </Fact>
            <Fact label="Print time" mono>
              2 h 40 min
            </Fact>
            <Fact label="Material">PETG</Fact>
          </Facts>
        </PageRail>
      </Page>
    ),
    html: `<div class="fp-page">
  <main class="fp-page-main" id="main-facts">
    <header class="fp-intro">
      <nav class="fp-breadcrumbs" aria-label="Breadcrumbs">
        <ol role="list">
          <li><a href="#parts">Parts</a></li>
        </ol>
      </nav>
      <h1 class="fp-intro-title">Bag comb</h1>
      <p class="fp-intro-lead">A strip for a pegboard that keeps 6 bags apart, so you can see what you have.</p>
      <div class="fp-intro-actions"><a class="fp-action" href="#bag-comb.stl"><span class="fp-icon" data-icon="download"></span><span class="fp-action-label">Download STL</span></a></div>
    </header>
    <p>Print the small test piece first. It takes 20 minutes and shows which size holds your bags without tearing them. Then print one strip for every 6 bags.</p>
  </main>
  <aside class="fp-page-rail" aria-label="Facts">
    <dl class="fp-facts">
      <div><dt>Size</dt><dd data-mono>180 × 42 mm</dd></div>
      <div><dt>Print time</dt><dd data-mono>2 h 40 min</dd></div>
      <div><dt>Material</dt><dd>PETG</dd></div>
    </dl>
  </aside>
</div>`,
  },
  {
    name: "Pages in a rail at the start",
    about:
      "First in the markup, so it goes above the main part where it doesn't fit beside it. Here too the id is `main` on a page of its own.",
    frame: { "data-place": "window" },
    react: (
      <Page rail="start">
        <PageRail>
          <Nav aria-label="Guides">
            <NavLink href="#first">Print your first part</NavLink>
            <NavLink href="#material" current>
              Choose a material
            </NavLink>
            <NavLink href="#sizes">Change the sizes</NavLink>
          </Nav>
        </PageRail>
        <PageMain id="main-guides">
          <Intro
            title="Choose a material"
            lead="PLA is easy to print. PETG is stronger, and bends before it breaks."
          />
          <p>
            Use PETG for anything that holds weight. The hooks of the bag comb are too weak in PLA,
            and give way after a few weeks.
          </p>
        </PageMain>
      </Page>
    ),
    html: `<div class="fp-page" data-rail="start">
  <div class="fp-page-rail">
    <nav class="fp-nav" aria-label="Guides">
      <ul role="list">
        <li><a class="fp-nav-link" href="#first">Print your first part</a></li>
        <li><a class="fp-nav-link" href="#material" aria-current="page">Choose a material</a></li>
        <li><a class="fp-nav-link" href="#sizes">Change the sizes</a></li>
      </ul>
    </nav>
  </div>
  <main class="fp-page-main" id="main-guides">
    <header class="fp-intro">
      <h1 class="fp-intro-title">Choose a material</h1>
      <p class="fp-intro-lead">PLA is easy to print. PETG is stronger, and bends before it breaks.</p>
    </header>
    <p>Use PETG for anything that holds weight. The hooks of the bag comb are too weak in PLA, and give way after a few weeks.</p>
  </main>
</div>`,
  },
  {
    name: "A long nav that folds",
    about:
      "One line above the text, so the page doesn't open with a screen of links. Beside the text the nav is open, and the line is gone.",
    frame: { "data-place": "window" },
    react: (
      <Page rail="start">
        <PageRail>
          <Details summary="All guides">
            <Nav aria-label="Guides">
              <NavGroup title="Print">
                <NavLink href="#first-part">Print your first part</NavLink>
                <NavLink href="#strength" current>
                  Make a part stronger
                </NavLink>
                <NavLink href="#supports">Print without supports</NavLink>
                <NavLink href="#colors">Use 2 colors</NavLink>
              </NavGroup>
              <NavGroup title="Change">
                <NavLink href="#bag-size">Fit another bag</NavLink>
                <NavLink href="#pegboard">Fit another pegboard</NavLink>
                <NavLink href="#labels">Put words on a part</NavLink>
                <NavLink href="#share">Share your version</NavLink>
              </NavGroup>
            </Nav>
          </Details>
        </PageRail>
        <PageMain id="main-strength">
          <Intro
            title="Make a part stronger"
            lead="A part breaks between its layers, so how it lies on the plate matters most."
          />
          <p>
            Lay the hooks of the bag comb flat. The layers then run along them, and the weight of
            the bags can't pull them apart.
          </p>
        </PageMain>
      </Page>
    ),
    html: `<div class="fp-page" data-rail="start">
  <div class="fp-page-rail">
    <details class="fp-details">
      <summary class="fp-details-summary">All guides</summary>
      <div class="fp-details-body">
        <nav class="fp-nav" aria-label="Guides">
          <ul role="list">
            <li class="fp-nav-group">
              <span class="fp-nav-title">Print</span>
              <ul role="list">
                <li><a class="fp-nav-link" href="#first-part">Print your first part</a></li>
                <li><a class="fp-nav-link" href="#strength" aria-current="page">Make a part stronger</a></li>
                <li><a class="fp-nav-link" href="#supports">Print without supports</a></li>
                <li><a class="fp-nav-link" href="#colors">Use 2 colors</a></li>
              </ul>
            </li>
            <li class="fp-nav-group">
              <span class="fp-nav-title">Change</span>
              <ul role="list">
                <li><a class="fp-nav-link" href="#bag-size">Fit another bag</a></li>
                <li><a class="fp-nav-link" href="#pegboard">Fit another pegboard</a></li>
                <li><a class="fp-nav-link" href="#labels">Put words on a part</a></li>
                <li><a class="fp-nav-link" href="#share">Share your version</a></li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>
    </details>
  </div>
  <main class="fp-page-main" id="main-strength">
    <header class="fp-intro">
      <h1 class="fp-intro-title">Make a part stronger</h1>
      <p class="fp-intro-lead">A part breaks between its layers, so how it lies on the plate matters most.</p>
    </header>
    <p>Lay the hooks of the bag comb flat. The layers then run along them, and the weight of the bags can't pull them apart.</p>
  </main>
</div>`,
  },
  {
    name: "A title above both",
    about:
      "For facts that should come right after the title on a phone. The page is the `main`, so the title is still in it, and it has the id `main` on a page of its own.",
    frame: { "data-place": "window" },
    react: (
      <Page as="main" id="main-task">
        <Intro title="Move the settings onto their own page" />
        <PageRail>
          <Facts>
            <Fact label="State">
              <State state="running">In progress</State>
            </Fact>
            <Fact label="Started" mono>
              12 min ago
            </Fact>
          </Facts>
        </PageRail>
        <PageMain as="div">
          <p>
            The menu has 14 choices now, and most people open it for the same 2. Those stay. The
            rest get a page, with a search field at the top.
          </p>
        </PageMain>
      </Page>
    ),
    html: `<main class="fp-page" id="main-task">
  <header class="fp-intro">
    <h1 class="fp-intro-title">Move the settings onto their own page</h1>
  </header>
  <div class="fp-page-rail">
    <dl class="fp-facts">
      <div><dt>State</dt><dd><span class="fp-state" data-state="running">In progress</span></dd></div>
      <div><dt>Started</dt><dd data-mono>12 min ago</dd></div>
    </dl>
  </div>
  <div class="fp-page-main">
    <p>The menu has 14 choices now, and most people open it for the same 2. Those stay. The rest get a page, with a search field at the top.</p>
  </div>
</main>`,
  },
]);
