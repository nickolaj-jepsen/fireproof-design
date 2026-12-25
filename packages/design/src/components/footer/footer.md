End every page of a site with a footer, so the reader can see that the page is complete. It holds what is true for the
whole site. An app that fills the window doesn't need one.

## Rules

- **Keep it to a line of links and a line of text**, in `links` or `fp-footer-links`, and in `fp-footer-text`. Nobody
  reads a map of the site down here.
- **Don't repeat the masthead.** Put only what isn't up there: the license, the source, a feed.
- **Put the [theme picker](../theme/) at the end**, in `end` or `fp-footer-end`. It is set once and then left alone, so
  it doesn't need a place at the top.
- **Say what the page was built from**, when it is built from a repository. It answers "is this up to date?".

## Where it goes

Right in the `<body>`, after the [page](../page/). It brings the same space at the sides, so its line starts and ends
where the content does.

## For screen readers

A `<footer>` right in the body is a landmark. The links are a `<nav>` with a label of their own, so they aren't mixed up
with the ones in the masthead.
