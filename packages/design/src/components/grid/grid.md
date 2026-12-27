Use a grid when people choose by looking: wallpapers, parts, themes. When they choose by name, a [list](../list/) is
quicker to read and takes less space. For a few pictures of one thing, use a [gallery](../gallery/).

## Rules

- **The picture tells the tiles apart.** If they all look alike, use a list.
- **One shape for all pictures.** The names then stand on one line, and the eye can run along them.
- **The whole tile is the target.** Only the name gets a line under it on hover. The picture stays as it is, because
  it's what people are looking at.
- **One line of facts, the same in every tile**, in `meta` or `fp-grid-meta`. Show what people compare, such as a size.
  The rest is on the page the tile goes to. They stand at the end of the tile, on one line with those beside it, however
  long the names and the sentences are.
- **Add a sentence only when it helps someone choose.** Then every tile gets one.
- **Set the least width, not the number of columns**, with `min` or `--fp-grid-min`. The grid then fits any place. Use
  10rem for small parts and 20rem for pictures with detail. It can be a calculation: for never more than 2 columns, take
  half of the grid, as in `min="max(18rem, (100% - var(--fp-space-5)) / 2)"`.
- **Use `fit="contain"`, or `data-fit="contain"`, for parts and drawings**, where a cut edge would hide something.
  Photos fill the frame.

## With Astro's Image

With `responsiveStyles` in the config, Astro sets a size on each `Image` that wins over the one of the frame. Give it
`layout="none"` here, and in a [gallery](../gallery/).

## For screen readers

The name is the link, so a picture beside it has an empty `alt`. Write one only when the picture shows something the
name doesn't say.
