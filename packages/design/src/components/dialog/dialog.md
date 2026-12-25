Use a dialog when something has to be answered before anything else can go on: a question about something that can't be
undone, or a form with 1 to 3 fields. For a list of actions use a [menu](../menu/), and for more to read use
[details](../details/) or a page.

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
does the same. Escape always closes it, and focus goes back to the button that opened it, or to the button of the
[menu](../menu/) the choice was in. A link inside closes it on the way out.

Put the form around `DialogBody` and `DialogActions`, or `fp-dialog-body` and `fp-dialog-actions`. Inside
`<form method="dialog">` every submit button closes it. The page can read which one from `returnValue` when it gets
the `close` event. To send something to a server, use a normal form there instead.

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

## For screen readers

`aria-labelledby` gives it its name. Focus starts on the first thing that can have it, which is the close button. Put
`autofocus` on the field when there is one, and never on the button that destroys something. In React with `open`, focus
starts in the first field by itself, because React doesn't write `autoFocus` in the browser.
