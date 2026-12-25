Start every page with an intro. It answers 3 questions in the order people ask them: what is this, is it right for
me, and what can I do with it. For a part of the page further down, use a [section](../section/).

## Rules

- **The title is the thing's own name:** "Bag comb", not "Welcome to the bag comb". One `<h1>` on a page.
- **The lead says what it is in 1 or 2 sentences**, so that someone who came from a search can stop reading there.
- **At most 4 facts**, in `meta` or `fp-intro-meta`, and only those people choose by. The rest go further down the page.
- **One [action](../action/), first**, in `actions` or `fp-intro-actions`. Beside it at most 2 underlined
  [buttons](../button/). A page for reading has none.
- **Set `code` for a name people type**, such as a package or a command, or put it in a `<code>` in the `<h1>`. Nothing
  else gets it.
- **Don't cut a long title.** It wraps, and the lines are balanced.
- **[Breadcrumbs](../breadcrumbs/) go above the title**, in `breadcrumbs`, or first in the `<header>`.

## For screen readers

People jump to the `<h1>` to hear where they are, so it has to make sense without the rest. A state goes with the facts
and not in the title, or it's read out as part of the name.
