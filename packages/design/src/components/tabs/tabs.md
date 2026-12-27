Use tabs to switch between 2 to 5 views of one thing in place (from about 6 views, use [nav](../nav/)). If readers need
to compare views or read all of them, use headings instead; for filtering or settings use [segmented](../segmented/).

- **No nested tabs, no step sequences, and no hidden warnings** (many readers only see the first tab).
- **Progressive enhancement:** `Tabs` renders an empty `fp-tabs-list` followed by panels with headings; the `tabs`
  script builds the tablist from those headings, hides them, and manages ARIA roles and keyboard arrows (without script,
  panels stack with their headings). Panel blocks are spaced automatically.
- **Controlled state (React):** pass `value` (the active panel `id`) and `onValueChange` when external controls also
  switch tabs.
- **Deep links and `url`:** hash links (`#id`) and browser find-in-page open the matching tab automatically. Only enable
  `url` (`data-fp-tabs="url"`) on one tab group per page (replaces history without adding back-button steps).
