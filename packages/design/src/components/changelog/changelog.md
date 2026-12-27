Use a changelog at the end of a page for something people install or print again. For news nobody has to act on, write a
post.

- **Put breaking changes first** with `breaking` on `Change` (or `**Breaking:**` in Markdown).
- **Heading levels:** `Release` defaults to `h3` and `Changes` to `h4` (for a changelog under an `h2`). On a standalone
  changelog page, pass `level={2}` on `Release` and `level={3}` on `Changes`.
- **From Markdown:** render each release's body into small [prose](../prose/) in place of `Changes` groups.
- **Fold older versions** in [details](../details/) after the 2 or 3 newest releases.
