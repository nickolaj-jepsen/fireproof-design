Use one page between the [masthead](../masthead/) and the [footer](../footer/). It centers the content, keeps the space
at the sides, and has a place for a rail. An app that fills the window uses [panels](../panels/) instead.

## Rules

- **Text stays in the main column.** With a rail it is 46rem wide, or 42rem when it holds only [prose](../prose/), which is
  about as long as a line can be and still be easy to read. Don't stretch it to fill the page.
- **No rail means full width.** Use that for a gallery or a list. Running text still needs [prose](../prose/), which has
  its own measure.
- **A rail is for what helps while reading:** facts, the contents, other pages. What the reader has to see goes in the
  main part, because the rail is above or below it on a phone.
- **One rail.** At the end it is for facts and contents. At the start, with `rail="start"` or `data-rail="start"`, it is
  for links to other pages.
- **The order in the markup is the order on a phone**, and the order it is read out in. The side is set apart from it.
  Put facts after the main part, and a [nav](../nav/) before it only when it is short. When facts help to decide, such as
  the size of a part, put them [between 2 main parts](#a-rail-between-2-main-parts). [Contents](../contents/) go
  before the text and after the title, so they need the title above both columns. With facts and contents in one rail, put
  it after the main part. The contents then only show while the rail is beside the text.

## The rail

It is beside the main part when the page has room for both, in a window of about 74rem. At the end it starts right after
the main column and goes on to the edge of the page, so the empty space is outside of both and not between them. It stays
in view, and scrolls by itself when it is taller than the window. This follows the width of the page, not of the screen.

## A rail between 2 main parts

After a long page, facts in a rail are far down on a phone. Split the main part in 2, and put the rail between them: the
pictures, the facts, and then the rest. Beside the text nothing changes, because the rail then stands next to both.

```tsx
<Page as="main" id="main">
  <Intro title="Bag comb" />
  <PageMain as="div">…pictures</PageMain>
  <PageRail as="div">…facts</PageRail>
  <PageMain as="div">…the rest</PageMain>
</Page>
```

Contents may be in that rail too. They are then above the text they are for.

## A title above both columns

Anything else in the page takes its whole width. An [intro](../intro/) placed there stands above both columns, and on a
phone the contents or a few facts can come between the title and the text. Make the page itself the `<main>` then, so
that the title is part of it, and use a `<div>` for the 2 columns: `as="main"` on `Page`, and `as="div"` on `PageMain`
and `PageRail`.

## For screen readers

The `<main>` has the id `main`, which is where "Skip to content" in the masthead goes. An `<aside>` needs an
`aria-label` that says what is in it. Around a nav, which has a label already, use a `<div>`.
