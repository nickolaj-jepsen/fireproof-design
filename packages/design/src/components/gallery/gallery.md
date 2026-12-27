Use a gallery for 2 to 8 pictures of one thing. For a single picture use a [plate](../plate/); to compare different
things side by side use a [grid](../grid/).

- **Never auto-advance**, and never hide essential steps or warnings inside a gallery.
- **Uniform photos:** set `fit="cover"` and `ratio="3 / 2"` (`data-fit="cover"`, `--fp-gallery-ratio`); keep the default
  `contain` for drawings, renders and screenshots.
- **Sets:** with 2 to 6 sets, put every `GallerySet` directly inside `Gallery` (it reads their names there) and pass
  gallery-level controls in `actions`. In an `.astro` file, use the Astro `Gallery` (the React version throws because it
  cannot inspect rendered Astro slots).

## Image sources and video

`GalleryItem` infers `thumb` and `full` from the child `<img>` (including Astro and Next.js `Image`). Pass `thumb` and
`full` explicitly for different file sizes or when the image sits inside a custom component. Videos get no lightbox and
use their `poster` as the thumbnail.

## Live items (3D views, maps)

An item can hold interactive content; without `thumb`, its thumbnail shows an empty frame:

```tsx
<GalleryItem name="In 3D" thumb="/bag-comb-3d.webp" full={false}>
  <div data-model="/bag-comb.stl" />
</GalleryItem>
```

- **Lazy loading:** listen for `change` on the gallery and check `checkVisibility()` (note the outgoing item stays
  visible briefly while sliding out).
- **Layout:** keep controls inside the frame (so touch gestures do not swipe the gallery). Each direct child of an item
  fills the full frame height, so put any fallback `role="status"` message inside or in place of the view element.

## Lightbox and progressive enhancement

Switching pictures and sets works with HTML and CSS alone (no layout shift); the script adds the lightbox and touch
swiping (without script, "Expand" links directly to the image). The lightbox inherits `data-theme` and `lang` from the
gallery's subtree, but custom CSS color overrides set only on a subtree do not reach it; set them on `:root`.
