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
picture was chosen. `actions` puts buttons beside the choice.

## Something else than a file

A video, or an `Image` of Astro or Next.js, takes the place of the large picture. In React it is the `picture` of its
entry. In Astro it goes in a slot with the name of the picture, `picture:Front`, and a caption with markup in
`caption:Front`. With sets the name of the set comes first: `picture:Night:Harbor`. The entry then has no `src`, and needs
a `thumb`. Give it `full` as well when it should open in the large view. All 3 are addresses, so for a picture that you
import in Astro they are `front.src`.

## The large view

"Expand", or a click on the picture, opens it as large as the window. The arrow keys, the buttons and a swipe go to the
next one. When the file is larger than the window, a click or the button "Full size" shows it as it is, and the arrow keys
then scroll it. Escape or a click beside the picture closes it. Give `full` a larger version of the file when there is one.

## What needs script

Choosing a picture or a set is plain HTML and CSS: the small pictures are radios. The shared script adds the large view
and the swipe. Without it, "Expand" is a link to the file.

## For the keyboard and screen readers

The small pictures are one stop for the Tab key, and the arrow keys go through them. `alt` on the large picture says what
it shows. The small one has an empty `alt`, because its name is beside it.
