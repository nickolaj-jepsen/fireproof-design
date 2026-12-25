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

The first element is a list of links, and each goes to the id of a panel. The panels come after it, each with a heading
that says the same as its tab. That is a list of links and some sections, which works as it is. The script makes tabs of
it and hides the headings.

Give `Tabs` an `aria-label` and the `tabs` as data. In React the `content` of each is in there too, and in Astro it goes in
the slot with the `id` of the tab. Or write the parts inside it, for panels with a lot in them: a `TabList` with a `Tab` for
each `TabPanel`. The `panel` of a tab is the `id` of its panel.

In React, when something else on the page opens a tab too, let your state hold the `id` of the open one, in `value` and
`onValueChange`. It then does without the script.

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
the roles and the names, and keeps the panels that are closed out of reach. Say what the choice is in `aria-label`. In
HTML it goes on the list.
