Use a notice for what the reader has to know before going on: a warning, a limit, something that went wrong. If they can
do without it, leave it out. If it's part of the story, write it as a normal paragraph.

## Rules

- **Put it where it matters**, right above the step or the form it's about, not at the top of the page.
- **One in a view.** 3 notices in a row are 3 things nobody reads.
- **An error says what happened, then what to do:** "Could not save the theme. Your changes are still here. Try again."
- **Let the words carry it.** `tone`, or `data-tone`, adds a quiet tint, colors the line and puts a mark beside the title so errors and warnings read apart from plain asides and current rows, but some readers don't see color, so never write only "Warning".
- **Actions are underlined**, not framed. They go in `actions`, or `fp-notice-actions`. A frame in a notice is a box in
  a box.

## For screen readers

A notice that is there when the page loads needs nothing. One that appears later needs `role="alert"` when something
went wrong and `role="status"` otherwise. Don't use `alert` for good news: it interrupts.
