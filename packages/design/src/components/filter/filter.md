Use a filter above a list, a grid or a table that is on the page as a whole, from about 20 things. Under that, looking is
faster than typing. To search what isn't on the page, use an [input](../input/) in a form that goes to the results.

## Rules

- **Put it right above what it searches**, on the same edge, or in the head of its [section](../section/). How many there
  are in all stands in that head.
- **It finds every word, in any order**, and doesn't care about case or accents: "fjord fog" finds "Fog on the fjord". It
  searches the text of each item and the `alt` of its pictures. Add words with `data-fp-filter-words`.
- **When nothing matches it repeats the search and offers a way out:** "No wallpapers match “fjrod”. Clear the search."
  The message stands where the list was.
- **Keep the search in the address** with `url`, or `data-fp-filter-url`, when people would share the result or go back
  to it.
- **The key `/` is for a page where searching is the main thing to do.** Some people speak to their computer or hit keys
  by accident, and one key alone can then take them somewhere they didn't ask for. Set it with `slash`, or
  `aria-keyshortcuts="/"`.

## What it searches

The items are the children of the element it names, or the rows in the body of a table. When they stand in groups, mark
each with `data-fp-filter-item`. A group without a match is hidden, and closed [details](../details/) with a match are
opened until the search is cleared.

The count, the message and the buttons that clear can stand anywhere on the page, as long as they are nearer to this field
than to another one.

## When React draws the list

The script works on a list that stays as it is. A list that comes from state is searched there. Keep the search in state,
draw what matches, and tell the filter how many there are:

```tsx
const [search, setSearch] = useState("");
const shown = jobs.filter((job) => matches(search, job.name, job.state));

<Filter things="jobs" value={search} onValueChange={setSearch} shown={shown.length} all={jobs.length} />
<List>{shown.map((job) => …)}</List>;
```

`matches` is what the script uses too: every word, in any order, whatever the case and the accents. "Select all" then
selects what is on the screen, which it can't when the script has only hidden the rest.

## In a head

As the `end` of a [section](../section/) it takes no room of its own. The message is too long for the head, so give the
filter `none={false}` and put a `FilterNone`, or `fp-filter-none`, right after the list. When nothing matches the list is
hidden, and the message has its place. With the search in state, give it `term` and `onClear`, and draw it only when
nothing matches.

## With a choice beside it

A [segmented](../segmented/) choice, such as "All, Printed, In progress", needs no script. It stands between the head and
the list. Give each row an attribute that says which it is:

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

Then hide the others in CSS, and the filter searches and counts only what is left:

```css
main:has(input[value="printed"]:checked) #parts > :not([data-print="printed"]) {
  display: none;
}
```

## With the search in the address

The page is drawn with the whole list, and jumps when the script applies the search. To avoid it, put the script in the
`<head>` with `blocking="render"`. The page then waits for it, so do that only where the search is in the address.

## Without script

The filter needs it, so `data-fp-script` takes it off the page, and the whole list is there.

## In another language

Give the plural in `things`, and the words around it:

| Prop         | On           | Unless set                      |
| ------------ | ------------ | ------------------------------- |
| `label`      | `Filter`     | `Search wallpapers`             |
| `count`      | `Filter`     | `{shown} of {all}`              |
| `clearLabel` | `Filter`     | `Clear`                         |
| `message`    | `FilterNone` | `No wallpapers match “{term}”.` |
| `clearLabel` | `FilterNone` | `Clear the search`              |

`Filter` draws a `FilterNone` by itself. Give it your own in `none`, which is a slot in Astro. In HTML the words are
in the markup, and `data-fp-filter-count` holds the wording of the count.

## For screen readers

The count is read out when the reader stops typing: "12 of 40". Escape clears the field, and the whole count is read out.
