Use a row for a few small things on one line: buttons, states, a value and its copy button. The buttons that end a form
go in `FieldActions` from [field](../field/), and the main action of a page in `ActionRow` from [action](../action/).

## Rules

- **Start with the default gap.** Take `gap="wide"`, or `data-gap="wide"`, where only space sets things apart: words, states,
  links and underlined buttons. Take `gap="tight"` for drawings: an icon and its word, a value and its icon button, or
  icon buttons together. It puts them on one middle.
- **It wraps**, so the order has to make sense on 2 lines too.
- **A control in it has no visible label.** Give it an `aria-label`. An input or a select
  takes the room that is left, up to 20rem. A field with a label goes in a `FieldGroup`.
- **Things of one kind under each other are a [list](../list/).** A column then lines up from one to the next.
- **It is not for the layout of a page.** Use [page](../page/), [panels](../panels/) or [grid](../grid/).

## For screen readers

A row says nothing about what is in it. When the buttons belong to one thing, give it `role="group"` and an
`aria-label`.
