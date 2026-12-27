Use a switch for an on/off setting that takes effect immediately. If the change waits for a Save button, use a
[checkbox](../checkbox/); never use a switch for irreversible or costly actions.

- **Keep the label constant** ("Nightly backup", not "Turn on nightly backup") and revert the switch with a
  [notice](../notice/) if saving fails.
- **Row layout:** set `layout="row"` (`data-layout="row"`) on the enclosing [field group](../field/) rather than a
  single switch so switches and fields share one edge and height.
- **HTML attributes:** keep both `role="switch"` and the `switch` attribute (Safari uses `switch`, other browsers use
  `role="switch"`). In a table row, omit text and pass `aria-label="Nightly backup"`.
