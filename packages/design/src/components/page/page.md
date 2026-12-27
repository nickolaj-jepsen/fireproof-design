Use one page between [masthead](../masthead/) and [footer](../footer/) to center content and hold an optional rail.
Full-window apps use [panels](../panels/) instead.

- **Widths:** with a rail, the main column caps at `46rem` (`42rem` for pure [prose](../prose/)); without a rail it
  fills the page width (running text still needs `Prose`). The rail sits beside the main column once the container is
  wide enough (around a `74rem` window) and scrolls independently.
- **One rail:** default end rail for facts/contents; `rail="start"` (`data-rail="start"`) for navigation.
- **DOM order is phone and screen-reader order:** put facts after `PageMain`, a short or folding [nav](../nav/) before
  it, or split `PageMain` around the rail (below). If facts and [contents](../contents/) share an end rail after
  `PageMain`, contents only appear on desktop.
- **Landmarks:** `<main>` owns `id="main"` (the masthead skip target). `PageRail` defaults to `<div>`; use `as="aside"`
  with `aria-label` only for non-nav facts outside `<main>` (keep `<div>` inside `<main>`).

## A long nav

Wrap a lone [Nav](../nav/) in [Details](../details/) inside `PageRail`: on phones it folds to one line, and on desktop
it opens automatically and hides its summary:

```tsx
<PageRail>
  <Details summary="All guides">
    <Nav aria-label="Guides">…</Nav>
  </Details>
</PageRail>
```

`Nav` must be the sole child of `Details` (other disclosures stay closed). In browsers without auto-open support, it
stays folded on desktop.

## A rail between 2 main parts, or a full-width intro

Any direct child of `Page` besides `PageMain` and `PageRail` spans both columns. When placing an [intro](../intro/)
above both columns or splitting `PageMain` around a rail (so facts appear right after pictures on phones), make `Page`
the `<main>` and each `PageMain` a `<div>`:

```tsx
<Page as="main" id="main">
  <Intro title="Bag comb" />
  <PageMain as="div">…pictures</PageMain>
  <PageRail>…facts</PageRail>
  <PageMain as="div">…the rest</PageMain>
</Page>
```
