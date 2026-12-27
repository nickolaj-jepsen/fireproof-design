Use a section for each part of a page that people may look for or link to. For headings inside running text, use
[prose](../prose/), which has no line and less space.

## Rules

- **The title names what is in it:** "Parts", "Before you print". It isn't a sentence or a slogan.
- **Show a count when it helps someone decide**, such as whether to scroll or to search. Leave it out for 1 or 2.
- **One thing at the end of the line**, in `end` or `fp-section-end`: a link to the rest, the order, or a
  [filter](../filter/). A second one belongs under the head.
- **A link says where it goes:** "See all 42 wallpapers", not "More".
- **Don't put a section in a section.** If a part needs parts, it's a page, or it needs smaller headings.

## The space

A section keeps its distance from what is above it, and the first one on a page starts at the top. Some components bring
the space of a row with them, so they hang from the line: a [list](../list/), [files](../files/), a list of
[items](../item/), a [table](../table/), [facts](../facts/), [details](../details/), [steps](../steps/), a
[changelog](../changelog/), [fields](../field/) and [switches](../switch/) in the row layout, and [empty](../empty/) where
one of them would be. Anything else gets space above it, and so does each block after the first.

## For screen readers

Give the section an `id`. It can then be linked to, and its title names it, so a screen reader can jump there. In HTML
the title has an id too, and the section names it in `aria-labelledby`. The title is an `<h2>`. The page has one `<h1>`,
in the [intro](../intro/).
