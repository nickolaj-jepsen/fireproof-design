Use a dialog when something has to be answered before anything else can go on: a question about something that can't be
undone, or a form with 1 to 3 fields. For a list of actions use a [menu](../menu/), for a few lines to read or copy a
[popover](../popover/), and for more to read [details](../details/) or a page.

## Rules

- **Ask only when it can't be undone.** If it can, do it and offer "Undo". People stop reading questions that come every
  time.
- **The title says what will happen**, with the number of things: "Delete 3 recordings?", not "Are you sure?".
- **The button repeats the verb:** "Delete recordings" and "Keep them". With "Yes" and "Cancel" people have to read
  everything to know which is which.
- **The main action comes first**, then the way out. There is always a way out in words as well as the close button.
- **Set `closedby="any"` only where nothing is lost.** A click beside a form must not throw away what someone typed.
- **Never open one from another, or by itself when a page loads.**

## Where it stands

It starts near the top and not in the middle. The keyboard of a phone covers the lower half of the screen, and when an
error makes the dialog longer, everything above it stays where it was. The page behind can't scroll, and it doesn't move:
the room for the scrollbar is always kept.

It gets at most 32rem wide. Set `width`, or `--fp-dialog-width`, for one that holds more than a few lines.

## Opening and closing

`command="show-modal"` and `commandfor` on a button open it without script. In browsers from before 2026 the shared script
does the same. Inside a dialog, `command="close"` needs no `commandfor`: it closes the nearest dialog. Escape always
closes it, and focus goes back to the button that opened it, or to the button of the [menu](../menu/) the choice was in.
A link inside closes it on the way out.

Put the body directly inside `Dialog`, and the buttons in `actions` (a slot in Astro). Pass `form` to wrap both in
`<form method="dialog">`, where every submit button closes the dialog and its `value` becomes `returnValue`. Pass form
props or attributes in `form` to send data to a server instead. Add `scroll` when the body can be longer than the screen.

When your own state says whether it's open, give it `open` and `onClose`. It needs no `id` then, and it's always modal:

```tsx
const [asking, setAsking] = useState(false);

<Button onClick={() => setAsking(true)}>Delete</Button>
<Dialog title="Delete 3 recordings?" open={asking} onClose={() => setAsking(false)}>
  …
</Dialog>;
```

`onClose` is told however it closed: by Escape, by a button, by a form or by your state. `event.currentTarget.returnValue`
is the `value` of the button. It has closed by then, so the state has to follow.

What is inside is drawn when it opens and gone when it closes, so a form starts empty each time. A `form={{ action }}`
or a link doesn't close it, so do that when the work is done, or at the click:

```tsx
async function rename(form: FormData) {
  await save(String(form.get("name")));
  setAsking(false);
}

<Link href="/recordings" onClick={() => setAsking(false)}>
  See them all
</Link>;
```

When the dialog is a page of its own in your router, `onClose` goes back and the link needs nothing: the dialog goes with
the page. In another framework, put `data-fp-held` on a dialog that your state opens, and a link leaves it alone as well.

## For screen readers

`aria-labelledby` gives it its name. Focus starts on the first thing that can have it, which is the close button. Put
`autofocus` on the field when there is one, and never on the button that destroys something. In React with `open`, focus
starts in the first field by itself. With an `id` in place of `open`, `autoFocus` works only in a page that the server drew.
