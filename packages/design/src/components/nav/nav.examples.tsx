import { examples } from "../../contract.ts";
import { Nav, NavGroup, NavLink } from "./nav.tsx";

export default examples([
  {
    name: "A list of pages",
    about:
      "In a sidebar. The words keep the edge of what is around them. The fill of the current one reaches past.",
    frame: { "data-place": "rail" },
    react: (
      <Nav aria-label="Theme editor">
        <NavLink href="#colors" current>
          Colors
        </NavLink>
        <NavLink href="#typefaces">Typefaces</NavLink>
        <NavLink href="#spacing">Spacing</NavLink>
        <NavLink href="#apps">Apps that use it</NavLink>
      </Nav>
    ),
    html: `<nav class="fp-nav" aria-label="Theme editor">
  <ul role="list">
    <li><a class="fp-nav-link" href="#colors" aria-current="page">Colors</a></li>
    <li><a class="fp-nav-link" href="#typefaces">Typefaces</a></li>
    <li><a class="fp-nav-link" href="#spacing">Spacing</a></li>
    <li><a class="fp-nav-link" href="#apps">Apps that use it</a></li>
  </ul>
</nav>`,
  },
  {
    name: "With icons",
    about:
      "For the tools of an app. The icon is quiet, and the rows are as tall as those of a list.",
    frame: { "data-place": "rail" },
    react: (
      <Nav aria-label="Tasks">
        <NavLink href="#search" icon="search">
          Search
        </NavLink>
        <NavLink href="#agents" icon="terminal" count={3} current>
          Agents
        </NavLink>
        <NavLink href="#settings" icon="settings">
          Settings
        </NavLink>
      </Nav>
    ),
    html: `<nav class="fp-nav" aria-label="Tasks">
  <ul role="list">
    <li><a class="fp-nav-link" href="#search"><span class="fp-icon" data-icon="search"></span>Search</a></li>
    <li><a class="fp-nav-link" href="#agents" aria-current="page"><span class="fp-icon" data-icon="terminal"></span>Agents <span class="fp-nav-count">3</span></a></li>
    <li><a class="fp-nav-link" href="#settings"><span class="fp-icon" data-icon="settings"></span>Settings</a></li>
  </ul>
</nav>`,
  },
  {
    name: "In groups, with counts",
    about:
      "In a sidebar. The page being read is a part and isn't in the list, so the link it is under is marked: `aria-current` is `true`.",
    frame: { "data-place": "rail" },
    react: (
      <Nav aria-label="Library">
        <NavLink href="#new">New this week</NavLink>
        <NavGroup title="Printed parts">
          <NavLink href="#kitchen" count={6}>
            Kitchen
          </NavLink>
          <NavLink href="#workshop" count={14} current="true">
            Workshop
          </NavLink>
          <NavLink href="#desk" count={9}>
            Desk
          </NavLink>
        </NavGroup>
        <NavGroup title="Wallpapers">
          <NavLink href="#fjords" count={21}>
            Fjords
          </NavLink>
          <NavLink href="#forests-after-rain" count={128}>
            Forests after rain
          </NavLink>
        </NavGroup>
      </Nav>
    ),
    html: `<nav class="fp-nav" aria-label="Library">
  <ul role="list">
    <li><a class="fp-nav-link" href="#new">New this week</a></li>
    <li class="fp-nav-group">
      <span class="fp-nav-title">Printed parts</span>
      <ul role="list">
        <li><a class="fp-nav-link" href="#kitchen">Kitchen <span class="fp-nav-count">6</span></a></li>
        <li><a class="fp-nav-link" href="#workshop" aria-current="true">Workshop <span class="fp-nav-count">14</span></a></li>
        <li><a class="fp-nav-link" href="#desk">Desk <span class="fp-nav-count">9</span></a></li>
      </ul>
    </li>
    <li class="fp-nav-group">
      <span class="fp-nav-title">Wallpapers</span>
      <ul role="list">
        <li><a class="fp-nav-link" href="#fjords">Fjords <span class="fp-nav-count">21</span></a></li>
        <li><a class="fp-nav-link" href="#forests-after-rain">Forests after rain <span class="fp-nav-count">128</span></a></li>
      </ul>
    </li>
  </ul>
</nav>`,
  },
]);
