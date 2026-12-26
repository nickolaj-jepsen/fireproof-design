Use a link to go to another page, or to another place on this one. To do something here, such as save or copy, use a
[button](../button/). For the one thing a page is for, such as a download, use an [action link](../action/).

## Rules

- **Link the words that name the place:** "the print settings", never "here" or "read more". People jump from link to
  link and read only those words.
- **A link in a sentence is always underlined.** It has the color of strong text, so without the line nobody can tell
  it is a link.
- **`quiet` is for a list of links**, such as a menu or a footer. The place says what they are, and 10 underlines in a
  row are noise.
- **Mark a link to another site with `external`** in text, in a table and in facts. The reader then knows they are leaving.
  In a [masthead](../masthead/) or a [footer](../footer/) the name of the site says it. In a [list](../list/), put the
  name of the site in a cell with `ListText`.
- **Open it in the same tab.** Readers who want a new tab know how to get one, and a new tab breaks the back button.
- **Don't link the same page twice in 1 paragraph.** The first is enough.

## With or without the class

In a sentence, an `<a>` without a class looks the same as `Link`, or `fp-link`. That is for links from Markdown. Use the
class for `quiet` and `external`, or where a component around it takes the line away.

In React, `link` draws it with the link of your router.

## For screen readers

The icon says nothing by itself. The words "external site" are in a span with `fp-visually-hidden` at the end of the
link. `external` adds them, and `externalLabel` changes them, such as to another language.
