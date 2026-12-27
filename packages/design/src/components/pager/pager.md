Use a pager at the end of a page in an ordered series (chapters, parts, posts). For unordered related pages, use a
[list](../list/).

- **Place after the rail:** inside a [Page](../page/) with an end rail, put `Pager` after `PageRail` (not inside
  `PageMain`) so the rail does not appear below the pager on phones. Do not add top margin (it spaces itself).
- **Conditional rendering:** `Pager` draws nothing when both `prev` and `next` are absent, so no guard is needed:
  ```tsx
  const at = parts.findIndex((part) => part.slug === slug);
  const to = (part?: Part) => part && { href: `/parts/${part.slug}/`, title: part.name };

  <Pager aria-label="Printed parts" prev={to(parts[at - 1])} next={to(parts[at + 1])} />;
  ```
- **Props:** pass `prevLabel`/`nextLabel` when the order is not obvious ("Older"/"Newer"), and `code` when page titles
  are typed identifiers.
