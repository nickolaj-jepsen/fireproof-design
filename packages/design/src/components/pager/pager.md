Use a pager at the end of a page that is one of a series: the chapters of a guide, the parts in a collection, posts in
order. When there is no order that people follow, use a [list](../list/) of related things.

## Rules

- **Show the title of the page.** "Next" alone asks people to go and see.
- **Previous at the start, next at the end**, also when only one of them is there. The place says the direction before
  the word does.
- **Say what the order is when it isn't clear**, with `prevLabel` and `nextLabel`, or in `fp-pager-label`: "Older" and
  "Newer" for posts.
- **2 links and no more.** The way up to the whole series is in the [breadcrumbs](../breadcrumbs/) at the top.
- **It comes last.** With a rail, put it in the [page](../page/) after the rail and not in the main part. On a phone a
  rail after the main part goes below it, and would otherwise come after the pager.
- **Give it no margin.** It brings its own space above, because it belongs to the page and not to the last section.

## The 2 pages

`prev` and `next` each take an address and a title. On the first and the last page of a series, one of them is not there.
With neither, `Pager` draws nothing, so it needs no condition around it:

```tsx
const at = parts.findIndex((part) => part.slug === slug);
const to = (part?: Part) => part && { href: `/parts/${part.slug}/`, title: part.name };

<Pager aria-label="Printed parts" prev={to(parts[at - 1])} next={to(parts[at + 1])} />;
```

Set `code` when the titles are typed, such as the names of packages. In React, `link` draws both with the link of your
router.

## For screen readers

The nav has a name, in `aria-label`, so that it can be told from the main one. Each link is read as one:
"Next Drawer divider". `rel="prev"` and `rel="next"` also tell a browser and a search engine how the pages follow each
other.
