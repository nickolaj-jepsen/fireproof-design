Use a menu for the actions people need now and then, so that the 1 or 2 they need often can stand in the open. To pick a
value use a [select](../select/), and to move around a site use a [nav](../nav/). Something to read or copy goes in a
[popover](../popover/).

## Rules

- **Keep the main action out of it.** What is in a menu has to be known before it can be found.
- **3 to 8 items.** With 2, show them as buttons. With more, there are 2 kinds of thing, or it should be a page.
- **Each one starts with a verb.** If it opens a dialog, it says the same as the title there.
- **What destroys something comes last, with a hairline above it** (`divider`, or `data-divider`). The words say it,
  "Delete the task", and a [dialog](../dialog/) asks when it can't be undone. No red: it would be the first thing people
  see.
- **Say what the button opens:** "Actions" or "Sort by", with a `chevron-down` after the word. An icon with 3 dots alone
  is only for the end of a row in a list.
- **No menu in a menu.**

## A list, not a `role="menu"`

It's a list of buttons and links in a popover. `role="menu"` promises that the arrow keys work, and screen readers then
turn off their own keys, so it needs a lot of script to be better than this. In a list, Tab goes from one to the next,
and people hear how many there are.

## Opening and closing

The browser does most of it: the button says whether the menu is open, Escape or a click outside closes it, and only one
is open at a time. `popovertarget` on the button holds the id of the menu. The shared script closes it when an item is
chosen, and when Tab leaves it. The focus is then back on the button, and after Tab on what comes next.

`Menu` draws the button as well, with `label`, and `variant` and `icon` for how it looks. It makes up an `id` for you
unless you pass one. Leave out `label` to bring your own button, and then pass the `id` it names in `popovertarget`.

```tsx
<Menu label="Actions">
  <MenuItem onClick={rename}>Rename</MenuItem>
  <MenuItem href="/log">Read the log</MenuItem>
  <MenuItem divider onClick={remove}>
    Delete the task
  </MenuItem>
</Menu>
```

An item with an `href` is a link, and in React `link` draws it with the link of your router. An item that opens a
[dialog](../dialog/) has `command` and `commandfor`, or sets your state.

The menu stands under its button, or over it when there is no room below. In browsers from before 2026 it can open in
the middle of the window.
