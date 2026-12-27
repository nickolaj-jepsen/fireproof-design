Put the masthead first in the `<body>` of every page. It says which site this is. A line runs from the name to the links,
and lies under them when the page scrolls. An app that fills the window puts a [nav](../nav/) in a [panel](../panels/)
instead.

## Rules

- **5 links at most, of one word each.** That many fit on a phone, so nothing has to hide behind a menu. More pages
  than that belong in a [list](../list/) on one of them.
- **Mark where the reader is.** `aria-current="page"` on the link to this page, and `aria-current="true"` on the link to
  the part it's in. The line in the accent comes from there.
- **The name goes to the front page.** Don't add a "Home" link that does the same.
- **One tool at the end**, in `end` or `fp-masthead-end`, for the whole site, such as search. A tool for one page
  belongs on that page, and the [theme picker](../theme/) in the [footer](../footer/).
- **A logo goes before the name**, in `logo` or in the link of the name. Without one the name stands alone.
- **Let it scroll away only when the page has a bar of its own** that has to stay in view, with `position="static"` or
  `data-position="static"`. 2 bars leave little room for what the reader came for. A [rail](../page/) still leaves room
  for the masthead, so set `--fp-mast` on the `Page`, or on `fp-page`, to the height of that bar, or to `0px` when it
  doesn't stand above the rail.

## Without script

Everything in it works without script, and so does the movement of the line. In a browser without scroll-driven
animations, such as Firefox before 159, the line is under the words from the start.

On a phone, 3 links or more get a row of their own, and so do any with something at the end. That row stays when the
name scrolls away, and the name comes back when the keyboard gets to it. Links are never cut off or hidden. On a phone
held sideways the whole masthead scrolls away, because it would take a tenth of the screen.

## From page to page

When the reader follows a link to another page of the site, the mark moves to the new link and the page fades. That is a
view transition, and a browser without them shows the new page at once. With reduced motion there is none. The
masthead has the names `fp-masthead` and `fp-masthead-mark` in it, so a router that makes such transitions gets the same.
To turn it off for a whole site:

```css
@view-transition {
  navigation: none;
}
```

## For the keyboard and screen readers

The first Tab on a page shows "Skip to content". It goes to the element with the id `main`, which the main part of the
[page](../page/) needs to have. The links are a `<nav>` with a label, because a page often has more than one.
