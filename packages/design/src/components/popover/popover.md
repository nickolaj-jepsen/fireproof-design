Use a popover for short read/copy content anchored to a control where nothing may shift (such as a list row or tile).
Use [menu](../menu/) for actions, [dialog](../dialog/) for blocking questions, and [details](../details/) where pushing
content down is fine.

- **Never put warnings, essential instructions, or triggers for a dialog or another popover inside** (closing drops the
  focus anchor; popovers are also omitted when printing).
- **Wrap children in blocks** (`<p>`, [Row](../row/), etc.) rather than loose inline text so each item gets its own
  line and hidden blocks leave no gap.
- **Cannot sit inside `<p>`:** in running text, place the popover after the paragraph.

## Trigger and placement

Pass `label` (plus optional `variant`) so `Popover` draws its own button and generated `id`, reusing `aria-label` on the
button (include the visible `label` words in `aria-label` for voice control, e.g. `"Install spellfix"`):

```tsx
<Popover label="Install" variant="underline" aria-label="Install spellfix">
  <Command command="nix profile add nixpkgs#spellfix" />
</Popover>
```

Omit `label` to supply your own button with `popovertarget` (`popoverTarget` in React) referencing the popover `id`.
The shared script closes the popover when Tab leaves it, while keeping it open on copy or same-page anchor clicks. In
pre-2026 browsers without anchor positioning, it may open centered in the viewport.
