Use a button to do something on this page: save, copy, open a dialog. To send the reader to another page, use a
[link](../link/). To offer the one thing a page is for, such as a download, use an [action link](../action/).

## Rules

- **One `primary` button in a view, and it comes first**, then the way out, then the rest. It is the largest area of accent
  on the page, so a second one leaves the reader to guess. A view with no clear main action has none.
- **Start with a verb, and name the thing if it isn't obvious:** "Save", "Download 4K", "Delete recordings".
- **Use `underline` in the rows of a list or a table, and in notices.** A frame inside a frame is a box in a box.
- **A button that turns a view on and off has `aria-pressed`**, and its words stay the same: "3D", not "Leave 3D". For a
  setting that is saved, use a [switch](../switch/).
- **Show an action that isn't available**, with the reason beside it. Hiding it makes people look for it.
- **`icon` is for the few drawings everyone knows**, which the [icon](../icon/) guide lists. It still needs a label, which
  is hidden and read out. A `title` shows it on hover.
- **Repeat the verb when something is destroyed.** The words carry the warning, so there is no red button.

## Button or link

With an `href` it is an `<a>`, so people can copy the address or open it in a new tab. In React, `link` draws that
one with the link of your router. Without an `href` it is a `<button>`.

## For the keyboard

It's a real `<button>`, so Enter and Space work without script. `aria-disabled="true"` keeps a button that isn't
available in reach, so the reason can be read out with it. `aria-busy="true"` marks an action that is running while
keeping the button in place. Neither stops a click: the code that runs the action has to check them.
