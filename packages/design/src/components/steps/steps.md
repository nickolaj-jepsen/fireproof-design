Use steps for an ordered task log where each step shows its result and expands to short output lines (builds, checks,
imports). For general disclosures use [details](../details/); for a single wait bar use [progress](../progress/); for
items to pick from use [list](../list/).

- **Open what matters and keep it stable:** set `open` on the running or failed step, and do not auto-close a step when
  it finishes (someone may be reading it; append new steps at the end).
- **No nesting, and keep lines short:** put a word or count in `end` (`fp-steps-end`), only add [state](../state/) when
  action is needed, and move long copyable output to [code](../code/). Omit lines on empty steps (a `<div>` in HTML).
- **Progress bar:** pass `value`, `max` and `barLabel` while running (pair with text in the [section head](../section/),
  e.g. `"7 of 10 checks"`), and omit `value` when done so the bar disappears without layout shift. Announce completion
  with `role="status"` or `say()`, not every step.
- **Narrow layout:** `end` wraps under the step name when the name has less than `8rem`.
