Use a link to navigate to another page or anchor. For on-page actions use a [button](../button/); for the page's single
primary action use an [action link](../action/).

- **Bare `<a>` vs `Link`:** in running text, an unclassed `<a>` is styled identically to `fp-link` (so Markdown links
  need no class). Use `Link` (`fp-link`) for `quiet`, `external`, or inside components that strip link underlines.
- **Always underline links in sentences:** links share strong text color, so the underline is the only affordance.
- **Use `external` in text, tables and facts**, not in a [masthead](../masthead/), [footer](../footer/), or
  [list](../list/) (where the site name already signals it). Set `externalLabel` to localize `"external site"`.
