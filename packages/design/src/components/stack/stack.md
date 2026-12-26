Use a stack where nothing spaces the blocks yet, such as in a form. A [section](../section/), a [page](../page/), a
[panel](../panels/), a [dialog](../dialog/) and [prose](../prose/) already do.

## Rules

- **It takes whole blocks**: a notice, a group of fields, a table. In HTML, `fp-stack` can also stand on the `<form>`.
- **Fields go in a `FieldGroup`** from [field](../field/) first. It sets how wide they are, and the stack doesn't.
- **Text goes in [prose](../prose/)**, which gives a heading more space above than below.
- **Small things on one line are a [row](../row/).**
- **Never put it between the heading of a section and its list or table.** The rows hang from the line under the
  heading, and the stack would come between them.
- **A block with a margin of its own keeps it**, so a component stands as far away as it asks for.
