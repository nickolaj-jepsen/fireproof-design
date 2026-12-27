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
  Put facts after the main part, and a [nav](../nav/) before it when it is short or [folds](#a-long-nav). When facts help
  to decide, such as the size of a part, put them [between 2 main parts](#a-rail-between-2-main-parts). [Contents](../contents/) go
  before the text and after the title, so they need the title above both columns. With facts and contents in one rail, put
  it after the main part. The contents then only show while the rail is beside the text.

## The rail

It is beside the main part when the page has room for both, in a window of about 74rem. At the end it starts right after
the main column and goes on to the edge of the page, so the empty space is outside of both and not between them. It stays
in view, and scrolls by itself when it is taller than the window. This follows the width of the page, not of the screen.

## A long nav

Put it in a [details](../details/) in the rail, before the main part. Above the text it is then one line that opens, so
the page doesn't start with a screen of links. Beside the text it is open, and the line is gone.

```tsx
<PageRail>
  <Details summary="All guides">
    <Nav aria-label="Guides">…</Nav>
  </Details>
</PageRail>
```

The nav has to be the only thing in the details. Anything else that folds in a rail, such as "Older releases", stays
closed until someone opens it. In a browser that can't open it by itself yet, the nav stays folded on a wide screen too.

## A rail between 2 main parts

After a long page, facts in a rail are far down on a phone. Split the main part in 2, and put the rail between them: the
pictures, the facts, and then the rest. Beside the text nothing changes, because the rail then stands next to both.

```tsx
<Page as="main" id="main">
  <Intro title="Bag comb" />
  <PageMain as="div">…pictures</PageMain>
  <PageRail>…facts</PageRail>
  <PageMain as="div">…the rest</PageMain>
</Page>
```

Contents may be in that rail too. They are then above the text they are for.

## A title above both columns

Anything else in the page takes its whole width. An [intro](../intro/) placed there stands above both columns, and on a
phone the contents or a few facts can come between the title and the text. Make the page itself the `<main>` then, so
that the title is part of it, and a `<div>` of the main part: `as="main"` on `Page`, and `as="div"` on `PageMain`.

## For screen readers

The `<main>` has the id `main`, which is where "Skip to content" in the masthead goes. The rail is a `<div>`, because
a nav in it has a label already. Facts beside the `<main>` go in an `<aside>`, with `as="aside"` and an `aria-label` that
says what is in it. Inside the `<main>` they stay in a `<div>`.
