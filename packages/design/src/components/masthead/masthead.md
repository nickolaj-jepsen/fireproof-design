Put the masthead first in `<body>` on every site page. Full-window apps use a [nav](../nav/) in [panels](../panels/)
instead.

- **At most 5 one-word links** so nothing collapses into a menu on phones (do not add a "Home" link; the brand link goes
  to `/`). Keep the [theme picker](../theme/) in the [footer](../footer/), not `end`.
- **Skip link:** the first Tab reveals "Skip to content", targeting `#main` on [Page](../page/).
- **With `position="static"` (`data-position="static"`):** sticky [Page](../page/) rails still offset by `--fp-mast`, so
  set `--fp-mast` on `Page` (`fp-page`) to your own sticky bar's height, or `0px` if none sits above the rail.
- **Responsive rows:** on phones, 3 or more links (or any `end` tool) wrap to a sticky second row while the brand scrolls
  away; in landscape on phones, the whole masthead scrolls away.

## Page transitions

Same-site links run a cross-document view transition (named `fp-masthead` and `fp-masthead-mark`, reusable by SPA
routers), disabled automatically under reduced motion. Turn it off site-wide with:

```css
@view-transition {
  navigation: none;
}
```
