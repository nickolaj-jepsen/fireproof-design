Use a gallery for a few pictures of one thing: a part from 3 sides, an app in 2 states. For one picture, use a
[plate](../plate/). To let people choose between things, use a [grid](../grid/): it shows them all at once.

## Rules

- **The best picture comes first.** Many people never see the second one.
- **2 to 8 pictures.** With more, make [sets](#sets) of them.
- **Name each picture in 1 or 2 words:** "Front", "With bags". The name stands under the small picture, and a screen
  reader says it.
- **The caption says what the picture can't.** Without one, the name stands there.
- **Don't put anything in a gallery that people have to see.** A warning or a step belongs in the text.
- **It never moves on its own.** The reader decides when to go on.

## The place of the picture

Every picture has the same height, so nothing moves when the next one is chosen. The whole picture shows, with space
around it. That is right for drawings, renders and screenshots, most of all when their background is the page or none.

Photos of one shape look better without the space. Set `fit="cover"` and `ratio="3 / 2"`, or `data-fit="cover"` and
`--fp-gallery-ratio`. The place then has the shape of the photos.

## Sets

With 2 to 6 sets, such as a part and what it's made of, there is a choice above the pictures. Each set remembers which
picture was chosen. Put every `GallerySet` directly inside the `Gallery`, because it reads their names there. `actions`
puts buttons beside the choice.

In an `.astro` file, use the `Gallery` for Astro. The React one can't read what Astro puts inside it, and says so.

## The addresses of a picture

`GalleryItem` takes the small picture and the large one from the `src` of the `img` inside, also when an `Image` of Astro
or Next.js draws it. Give `thumb` when there is a smaller file, and `full` when there is a larger one. Give both when the
picture is in a component of your own, because its `src` can't be read from outside in React.

A video has no large view, and its `poster` is the small picture. Say in the name that it is a video: "Video", or
"Folding".

## Something live

An item can hold anything, such as a 3D view or a map. It is chosen like a picture. Without a `thumb` it has an empty
frame above its name:

```tsx
<GalleryItem name="In 3D" thumb="/bag-comb-3d.webp" full={false}>
  <div data-model="/bag-comb.stl" />
</GalleryItem>
```

- **Load it when it's chosen.** Listen for `change` on the gallery, and ask the element with `checkVisibility()`. The one
  before it slides out, so for a moment it still says that it's visible.
- **Keep its tools inside the frame**, so that the caption stays where it is. A finger in the frame is then for the view,
  and doesn't go to the next picture.
- **Say in the frame when it fails**, in an element with `role="status"`, and link to the file. Put it inside the element of
  the view or in its place. Each thing directly in the item is as tall as the frame, so a second one is cut off.

## The large view

"Expand", or a click on the picture, opens it as large as the window. The arrow keys, the buttons and a swipe go to the
next one. When the file is larger than the window, a click or the button "Full size" shows it as it is, and the arrow keys
then scroll it. Escape or a click beside the picture closes it.

The large view has the theme and the language of the part of the page it is from. Colors that you set on a part yourself
don't reach it, so set them on the whole page.

## What needs script

Choosing a picture or a set is HTML and CSS, so it works at once, and nothing moves when the script arrives. The script
adds the large view and swiping. Without it, "Expand" is a link to the file.

Give the radios of each set a `name` of their own. The components do that by themselves.

## For the keyboard and screen readers

The small pictures are one stop for the Tab key, and the arrow keys go through them. `alt` on the large picture says what
it shows. The small one has an empty `alt`, because its name is beside it.
