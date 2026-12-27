Use details for optional content most readers skip (other sizes, older releases, full logs). Show what everyone needs;
for blocking decisions use a [dialog](../dialog/), and where nothing may shift (a list row or tile) use a
[popover](../popover/).

- **Leave independent disclosures open:** only share a `name` attribute when alternatives are mutually exclusive, because
  auto-closing shifts the page and prevents comparison.
- **Do not nest details**, and do not put a heading inside `summary` (some screen readers omit it from the heading
  outline; place a heading above the group instead).
- **Do not hide the body with `hidden` or `display: none`:** native `<details>` lets browser find-in-page and `#id`
  links open closed panels automatically.
