Use a switch for something that is on or off and changes right away, such as a setting. If the change waits for a Save
button, use a [checkbox](../checkbox/): people expect a switch to have worked when it moves.

## Rules

- **Name the thing, not the action:** "Nightly backup", not "Turn on nightly backup". The switch says the rest.
- **The words stay the same when it's turned.** If they change too, it's no longer clear what is on.
- **If it could not be turned, turn it back** and say why in a [notice](../notice/) beside it.
- **Don't turn on what costs money or can't be undone.** Use a [button](../button/), which says what will happen.
- **Set the `layout` on the group**, not on 1 switch in it. Mixing the 2 puts the switches on 2 edges.
- **Say in the `hint`, or `fp-switch-hint`, what to know before turning it on**, such as when it runs or why it can't be
  turned.

## Which layout

| Layout              | Use it for                                                            |
| ------------------- | --------------------------------------------------------------------- |
| Inline, the default | 1 or 2 beside other controls, or a short list. The switch comes first |
| `row`               | A page of settings. The switches line up at the end, under each other |

Rows go in a [field group](../field/) with `layout="row"`, or `data-layout="row"`, together with fields. They are as tall
as each other. A switch that stands alone takes the same attribute itself. For rows under a heading, put the group in a
section of its own.

## For screen readers

`role="switch"` makes it say "on" and "off" in place of "checked". The attribute `switch` says the same to Safari, and
other browsers skip it. Keep both.

In a table where each row can be turned on or off, leave the text out and name the switch:
`aria-label="Nightly backup"`.
