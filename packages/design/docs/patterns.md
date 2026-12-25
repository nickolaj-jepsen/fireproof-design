What to use for the things that come up on every site. Each answer is the default. Change it when you have a reason.

## Showing many things

| What people do                                  | Use                          |
| ----------------------------------------------- | ---------------------------- |
| Look for one by its name                        | [List](components/list.md)   |
| Read a long name, or need the details to choose | [Item](components/item.md)   |
| Choose by looking                               | [Grid](components/grid.md)   |
| Compare numbers across rows                     | [Table](components/table.md) |
| Read the facts about one thing                  | [Facts](components/facts.md) |
| Download files                                  | [Files](components/files.md) |

**One kind of thing in one kind of view.** If half the rows are something else, they are 2 lists.

**Over about 20, add a [filter](components/filter.md).** Under that, looking is faster than typing.

**Sort by what people came for**, and say it when it isn't obvious: "Newest first".

## The one main action

Every page is for something, and one action says what.

- **On a page,** use an [action link](components/action.md) under the title: large text with an accent line. Say what they
  get: "Download 4K". Put the size beside it if it's large.
- **In a form, a dialog or a toolbar,** use a [button](components/button.md) with `primary`. It comes first.
- **Some pages have none.** An article is for reading.

Other ways to do the same thing go beside it as quiet links, or behind [details](components/details.md): "Other sizes".

## Asking for something

- **One column.** 2 columns get filled in the wrong order.
- **In the order people know the answers.** Put what is easy first.
- **As few as possible.** For each field, ask what happens if it's left out.
- **A good default beats a question.**

| The answer is                      | Use                                                |
| ---------------------------------- | -------------------------------------------------- |
| Text, a number, a date             | [Input](components/input.md)                       |
| On or off, right away              | [Switch](components/switch.md)                     |
| Yes or no, saved with the form     | [Checkbox](components/checkbox.md)                 |
| One of 2 to 5 short words          | [Segmented](components/segmented.md)               |
| One of 2 to 7 that need explaining | [Radio](components/radio.md)                       |
| One of many known values           | [Select](components/select.md)                     |
| Any of a few                       | [Checkbox](components/checkbox.md), in a field set |
| About how much                     | [Slider](components/slider.md)                     |

## When something goes wrong

- **In a field:** the error goes under it, and the text stays as it was typed. See [field](components/field.md).
- **After sending a form:** a [notice](components/notice.md) above the form says how many things to fix and links to each.
- **In one part of a page:** a notice in its place. The rest keeps working.
- **The whole page:** a page of its own, with what happened and a way on. See the [404 template](templates/not-found).

Say what is still safe. Keep what the reader wrote.

## When there is nothing

Use [empty](components/empty.md) where the list would have been, on the same edge.

- **Nothing yet:** what will be here, and how to start.
- **No match:** repeat the search, and offer to clear it.
- **All done:** say so, and stop. "Nothing to review."

## While waiting

- **Under a second:** show nothing. A flash of a spinner makes it feel slower.
- **Longer:** say the step, and leave the page as it is. Don't replace the text with gray bars: they move when the text
  comes.
- **When it can be counted:** [progress](components/progress.md) with a number.
- **When it goes on in the background:** a [state](components/state.md) on the row it's about.

## Before something is destroyed

1. **Can it be undone?** Then do it right away, and offer "Undo" where it happened.
2. **If not,** ask in a [dialog](components/dialog.md). The title says what will be gone. The button repeats the verb.
3. **Never ask twice.** People learn to press the button without reading.

## Finding your way

- **In a site:** the [masthead](components/masthead.md) has at most 5 links.
- **In a manual or an app:** a [nav](components/nav.md) in a rail or a panel.
- **In a long page:** [contents](components/contents.md) in the rail.
- **To the next one:** a [pager](components/pager.md) at the end.
- **Up:** [breadcrumbs](components/breadcrumbs.md) above the title, from 2 levels down.

**Every view worth going back to has an address.** When people would share it, the search and the chosen tab go in there
too: with `url` on a [filter](components/filter.md) and on [tabs](components/tabs.md), or `data-fp-filter-url` and
`data-fp-tabs="url"`.
