Use an action for the one thing people come to a page to do: download the wallpaper, install the plugin, open the
editor. In a form, a dialog or a toolbar, use a primary [button](../button/) instead.

## Rules

- **One on a page.** The accent line says "this is it", and that only works once. A page for reading has none.
- **Put it under the title and the first sentence**, before pictures and details. People who know what they want then
  don't have to scroll.
- **Start with a verb and say what they get:** "Download 4K", not "Get started".
- **Put the size or the format in `hint`, or `fp-action-hint`,** when it can change someone's mind. It's part of the
  link, so a screen reader says it too.
- **Other ways to do the same go beside it**, as underlined buttons: another format, the source. With more than 3,
  put them in [details](../details/).
- **Pick the icon by what happens:** `download` saves a file, `arrow-right` goes to another page, `external` leaves the
  site.

## Where the others go

In an [intro](../intro/), use its `actions`. Use `ActionRow`, or `fp-action-row`, anywhere else.

## Link or button

Give it an `href` when it goes to a page or a file. It's then an `<a>`: it works without script, and people can copy the
address or open it in a new tab. In React, `link` draws it with the link of your router.
Without an `href` it's a `<button>`, for
what happens on this page.

An action that isn't available is a button with `aria-disabled="true"`, and the hint says why. That does not stop a
click: the code that runs the action has to check it.
