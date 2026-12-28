# Changelog

What changed for the people who use it. Until 1.0, a renamed token or class, or different markup, comes with a new minor
version, and the entry says what to change.

## Unreleased

- **Code is colored like Darcula**, the IntelliJ theme, mostly in Flexoki's shades: orange keywords, green strings, yellow
  functions, types and tags, blue numbers and purple properties. The light theme has the same hues, darker. In the Shiki
  theme, parameters and attributes are plain, and `true` and `null` are keywords. The tokens keep their names.
- **The masthead has a new look.** The name is in the serif, and the hairline runs from it to the links. When the page
  scrolls, the hairline goes under the words, and 48px of the masthead stays where it was 80px. On a phone, 3 links or
  more have a row of their own, which stays without the name.
- **The bar before the name is gone.** In HTML, take `<span class="fp-masthead-mark"></span>` out. In Astro, take
  `logo={false}` out. The token `--fp-brand` is gone too.
- `--fp-mast` is 3rem in both densities. It was 5rem, and 3rem in compact. It is the part that stays, so at the top of a
  page the masthead is taller than that.
- **A link to another page of the site fades to it**, and the mark in the masthead moves to the new link. To turn it off,
  put `@view-transition { navigation: none; }` in the CSS of the site.
- **The mark moves to the new current item** in tabs, segmented choices, contents and a nav, where it used to jump. The
  new script `marks` does it. The Astro and React components bring it, and `start()` and `auto.js` run it. In React,
  `Nav`, `Segmented` and `SegmentedNav` now send that small script to the browser.
- **What you open is drawn.** Menus, popovers and dialogs start with their hairline, and the sheet unrolls from it, away
  from the button. Details unfold, and a check mark is drawn. Nothing of it runs with reduced motion, and `--fp-fade: 0s` on
  `:root` turns it off. It needs no other markup. In HTML, `core.css` has a part of it.
- **The pictures of a gallery slide** in and out of the frame, and in the large view. That view opens with the picture
  growing out of its place.
- What has closed stays on the page for 120ms in Chromium, out of reach. A test that looks at once has to wait for it.
- In React, a dialog that state holds keeps its title and what is in it until it is out of sight, also when the state
  behind them is gone.
- A picture of a gallery that isn't on show has `content-visibility: hidden`, where it had `display: none`. Both keep it from
  loading, and `checkVisibility()` says the same.
- If your CSS shows closed `Details` with `content-visibility: visible`, add `block-size: auto` and `opacity: 1`.
- **`ListText` and `ListEnd` are gone.** `ListRow` takes `text` and `end`, and buttons in `actions`. In place of
  `<ListText>Keeps 6 bags apart</ListText>`, write `text="Keeps 6 bags apart"` on the row. In Astro, markup goes in the
  slot of that name. What is between the tags of a row stands between its text and its end. The HTML is the same.
- **A list makes its own columns** from what is in its rows, so `columns` and `--fp-list-columns` can go from most lists.
  Without them, a list whose rows have no text used to give the name 12rem, and now gives it all the room that is left. A
  cell in the middle that isn't an `fp-list-text` is as wide as what is in it, where it used to take the rest.
- `meta` of `Item`, `GridTile` and `Intro` takes a list of texts, and gives each its own element: `meta={["3 g", "15 min"]}`.
- **`PageRail` is a `<div>`** unless told otherwise, so `as="div"` can go. For a rail with facts beside the `<main>`, write
  `as="aside"` next to its `aria-label`. It used to be an `<aside>`.
- **`PagerLink` is gone.** `Pager` takes the 2 pages, and draws nothing when there is neither:
  `prev={{ href: "/clip", title: "Clip" }}` and `next`. The words for the direction are in `prevLabel` and `nextLabel`,
  where they were in `label`. For titles in `<code>`, set `code`. The HTML is the same.
- `Popover` draws its own button when it gets a `label`, as `Menu` does, and makes up the `id`. The button has the
  `aria-label` of the panel. A button of your own still works.
- `FieldGroup` takes `layout="row"` for all that is in it, and so does `fp-field-group` with `data-layout="row"`. On each
  field and switch it still works.
- **Panels can be panes**, for a tool that people have open all day: `<Panels variant="panes">`, or `data-variant="panes"`.
  They share one ground, with a hairline between them, and need no `data-surface`. In a pane:
  - `reading` holds the text to a width that is good to read.
  - `front` picks the pane to show where there is room for only 1. A link to the id of another one shows that instead,
    and `back` is the way back.
  - A `Nav` in `Details` is the sidebar. Where there is no room for it, it goes into a menu in a bar across the top.
- **`themeFrom` is new**, for a site where the reader brings the colors: it makes every color role from a ground, a text
  color and an accent, and keeps the contrast that Fireproof has. It is in `@fireproofed/design/theme-from`, and
  `docs/color.md` says how to use it.
- **`ColorInput` is new**: a hex code, typed or picked. The square at its start opens the color picker of the browser. A
  form sends one value, and a page listens to the text input only. The new script `color` keeps the two in step. The Astro
  and React components bring it, and `start()` and `auto.js` run it.
- `Swatches` is new: the few colors that a theme is made of, as small squares beside its name, in a button or in a list.
  Without an `aria-label` a screen reader skips it.
- `Checkbox` has `count`, for a list of filters: how many things each one stands for, at the end of the row. The row is
  then as wide as its place, all of it can be pressed, and the counts line up. In HTML, put
  `<span class="fp-checkbox-count">26</span>` after the text. Without a count nothing changes.
- What a page shows in full screen fills it. There was a black strip where the scrollbar had been.
- `Steps` is new: what a task did, one step at a time, with a line that fills up while it runs.
- `List` has `layout="stack"`, with 2 lines a row, for a list beside what it opens.
- `Facts` has `layout="columns"`, for 3 to 5 short facts side by side under a title.
- `NavLink` has `icon`.
- It installs on Node 22 without a warning. Only work on the package itself needs Node 24.
- **Charts:** `Bar`, `Meter`, `Trend`, `Chart` with columns or lines, `Runs`, `Split` and `Timeline`, for Astro, React and
  HTML. None of them has a script. [Patterns](docs/patterns.md#charts) says which one answers which question.
- `Facts` has `size="large"` for the numbers a page is about, and `Fact` has `change` for how a number changed.
- 4 colors for the series of a chart, `--fp-chart-1` to `--fp-chart-4`. They are in `theme.json` too.
- In a table, a link in the first cell still makes the whole row the target when a bar stands beside it.
- A table with a caption now has space between that and the line under the title of its section.
- The filter leaves out what is `inert`, so a preview in a tile isn't searched.
- The masthead keeps the space around it when `Panels` with `fill` are inside a `Page`, where they don't fill the window.

- **`GUIDE.md`, `docs/panels.md` and `docs/accessibility.md` are gone.** Their unique details now live in `docs/space.md`,
  `docs/color.md`, `docs/frameworks.md` and `docs/components/panels.md`.

## 0.0.1, 2026-12-27

The first version.
