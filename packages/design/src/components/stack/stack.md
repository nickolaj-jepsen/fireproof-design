Use a stack where nothing spaces sibling blocks yet (such as a form combining a notice, field group and table).
[Section](../section/), [page](../page/), [panels](../panels/), [dialog](../dialog/) and [prose](../prose/) already
space their children; inline items use [row](../row/).

- **Keep fields inside `FieldGroup`** ([field](../field/)) so their max-width still applies.
- **Never insert a stack between a [section](../section/) head and a hanging list or table** (it breaks the flush
  hairline alignment).
- **Children with their own margin keep it.**
