Put the masthead first in the `<body>` of every page. It says which site this is, and the line under it is the strongest
on the page. An app that fills the window puts a [nav](../nav/) in a [panel](../panels/) instead.

## Rules

- **5 links at most, of one word each.** That many fit on a phone, so nothing has to hide behind a menu. More pages
  than that belong in a [list](../list/) on one of them.
- **Mark where the reader is.** `aria-current="page"` on the link to this page, and `aria-current="true"` on the link to
  the part it's in. The line in the accent comes from there.
- **The name goes to the front page.** Don't add a "Home" link that does the same.
- **One tool at the end**, in `end` or `fp-masthead-end`, for the whole site, such as search. A tool for one page
  belongs on that page, and the [theme picker](../theme/) in the [footer](../footer/).
- **Bar or logo, not both.** The bar is for a site that has no logo.
- **Let it scroll away only when the page has a bar of its own** that has to stay in view, with `position="static"` or
  `data-position="static"`. 2 bars leave little room for what the reader came for. A [rail](../page/) still leaves room
  for the masthead, so set `--fp-mast` on the `Page`, or on `fp-page`, to the height of that bar, or to `0px` when it
  doesn't stand above the rail.

## Without script

Everything in it works without script. On a phone the links get a row of their own when they don't fit beside the name.
They are never cut off or hidden. On a phone held sideways the masthead scrolls away, because it would take a fifth of
the screen.

## For the keyboard and screen readers

The first Tab on a page shows "Skip to content". It goes to the element with the id `main`, which the main part of the
[page](../page/) needs to have. The links are a `<nav>` with a label, because a page often has more than one.
