Use a row to place small items side by side (buttons, states, a value and copy button). Form buttons use `FieldActions`
([field](../field/)), page actions use `ActionRow` ([action](../action/)), aligned rows use [list](../list/), and page
layouts use [page](../page/), [panels](../panels/) or [grid](../grid/).

- **Gap choices:** default for framed buttons and inputs; `gap="wide"` (`data-gap="wide"`) for unframed items (states,
  links, underlined buttons); `gap="tight"` (`data-gap="tight"`) for icons with text or icon buttons (centers vertically).
- **Inline controls:** controls inside a row have no visible label (pass `aria-label`) and flex up to `20rem`. Labelled
  fields belong in `FieldGroup`.
- **Wrapping and grouping:** rows wrap when narrow. Add `role="group"` and `aria-label` when buttons act on one target.
