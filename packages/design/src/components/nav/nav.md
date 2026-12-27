Use a nav in a sidebar, for the pages of a site or a section when there are too many for one line at the top. For the
headings of the page itself, use [contents](../contents/). To switch between versions of one thing in place, use
[tabs](../tabs/).

## Rules

- **One current link.** It is where the reader is, so 2 of them say nothing. A page that isn't in the list marks the
  link it is under, with `current="true"`, or `aria-current="true"`.
- **1 or 2 words a link.** A long name takes a second line and is never cut off, because the end is often what tells 2
  names apart.
- **Group from about 8 links.** Fewer are read faster as one list. Give a `NavGroup`, or `fp-nav-group`, a title of 1 or
  2 words.
- **Leave everything open.** A group that folds hides the page someone looks for.
- **A `count`, or `fp-nav-count`, says how many there are**, or which version. Leave it out when nobody chooses by it.

## Icons

Set `icon`, or put an `fp-icon` before the words. Do it on every link in the list or on none: with some of each, the
words start on 2 edges.

They help with tools that people know by their sign, such as search and settings. The icon is quiet and the word is in
normal ink, because the word is still what people read. Each link is as tall as a row of a [list](../list/).

Leave them out when all of them would be the same, such as a folder before each project. They then say nothing, and the
words lose the room. The exception is a sidebar that has tools too: there, the folders keep all the words on one edge.

## The edges

The words line up with what is above and below the list. The fill of the current link reaches `var(--fp-reach)` past
them on both sides, so the place around it needs that much room. A sidebar that scrolls needs it as padding, or the mark
is cut off. Set `--fp-nav-inset` to the padding of a sidebar to let the fill reach its edges. In
[panels](../panels/), a pane does this by itself unless it is for `reading`.

## The mark

When the current link changes without a new page, as in an app with a router, the fill moves to it. From one page to
another it is at its new place at once. The shared script `marks` does it, and the components bring that.

## On a phone

It is the same list, at full width and with taller rows. Put a long one after the text, or in a [details](../details/),
so that the page doesn't open with a screen of links. In the rail of a [page](../page/) those details are open by
themselves where the rail is beside the text.

## For screen readers

The nav has a name, in `aria-label`, and `aria-current` says which link is the current one. A group is a list
inside the list, so its title is read out before its links. The count is read as part of the link: "Workshop 14".
