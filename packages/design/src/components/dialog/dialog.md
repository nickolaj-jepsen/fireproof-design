Use a dialog when the user must answer before continuing (an irreversible action or a 1 to 3 field form). For a list of
actions use a [menu](../menu/), for short read/copy content a [popover](../popover/), and for optional reading
[details](../details/) or a page.

- **Never open a dialog from another dialog, or on page load.**
- **Always provide a text cancel button** beside the close icon; place the primary action first.
- **Positioned near the top**, not centered, so phone keyboards do not cover it and validation errors grow downward
  without shifting the title.

## Opening and closing

In HTML and Astro, buttons open a dialog with `command="show-modal"` and `commandfor="<id>"` (the shared script
polyfills pre-2026 browsers). Escape always closes it and restores focus to the trigger (or the [menu](../menu/) button).
Links inside an uncontrolled dialog close it on navigation.

Put body content directly in `Dialog` and buttons in `actions` (slot in Astro). Pass `form` to wrap both in
`<form method="dialog">` (submit buttons close the dialog and set `returnValue`), or pass form props/attributes to submit
to a server. Add `scroll` when the body can exceed viewport height.

## Controlled state (React)

Pass `open` and `onClose` when React state owns the dialog (no `id` needed; always modal):

```tsx
const [asking, setAsking] = useState(false);

<Button onClick={() => setAsking(true)}>Delete</Button>
<Dialog title="Delete 3 recordings?" open={asking} onClose={() => setAsking(false)}>
  …
</Dialog>;
```

`onClose` fires on every close path (Escape, close button, form submit, state); read `event.currentTarget.returnValue`
there and sync state. Children mount on open and unmount on close so forms reset. A `form={{ action }}` or link does
not auto-close a controlled dialog, so call `setAsking(false)` on completion or click (if the dialog is a router modal
where `onClose` navigates back, links need no handler; in other frameworks add `data-fp-held` so links leave it alone).

## Focus

Initial focus lands on the close button. Put `autofocus` on the first form field (never on a destructive button). In
React with `open`, focus moves to the first field automatically; with `id` instead of `open`, `autoFocus` only works on
SSR HTML.
