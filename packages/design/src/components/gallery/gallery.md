Use a gallery for a few pictures of one thing: a part from 3 sides, an app in 2 states. For one picture, use a
[plate](../plate/). To let people choose between things, use a [grid](../grid/): it shows them all at once.

## Rules

- **The best picture comes first.** Many people never see the second one.
- **3 to 7 pictures.** With more, few people get to the end, and a page of plates is easier to look through.
- **Give the pictures one shape.** Otherwise the captions stand at different heights, and the row is as tall as the
  tallest picture.
- **Add the small pictures, `thumbs` or `fp-gallery-thumbs`, from 3 pictures up.** They show what there is, and one
  click goes to it. With 2, the edge of the next picture says enough.
- **Don't put anything in a gallery that people have to see.** A warning or a step belongs in the text.
- **It never moves on its own.** The reader decides when to go on.

## How it works

The row scrolls and stops at each picture, and each small picture is a link to the id of a large one. That works without
script, but a link also scrolls the page until the large picture is at the top. The shared script moves only the row.
Browsers that know `:target-current` mark the small picture of the one on show.

## For the keyboard and screen readers

The row can take focus, and the arrow keys then scroll it. Its `label`, or `aria-label`, says what the pictures are of.
The `alt` of a small picture is the name of its link, so keep it to a word or two: "Front", "Side".
