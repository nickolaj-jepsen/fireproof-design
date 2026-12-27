Everything stands on an 8px rhythm: a line of text, a row, a control and the space between them are multiples of 8, with a
half step of 4 for the smallest gaps. Things next to each other then stay level all the way down. In compact density
everything is smaller, and stands on the half step.

## Steps

`--fp-space-1` to `--fp-space-10`: 4, 8, 12, 16, 24, 32, 40, 48, 64 and 80px.

| Between                           | Step            |
| --------------------------------- | --------------- |
| An icon and its word              | `space-2`, 8px  |
| Buttons side by side              | `space-3`, 12px |
| Paragraphs                        | `space-4`, 16px |
| Columns, fields under each other  | `space-5`, 24px |
| Sections, and a heading in a text | `space-8`, 48px |
| The end of a page and its footer  | `space-9`, 64px |

## What sets it

You rarely set a space yourself. A page, a section, a panel, a dialog and prose space what is in them, and a
[field group](../src/components/field/field.md) its fields. For the rest:

- [Row](../src/components/row/row.md) puts small things side by side.
- [Stack](../src/components/stack/stack.md) puts blocks under each other, such as in a form.

When neither fits, write a class with these steps in the stylesheet of the page, not a `style` on the element. In HTML,
a `style` is only for a property that a component lists, such as `--fp-list-columns`. Astro and React have a prop for
most of them.

## Around a heading

**More space above a heading than below it.** The heading then belongs to what follows. 48px is enough for that. With more,
the parts of a page look like they have nothing to do with each other.

## A hairline takes its pixel from the space beside it

A border adds to the height, and 40px rows become 41. So the padding on that side is one hairline smaller:

```css
.row {
  padding-block: var(--fp-space-2) calc(var(--fp-space-2) - var(--fp-hair));
  border-block-end: var(--fp-hair) solid var(--fp-rule);
}
```

## Past the edge

The fill of the current row, a focus ring and the mark of a heading go `--fp-reach` (0.5rem) past the words, so that the
words keep the edge they share with everything else. What scrolls or clips needs that much padding at its sides.

## Widths

`--fp-measure` (42rem) for reading, `--fp-column` (46rem) for a page's main column, `--fp-rail` (18rem) for links before
it, `--fp-wide` (76rem) for the whole page. What stands after the main column starts 64px from it and goes on to the edge of
the page. [Page](../src/components/page/page.md) puts them together.

## Motion

Colors fade in 120ms, and press states change at once with no delay. Nothing grows under the pointer, lifts or bounces. A
[switch](../src/components/switch/switch.md) slides its knob inside its own track, and a
[progress](../src/components/progress/progress.md) bar or busy [button](../src/components/button/button.md) moves its
dashes.

What marks the current item moves when another one becomes current, in 240ms: the line in [tabs](../src/components/tabs/tabs.md),
in a [segmented](../src/components/segmented/segmented.md) choice and in the [contents](../src/components/contents/contents.md),
and the fill in a [nav](../src/components/nav/nav.md). In the [masthead](../src/components/masthead/masthead.md) it does so
from page to page, and the hairline goes under the words as the page scrolls. The words stay where they are.

What you open is drawn, and the words in it stay where they are:

- A [menu](../src/components/menu/menu.md), a [popover](../src/components/popover/popover.md) and a
  [dialog](../src/components/dialog/dialog.md) start with their hairline. It is drawn from the corner by the button, and
  the sheet unrolls from it, up or down. A dialog starts at its top.
- [Details](../src/components/details/details.md) unfold to their height, and push down what is under them.
- The pictures of a [gallery](../src/components/gallery/gallery.md) slide through the frame like a strip of film, in the
  order of the small ones, and in the large view too. That view opens with the picture growing out of its place.
- A check mark is drawn as with a pen, in a [checkbox](../src/components/checkbox/checkbox.md) and after
  [copying](../src/components/copy/copy.md), and the dot of a [radio](../src/components/radio/radio.md) grows from its middle.

Opening takes 240ms, a picture 360ms, and closing 120ms: the sheet rolls up again. In Firefox and Safari it is gone at once,
and details open in one step.

All of them stand still for people who ask for less motion.
