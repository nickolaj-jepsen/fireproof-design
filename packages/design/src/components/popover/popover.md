Use a popover for something to read or copy that belongs to one place on a page: the command that installs this row, the
sizes of this picture. For actions use a [menu](../menu/), and for a question a [dialog](../dialog/).

## Rules

- **Never put a warning in it, or what everyone needs.** What is closed is not read.
- **Use it where nothing may move**, as in a row or a tile. Elsewhere use [details](../details/), which cover nothing. A
  long text gets a page.
- **The button says what opens:** "Install" or "Print settings", with a `chevron-down` after the word. When there are
  many, a `fp-visually-hidden` at the end says which one it is for: "Install spellfix".
- **Put whole blocks in it:** text in a `<p>`, small things on one line in a [row](../row/). Each part gets a line of its
  own, also a link in the middle of loose words. A page can hide any of the blocks, and leaves no gap.
- **Nothing in it opens a dialog or another popover.** It closes then, and the focus has no button to go back to.

## Opening and closing

You bring the button. Its `popovertarget`, or `popoverTarget` in React, holds the id of the popover, which comes right
after it. A `<p>` can't hold one, so in a text it comes after the paragraph.

The browser opens it, also without script. The button says whether it's open, Escape or a click outside closes it, and
only 1 is open at a time. The shared script closes it when Tab leaves it. It stays open when something in it is copied,
and when a link in it leads to another part of the page.

## Where it stands

It starts where its button starts, and further back when the window ends there. It goes over the button when there is no
room under it. When it's too tall for both, it takes a side with about half of the window, and scrolls.

It is 24rem wide. Set `width`, or `--fp-popover-width`, for a long command. In a narrow window it is as wide as the page.
In browsers from before 2026 it can open in the middle of the window.

It isn't printed, so what has to be on paper goes on the page itself.

## For screen readers

It's a group, and `aria-label` or `aria-labelledby` gives it a name: what is in it, and of which thing. The focus stays on
the button when it opens, and Tab goes into it. Escape or a click on nothing brings the focus back to the button, and Tab
at the end goes on to what comes after it.
