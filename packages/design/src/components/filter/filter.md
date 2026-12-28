Use a filter to search a list, grid or table already on the page (worth adding from about 20 items). For server-side
search, use an [input](../input/) in a form.

- **Placement:** directly above the list on the same edge, or in its [section](../section/) head.
- **Matching:** matches every word in any order, case- and accent-insensitively across item text, image `alt`, and
  `data-fp-filter-words` (ignoring menus, popovers, dialogs and what is `inert`). Opens closed [details](../details/)
  containing a match until cleared, and inserts the empty message right after the list.
- **Shortcut `/`:** pass `slash` (`aria-keyshortcuts="/"`) only on pages where searching is the primary task (single-key
  shortcuts interfere with voice control).
- **URL sync (`url`):** to prevent a flash of the unfiltered list on load, load the filter script in `<head>` with
  `blocking="render"` only on pages that use `url`.

## Controlled state (React)

When React state owns the list, filter in state with `matches` (same matching logic as the script) and pass `shown` and
`all`:

```tsx
const [search, setSearch] = useState("");
const shown = jobs.filter((job) => matches(search, job.name, job.state));

<Filter things="jobs" value={search} onValueChange={setSearch} shown={shown.length} all={jobs.length} />
{shown.length ? <List>{shown.map((job) => …)}</List> : <Empty title={`No jobs match “${search.trim()}”.`} />}
```

## Combining with a segmented filter (no script)

Put a [segmented](../segmented/) choice between the head and the list (omitting empty categories) and hide non-matching
rows in CSS; the filter automatically searches and counts only visible rows:

```html
<div class="fp-segmented" role="radiogroup" aria-label="State">
  <label class="fp-segmented-item"
    ><input type="radio" name="print" value="all" checked />All</label
  >
  <label class="fp-segmented-item"
    ><input type="radio" name="print" value="printed" />Printed</label
  >
</div>
<ul role="list" class="fp-list" id="parts">
  <li class="fp-list-row" data-print="printed">…</li>
</ul>
```

```css
main:has(input[value="printed"]:checked) #parts > :not([data-print="printed"]) {
  display: none;
}
```

In Astro, use `<style is:global>` because scoped styles cannot reach `<main>` in the layout.

## Localization

Pass the plural noun in `things` and override labels in `words` (in HTML: `data-fp-filter-count`,
`data-fp-filter-empty`, `data-fp-filter-clear-text`):

| Key           | Default                         |
| ------------- | ------------------------------- |
| `label`       | `Search wallpapers`             |
| `count`       | `{shown} of {all}`              |
| `clear`       | `Clear`                         |
| `empty`       | `No wallpapers match “{term}”.` |
| `clearSearch` | `Clear the search`              |
