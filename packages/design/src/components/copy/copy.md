Use a copy button for a value people take somewhere else: a command, a link, a color. A [command](../command/) and a
[code](../code/) listing already have one.

## Rules

- **Put it at the end of what it copies**, so it's clear what "Copy" means.
- **Name the thing when there is more than one button:** "Copy link", "Copy bag-comb.stl". A screen reader then tells
  them apart.
- **Copy what works when it's pasted.** The whole address and not the short one on the page, and a command without its
  `$`.
- **Use `icon` where there are many under each other.** Everywhere else, show the word. The label is hidden
  then, and still the name of the button.
- **Say it once.** The button says "Copied" for 2 seconds. Don't show a message as well.
- **Not for short text people can type.** A button beside every word is noise.

## How it works

The script listens for a click on `data-fp-copy`. When that has a `value`, it copies the value. When it's empty, it
copies the text of the nearest `data-fp-copy-source`, without the lines that are marked as removed. Without script there
is no button, and the text can still be selected.

At the end of a row of a list or a table, set `--fp-copy-align: end`. "Copy" is shorter than
"Copied", and it then stands at the edge.

## For screen readers

The name of the button stays the same, and the script reads out "Copied", or what `done` says. If the browser doesn't
allow it to copy, the script asks to select the text and copy it by hand. When the value isn't on the page, or the page
is in another language, say what to do in `failed`, or `data-fp-copy-failed`.
