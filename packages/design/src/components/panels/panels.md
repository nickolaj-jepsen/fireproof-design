Use panels for a page or an app with many sections that people look at side by side: settings, an overview, a list
beside one of its things. Text that is read from top to bottom doesn't need them. There, space and a heading say the
same with less.

## Rules

- **Panels are for the whole page or not at all.** Everything stands on one: lines and fills hardly show on the
  backdrop. Set `data-surface="panels"` on `html` when every page of a site has them.
- **Nothing in a panel is another box.** Set things apart with space or a hairline. That is also why an
  [item](../item/) is never a card here.
- **Give each panel a title that names what is in it:** "To review", not "Overview". Leave it out when the content says
  it itself, such as a single picture.
- **Actions in the head are for the whole panel**, in `actions`, or after the title in `fp-panels-head`. They are
  underlined, 2 at most. An action for one row stands in the row.
- **Text starts on one edge.** The title and what is under it are 16px from the edge of the panel. Only a picture, a
  map or code goes all the way out, with `flush`, or `data-flush` on the body. A picture alone in there fills the
  panel, and with `fill` its edges are cut off. Put it in a `div` to scroll to all of it.

## Layouts

Set `layout`, or `data-layout`:

| Value     | What you get                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------ |
| Not set   | One column                                                                                       |
| `sidebar` | The first panel beside the second. Under 34rem they stand under each other                       |
| `grid`    | Equal columns, as many as fit. `span="all"`, or `data-span="all"`, gives a panel the whole width |

`side` sets how wide the first panel is in `sidebar`, and `column` the least a column takes in `grid`. In HTML they are
`--fp-panels-side` and `--fp-panels-column`. To split a part again, put another `Panels`, or `fp-panels`, in its place.
The gaps stay the same.

In a narrow place a long list pushes the other panel out of sight, and choosing a row then seems to do nothing. Give each
thing an address of its own, and show only the list or only the thing there, with a link back.

## An app that fills the window

With `fill`, or `data-fill`, the area is as tall as the window, and each panel scrolls on its own. A hairline shows up
under a head when something has gone under it. If there is a bar above the area, set `height`, or `--fp-panels-height`,
to what is left, such as `calc(100dvh - var(--fp-mast))`. In a window under 40rem the page scrolls as usual, because 2
scrolling areas on a phone get in the way of each other.

## For the keyboard and screen readers

A body that scrolls and has links or controls in it can be reached through them. One with only text needs
`tabindex="0"`, `role="region"` and a name, or someone without a mouse can't scroll it. `Panel` takes them in `bodyProps`.

When the panels are all of the page, make them the `<main>` with the id `main`, or set `as="main"`, so that "Skip to
content" has somewhere to go. A panel is a `<section>`. `as` makes it an `<aside>`, which needs an `aria-label`, or a
`<div>` around a [nav](../nav/), which has a label already.
