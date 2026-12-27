Use panels for a page with many sections that people look at side by side, such as settings or an overview. For a tool
that people have open all day, where the parts belong together, use [panes](#panes): a list, and beside it the thing that
is open. Text that is read from top to bottom needs neither. There, space and a heading say the same with less.

## Rules

- **Panels are for the whole page or not at all.** Everything stands on one: lines and fills hardly show on the
  backdrop. Set `data-surface="panels"` on `html` when every page of a site has them. Panes stand on the ground of the
  page, so they go without it.
- **Nothing in a panel is another box.** Set things apart with space or a hairline. That is also why an
  [item](../item/) is never a card here.
- **Give each panel a title that names what is in it:** "To review", not "Overview". Leave it out when the content says
  it itself, such as a single picture or an [intro](../intro/).
- **Actions in the head are for the whole panel**, in `actions`, or after the title in `fp-panels-head`. In a panel they
  are underlined, 2 at most. The head of a pane is a toolbar, so there they are framed, and the one `primary` stands at
  the end. An action for one row stands in the row.
- **Text starts on one edge.** The title and what is under it are as far from the edge of the panel. Only a picture, a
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

## Panes

Set `variant="panes"`, or `data-variant="panes"`, also on an area inside another one.

- **The thing that is open gets `reading`**, or `data-reading`. Its text is then no wider than a line should be, however
  wide the pane is.
- **A [nav](../nav/) in [details](../details/) is the sidebar**, when the details are all that the pane holds. When the
  area is under 67rem, that pane is a bar across the top instead, and the summary is a button in it that opens the nav.
  Call it "Menu". With `fill`, the open nav takes half of the area at most.
- **That bar stands where a [masthead](../masthead/) would**, so the page has none, and no "Skip to content" either. Put a
  link to the list in the head of the sidebar, with the class `fp-visually-hidden`. It shows when the keyboard gets to
  it, before all of the nav.
- **A second nav in those details is for the whole app**, such as search and settings. It stands at the bottom of the
  sidebar.

The [workspace template](../../../../../apps/docs/src/templates/workspace.tsx) has all of this in a window of its own.

## One at a time in a narrow place

Under each other, a long list pushes the thing it opens out of sight, and choosing a row seems to do nothing. Set
`front`, or `data-front`, on the list. When the area is under 48rem, only the list shows, and a link to the `id` of the
other panel, or of something in it, shows that one instead, without script. Each part of such an area has to be a panel,
and not another `Panels`.

Put a link back in `back` on the other one, or in `fp-panels-back`, first in its head. It's there only when a single one
shows. Give the row an `id` and link to that, not to the list, so that people come back to where they were.

An app with a router moves `front` itself, to the panel that the address is about. The browser doesn't follow a link
there, so it doesn't know which one was chosen. An address that ends in `#log` still puts the panel with that `id` in
front, until the `#` is gone. Clear it with `location.replace("#")` before you move `front`.

## An app that fills the window

With `fill`, or `data-fill`, the area is as tall as the window, and each panel scrolls on its own. A hairline shows up
under the head of a panel when something has gone under it, and a pane always has one. If there is a bar above the area,
set `height`, or `--fp-panels-height`, to what is left, such as `calc(100dvh - var(--fp-mast))`. In a window under 40rem
the page scrolls as usual, because 2 scrolling areas on a phone get in the way of each other.

## For the keyboard and screen readers

A body that scrolls and has links or controls in it can be reached through them. One with only text needs
`tabindex="0"`, `role="region"` and a name, or someone without a mouse can't scroll it. `Panel` takes them in `bodyProps`.

When the panels are all of the page, make them the `<main>` with the id `main`, or set `as="main"`, so that "Skip to
content" has somewhere to go. With a sidebar, that is the area beside it. A panel is a `<section>`. `as` makes it an
`<aside>`, which needs an `aria-label`, or a `<div>` around a nav, which has a label already.
