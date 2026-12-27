Use a notice for warnings, limits or errors the reader must know before going on. Ordinary explanation stays a normal
paragraph.

- **Place it right above the step or form it concerns**, at most one per view.
- **Use underlined actions only** in `actions` (`fp-notice-actions`), never framed buttons (no box in a box).
- **Pair `tone` with clear words** (never rely on color alone or a bare `"Warning"` title).
- **Dynamic notices:** notices rendered on load need no role; ones injected later use `role="alert"` only for errors and
  `role="status"` for non-error updates.
