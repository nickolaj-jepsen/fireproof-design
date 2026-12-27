Use details for what some readers need and most don't: other sizes, older releases, the full log. If everyone needs it,
show it. If it has to be answered before going on, use a [dialog](../dialog/).

## Rules

- **The summary says what is inside:** "Older releases", not "More" or "Click to open". People decide from it.
- **Never put a warning, a price or a step inside.** What is closed is not read.
- **Let more than one stay open.** Set the same `name` on each only when a reader needs one and never both, such as 2
  ways to install. Closing the others makes it impossible to compare, and it moves the page.
- **Don't nest them**, and don't use them for tabs or a [menu](../menu/). They push the page down, which is right for
  reading and wrong for choosing. In a row or a tile, where nothing may move, use a [popover](../popover/).

## Finding what is closed

The browser's own search looks inside, opens the one with a match and scrolls to it. So does a link to an `id` inside,
such as `#older-releases`. In a browser that doesn't do this yet, the text is found once it is open. Don't hide the
content yourself with `hidden` or `display`: it can't be found then.

## Without script

Opening and closing are the browser's own, and a screen reader says "expanded" or "collapsed" by itself. A heading may
stand in the `summary`, but some screen readers then skip it in their list of headings. Put a heading above the group
instead.
