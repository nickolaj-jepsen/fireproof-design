Use a menu for 3 to 8 secondary actions. Keep primary actions visible (2 actions should just be buttons); to pick a
value use [select](../select/), to navigate a section use [nav](../nav/), and for content to read or copy use a
[popover](../popover/).

- **No submenus, and no red destructive items.** Place destructive items last with `divider` (`data-divider`) and name
  the action clearly; confirm irreversible actions in a [dialog](../dialog/).
- **Button wording:** name what opens ("Actions", "Sort by") with `chevron-down`; use a bare `more` (3 dots) icon only
  at the end of a list row.
- **Popover list, not `role="menu"`:** items are plain buttons and links navigated with Tab rather than roving arrow
  keys.

## Trigger and placement

Pass `label` (plus optional `variant` and `icon`) so `Menu` renders its own button and generated `id`, or omit `label`
to supply your own button pointing at `id` via `popovertarget` (`popoverTarget` in React):

```tsx
<Menu label="Actions">
  <MenuItem onClick={rename}>Rename</MenuItem>
  <MenuItem href="/log">Read the log</MenuItem>
  <MenuItem divider onClick={remove}>
    Delete the task
  </MenuItem>
</Menu>
```

Items with `href` render as links; items opening a [dialog](../dialog/) take `command` and `commandfor` (or set state).
The shared script closes the menu on selection or when Tab leaves it. In pre-2026 browsers without anchor positioning,
the menu may open centered in the viewport.
