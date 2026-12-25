Use a plate for one picture in a page: a photo, a screenshot, a drawing, a video. For a few pictures of one thing, use a
[gallery](../gallery/). For many things with a picture each, use a [grid](../grid/).

## Rules

- **Say what the picture shows, in the caption or in the `alt`, and not twice.** The caption is for everyone and adds
  what can't be seen, such as when or why. The `alt` says what is in the picture. If the caption already says it, the
  `alt` is empty.
- **Give every picture its width and height.** The browser then keeps its place, and the text below doesn't jump when
  the picture loads.
- **A picture is never drawn larger than it is.** Give a screenshot half its size in pixels, so it is sharp on every
  screen.
- **Set `ground`, or `data-ground`, only for a picture without a background.** Use `raised` when the picture is hard to
  see on the page, and `none` for a line drawing. A photo needs neither.
- **Put anything else inside**, in place of `src`: a video, an `svg`, or an `Image` of Astro or Next.js. `src` is an
  address, so for a picture that you import in Astro it is `fog.src`.
- **Link to the full size when people want the details**, such as for a wallpaper or a drawing with sizes. A picture
  that shows everything already is not a link.
- **Set `maxHeight`, or `--fp-plate-height`, for a tall picture**, such as a phone's screen: at `70svh` it's all in
  view.
- **Load the first picture at once.** Pictures wait until they are close to the screen. Set `loading="eager"` for one
  that is there when the page opens.

## For screen readers

A picture that is a link needs an `alt`, because it's the name of the link. Say where it goes: "Harbor at night, full
size". An `svg` in the page needs `role="img"` and an `aria-label`, which does the work of the `alt`.
