Use panels for multi-section pages (settings, overviews) and [panes](#panes) for full-window tools (sidebar, list,
detail). Reading pages need neither; use [page](../page/) with hairlines and space.

- **Panels vs panes:** panels require `data-surface="panels"` on the whole page (on `<html>` when site-wide) and never
  hold boxes inside (no `variant="card"` [items](../item/)). Panes (`variant="panes"`, also on nested `Panels`) share
  the page ground with hairlines between them and omit `data-surface="panels"`.
- **Head actions:** in panels, use at most 2 underlined buttons in `actions` (`fp-panels-head`). In panes, the head is a
  toolbar: use framed buttons with the single `primary` button last. Row actions stay in rows.
- **Flush media:** `flush` (`data-flush`) removes body padding for pictures, maps or code. A single image fills the
  panel (and clips under `fill`); wrap it in a `<div>` to scroll instead.
- **Full-window apps (`fill`):** set `height` (`--fp-panels-height`) to `calc(100dvh - var(--fp-mast))` when a masthead
  sits above. Under `40rem`, `fill` disables so the page scrolls normally.
- **Keyboard scrolling and landmarks:** on a scrolling `Panel` holding only text, pass `tabindex="0"`, `role="region"`
  and a label via `bodyProps`. Make the top-level `Panels` (or the area beside a sidebar) `as="main"` with `id="main"`
  when replacing [Page](../page/).

## Panes

- **Reading width:** add `reading` (`data-reading`) on the detail pane to cap line length.
- **Collapsible sidebar:** a lone [Details](../details/) holding a [Nav](../nav/) in the sidebar pane collapses into a
  top bar under `67rem` (label the summary `"Menu"`; with `fill`, the open nav caps at half height). Because this bar
  replaces [Masthead](../masthead/), add a `fp-visually-hidden` skip link to the list inside the sidebar head. A second
  `Nav` in those details pins to the bottom of the sidebar for app-wide links (search, settings).
- See the [workspace template](../../../../../apps/docs/src/templates/workspace.tsx) for a full 3-pane layout.

## One at a time in a narrow place

Set `front` (`data-front`) on the list panel so under `48rem` only it shows (all siblings in that `Panels` must be
`Panel`, not nested `Panels`). Linking to another panel's `id` (or an id inside it) switches panes without script; put a
return link in `back` (`fp-panels-back`) pointing to the row's `id` so users return to their place.

With a client router, move `front` in state. If a `#hash` remains in the URL, it overrides `front`, so call
`location.replace("#")` before moving `front`.
