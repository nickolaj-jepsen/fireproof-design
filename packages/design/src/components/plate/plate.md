Use a plate for a single image, video or drawing. For multiple views of one thing use a [gallery](../gallery/); for
multiple items use a [grid](../grid/).

- **Custom media:** pass `<video>`, `<svg>` or an Astro/Next.js `<Image>` as children instead of `src`. For an imported
  Astro asset passed to `src`, use `fog.src`.
- **`ground` (`data-ground`):** use only for transparent images or line art (`raised` when low-contrast, `none` for line
  drawings), never for photos.
- **Alt text and captions:** do not repeat the caption in `alt` (use `alt=""` if the caption already describes the image).
  When the image is a link, `alt` must name the destination ("Harbor at night, full size").
- **Sizing:** pass `width` and `height` to prevent layout shift (half pixel dimensions for 2x screenshots), and set
  `loading="eager"` on the first above-the-fold plate.
