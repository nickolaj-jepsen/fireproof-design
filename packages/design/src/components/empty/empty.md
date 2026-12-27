Use empty where a list, grid or table has no items yet, on the same edge as the first row would sit.

- **Not for search misses, errors or loading:** [filter](../filter/) renders its own no-match message; failed loads use a
  [notice](../notice/); loading shows a status message instead.
- **Keep the section heading** above it, but omit controls that have nothing to act on (filter, count, sort label).
- **At most one action**, in `actions` (`fp-empty-actions`), and no illustration or box.
- **Focus on last-item deletion:** the title is not a heading (the section heading sits above it); move focus to that
  heading if the user deletes the last item.
