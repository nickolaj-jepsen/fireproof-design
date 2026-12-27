Use progress for foreground work lasting more than 1 second while the user waits. Background work in a list uses
[state](../state/) instead.

- **Indeterminate work:** omit `value` (or pass `max={0}` on `Progress`, such as before items are counted) rather than
  faking progress.
- **Lifecycle:** show nothing during the first second; remove the bar on completion or failure (use a
  [notice](../notice/) on failure).
- **Screen readers:** progress changes are not announced automatically. Announce completion once with `role="status"` or
  `say()`, not every tick.
