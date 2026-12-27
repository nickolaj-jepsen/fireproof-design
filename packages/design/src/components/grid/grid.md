Use a grid when people choose by looking (wallpapers, parts, themes). When people choose by name use a
[list](../list/); for multiple pictures of one thing use a [gallery](../gallery/).

- **Size by minimum tile width, not column count:** use `min` (`--fp-grid-min`), roughly `10rem` for small parts and
  `20rem` for detailed photos. To cap at 2 columns, pass a calculation:
  `min="max(18rem, (100% - var(--fp-space-5)) / 2)"`.
- **Uniform `meta` and `text`:** keep the same facts in every tile (aligned to the bottom edge) and only add `text` if
  every tile benefits.
- **Astro `Image` trap:** when `responsiveStyles` is enabled in Astro config, pass `layout="none"` on `<Image>` inside
  `Grid` and [Gallery](../gallery/) so Astro's generated sizing does not override the frame.
