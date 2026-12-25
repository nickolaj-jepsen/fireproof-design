Use a button to do something on this page: save, copy, open a dialog. To send the reader to another page, use a
[link](../link/). To offer the one thing a page is for, such as a download, use an [action link](../action/).

## Rules

- **One primary button in a view.** It is the largest area of accent on the page, so a second one leaves the reader
  to guess. A view with no clear main action has none.
- **Start with a verb, and name the thing if it isn't obvious:** "Save", "Download 4K", "Delete recordings".
- **The main action comes first**, then the way out, then the rest.
- **Use `underline` inside rows and notices.** A frame inside a frame is a box in a box.
- **Show an action that isn't available**, with the reason beside it. Hiding it makes people look for it.
- **Repeat the verb when something is destroyed.** The words carry the warning, so there is no red button.

## For the keyboard

It's a real `<button>`, so Enter and Space work without script. `aria-disabled` does not stop a click: the code
that runs the action has to check it.
