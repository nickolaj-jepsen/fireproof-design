2 switches change how a page is packed. They work on any element, on their own or together, and nothing inside has to
change.

## Panels

`data-surface="panels"` turns the page into floating panels with 8px corners, on a ground of another shade. Use it for a
page with many sections that are used side by side: a dashboard, settings, an overview.

```html
<body data-surface="panels">
```

- **Use hairlines unless there is a reason.** Panels frame everything, and most pages have one thing to read from top to
  bottom.
- **Nothing inside a panel is another box.** Set things apart with a hairline or space.
- **Don't mix panels and plain parts on a page.** A single panel on a plain page looks like an advertisement.

[Panels](../src/components/panels/panels.md) lays them out. It also has panes, for a tool that people have open all day: a
list with its details, an editor. They share the ground of the page, with a hairline between them, so they go without
this switch.

## Density

`data-density="compact"` makes text, rows and spaces smaller. Use it where people work for long and compare much: a table of
jobs, a settings page, a tool.

```html
<main data-density="compact">
```

- **Leave reading pages at the regular size.** Compact is for scanning.
- **It changes tokens, not components,** so everything follows, also what you made yourself from tokens.
- **On a touch screen controls stay large enough for a finger,** also in compact.

`data-density="regular"` inside a compact part goes back.
