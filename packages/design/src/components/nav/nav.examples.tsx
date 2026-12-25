import { examples } from "../../contract.ts";
import { Nav, NavGroup, NavLink } from "./nav.tsx";

const side = { maxWidth: "13rem" } as const;
const sideHtml = 'style="max-width:13rem"';

export default examples([
  {
    name: "A list of pages",
    about:
      "The words keep the edge of what is around them. The fill of the current one reaches past.",
    react: (
      <div style={side}>
        <Nav aria-label="Theme editor">
          <NavLink href="#colors" current>
            Colors
          </NavLink>
          <NavLink href="#typefaces">Typefaces</NavLink>
          <NavLink href="#spacing">Spacing</NavLink>
          <NavLink href="#apps">Apps that use it</NavLink>
        </Nav>
      </div>
    ),
    html: `<div ${sideHtml}>
  <nav class="fp-nav" aria-label="Theme editor">
    <ul role="list">
      <li><a class="fp-nav-link" href="#colors" aria-current="page">Colors</a></li>
      <li><a class="fp-nav-link" href="#typefaces">Typefaces</a></li>
      <li><a class="fp-nav-link" href="#spacing">Spacing</a></li>
      <li><a class="fp-nav-link" href="#apps">Apps that use it</a></li>
    </ul>
  </nav>
</div>`,
  },
  {
    name: "In groups, with counts",
    about:
      "The page being read is a part and isn't in the list, so the link it is under is marked: `aria-current` is `true`.",
    react: (
      <div style={side}>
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
      </div>
    ),
    html: `<div ${sideHtml}>
  <nav class="fp-nav" aria-label="Library">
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
  </nav>
</div>`,
  },
]);
