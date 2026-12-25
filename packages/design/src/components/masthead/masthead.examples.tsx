import { examples } from "../../contract.ts";
import { Button } from "../button/button.tsx";
import { Input } from "../input/input.tsx";
import { Masthead } from "./masthead.tsx";

export default examples([
  {
    name: "Name and links",
    about: "With a few links it stays on one line on a phone too.",
    react: (
      <Masthead name="fireproof">
        <a href="#wallpapers" aria-current="page">
          Wallpapers
        </a>
        <a href="#parts">Parts</a>
      </Masthead>
    ),
    html: `<header class="fp-masthead">
  <a class="fp-masthead-skip" href="#main">Skip to content</a>
  <a class="fp-masthead-brand" href="/"><span class="fp-masthead-mark"></span>fireproof</a>
  <nav class="fp-masthead-nav" aria-label="Site">
    <a href="#wallpapers" aria-current="page">Wallpapers</a>
    <a href="#parts">Parts</a>
  </nav>
</header>`,
  },
  {
    name: "5 links",
    about:
      "The most that fit. On a phone they get a row of their own. `aria-current` is `true` when the reader is on a page further down in that part.",
    react: (
      <Masthead name="fireproof">
        <a href="#walls">Walls</a>
        <a href="#parts" aria-current="true">
          Parts
        </a>
        <a href="#agents">Agents</a>
        <a href="#themes">Themes</a>
        <a href="#about">About</a>
      </Masthead>
    ),
    html: `<header class="fp-masthead">
  <a class="fp-masthead-skip" href="#main">Skip to content</a>
  <a class="fp-masthead-brand" href="/"><span class="fp-masthead-mark"></span>fireproof</a>
  <nav class="fp-masthead-nav" aria-label="Site">
    <a href="#walls">Walls</a>
    <a href="#parts" aria-current="true">Parts</a>
    <a href="#agents">Agents</a>
    <a href="#themes">Themes</a>
    <a href="#about">About</a>
  </nav>
</header>`,
  },
  {
    name: "Icons at the end",
    react: (
      <Masthead
        name="fireproof"
        end={
          <>
            <Button variant="icon" icon="search" title="Search">
              Search
            </Button>
            <Button variant="icon" icon="github" title="Source on GitHub" href="#github">
              Source on GitHub
            </Button>
          </>
        }
      >
        <a href="#wallpapers">Wallpapers</a>
        <a href="#parts" aria-current="page">
          Parts
        </a>
        <a href="#themes">Themes</a>
      </Masthead>
    ),
    html: `<header class="fp-masthead">
  <a class="fp-masthead-skip" href="#main">Skip to content</a>
  <a class="fp-masthead-brand" href="/"><span class="fp-masthead-mark"></span>fireproof</a>
  <nav class="fp-masthead-nav" aria-label="Site">
    <a href="#wallpapers">Wallpapers</a>
    <a href="#parts" aria-current="page">Parts</a>
    <a href="#themes">Themes</a>
  </nav>
  <div class="fp-masthead-end">
    <button type="button" class="fp-button" data-variant="icon" title="Search"><span class="fp-icon" data-icon="search"></span><span class="fp-visually-hidden">Search</span></button>
    <a href="#github" class="fp-button" data-variant="icon" title="Source on GitHub"><span class="fp-icon" data-icon="github"></span><span class="fp-visually-hidden">Source on GitHub</span></a>
  </div>
</header>`,
  },
  {
    name: "A logo and a search field",
    about: "The form works without script. `static` lets the masthead scroll away with the page.",
    react: (
      <Masthead
        name="Tasks"
        logo={
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path fill="var(--fp-accent)" d="M0 1h16v4H0zM0 7h11v4H0zM0 13h6v2H0z" />
          </svg>
        }
        position="static"
        end={
          <form action="/search">
            <Input type="search" name="q" aria-label="Search tasks" placeholder="Search tasks" />
          </form>
        }
      />
    ),
    html: `<header class="fp-masthead" data-position="static">
  <a class="fp-masthead-skip" href="#main">Skip to content</a>
  <a class="fp-masthead-brand" href="/"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="var(--fp-accent)" d="M0 1h16v4H0zM0 7h11v4H0zM0 13h6v2H0z"></path></svg>Tasks</a>
  <div class="fp-masthead-end"><form action="/search"><input class="fp-input" type="search" name="q" aria-label="Search tasks" placeholder="Search tasks"></form></div>
</header>`,
  },
]);
