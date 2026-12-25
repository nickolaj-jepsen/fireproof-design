Use breadcrumbs on a page that is 2 or more levels below the front page, so a reader who came from a search can find
the page above it. A page the [masthead](../masthead/) already links to doesn't need them.

## Rules

- **Above the title, in the [intro](../intro/).** Give them to its `breadcrumbs`, or put them first in `fp-intro`. The
  trail ends at the title, so they are read as one line.
- **Follow the site, not the visit.** The trail is the same however the reader got here. The back button does the rest.
- **Leave out the front page.** The name in the masthead already goes there.
- **Leave out the current page when its title is right below.** Saying it twice only takes space. Keep it where the
  title is further away, such as in an app.
- **Use the name each page has**, so the reader knows it on arrival. Don't shorten it.

## For screen readers

It's a `<nav>` around an ordered list, so a screen reader says how many steps there are. Its name is in `aria-label`,
and `label` changes it from "Breadcrumbs". The slashes are drawn by CSS and not read out. The current page is a
`Breadcrumb` without an `href`, or a `<span>` with `aria-current="page"`.
