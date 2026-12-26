Use tabs when a thing has a few parts and people want one of them at a time: files or settings, one app or another. If
they may want to compare them, or read them all, put the parts under each other with headings. To filter a list or
change a setting, use a [segmented choice](../segmented/).

## Rules

- **The first tab is the one most people want.** It is open when the page loads, and many never open another.
- **Never hide what everyone needs.** A warning or a step in the second tab is not read.
- **1 or 2 words a tab**, that say what is in it. The row stays on one line, and scrolls sideways when it is too
  long. From about 6 tabs a [nav](../nav/) is easier to look through.
- **Don't use them for steps.** Tabs say that the order doesn't matter.
- **No tabs in tabs.** Nobody can tell which row changes what.

## The markup

Give `Tabs` an `aria-label` and put a `Tab` for each part inside it, with an `id` and a `label`. The first element is an
empty `fp-tabs-list`, and the panels come after it, each with a heading that says the same as its tab. The script fills
the list from those headings, hides the headings, and turns the sections into tab panels. Without script the panels
stand under each other.

In React, when something else on the page opens a tab too, let your state hold the `id` of the open one, in `value` and
`onValueChange`.

The blocks in a panel get the space between them from the panel. A block with a margin of its own keeps it.

## In the address

A link to a panel, or to something in one, opens the right tab, also from another page. So does the search of the
browser.

With `url`, or `data-fp-tabs="url"`, the address follows the tab that is chosen. Use it when someone would send that tab
to another person, or expects it after a reload. It adds no step to the back button. Leave it out for a small choice
inside something else, because a page has only 1 address.

## For the keyboard and screen readers

Tab goes to the chosen tab, and from there to its panel. The left and right arrow keys, Home and End go from tab to tab
and open each one right away, as the ARIA practices guide says for panels that are already in the page. The script sets
the roles and the names, and keeps the panels that are closed out of reach. Say what the choice is in `aria-label`.
