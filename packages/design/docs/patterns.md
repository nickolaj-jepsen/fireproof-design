What to use for the things that come up on every site. Each answer is the default. Change it when you have a reason.

## Showing many things

| What people do                                  | Use                                       |
| ----------------------------------------------- | ----------------------------------------- |
| Look for one by its name                        | [List](../src/components/list/list.md)    |
| Read a long name, or need the details to choose | [Item](../src/components/item/item.md)    |
| Choose by looking                               | [Grid](../src/components/grid/grid.md)    |
| Compare numbers across rows                     | [Table](../src/components/table/table.md) |
| Read the facts about one thing                  | [Facts](../src/components/facts/facts.md) |
| See what a task did, and how it went            | [Steps](../src/components/steps/steps.md) |
| Download files                                  | [Files](../src/components/files/files.md) |

**One kind of thing in one kind of view.** If half the rows are something else, they are 2 lists.

**Over about 20, add a [filter](../src/components/filter/filter.md).** Under that, looking is faster than typing.

**Sort by what people came for**, and say it when it isn't obvious: "Newest first".

**What is only for the one they picked** goes in a [popover](../src/components/popover/popover.md) in its row or its tile,
such as the command that installs it.

**The 3 to 5 facts that people check each time** stand side by side under the title, in
[facts](../src/components/facts/facts.md) with `layout="columns"`.

## The one main action

Every page is for something, and one action says what.

- **On a page,** use an [action link](../src/components/action/action.md) under the title: large text with an accent line. Say what they
  get: "Download 4K". Put the size beside it if it's large.
- **In a form, a dialog or a toolbar,** use a [button](../src/components/button/button.md) with `primary`. It comes first.
- **Some pages have none.** An article is for reading.

Other ways to do the same thing go beside it as underlined buttons, at most 2, or behind [details](../src/components/details/details.md): "Other sizes".

## Asking for something

- **One column.** 2 columns get filled in the wrong order.
- **In the order people know the answers.** Put what is easy first.
- **As few as possible.** For each field, ask what happens if it's left out.
- **A good default beats a question.**

The fields go in a [field group](../src/components/field/field.md), which sets the space between them and keeps them from getting
wider than the answers. When a form also has a notice or a table, put the parts in a [stack](../src/components/stack/stack.md).

| The answer is                      | Use                                                                |
| ---------------------------------- | ------------------------------------------------------------------ |
| Text, a number, a date             | [Input](../src/components/input/input.md)                          |
| On or off, right away              | [Switch](../src/components/switch/switch.md)                       |
| Yes or no, saved with the form     | [Checkbox](../src/components/checkbox/checkbox.md)                 |
| One of 2 to 5 short words          | [Segmented](../src/components/segmented/segmented.md)              |
| One of 2 to 7 that need explaining | [Radio](../src/components/radio/radio.md)                          |
| One of many known values           | [Select](../src/components/select/select.md)                       |
| Any of a few                       | [Checkbox](../src/components/checkbox/checkbox.md), in a field set |
| About how much                     | [Slider](../src/components/slider/slider.md)                       |

How each of them is held in state is in [frameworks](frameworks.md).

## When something goes wrong

- **In a field:** the error goes under it, and the text stays as it was typed. See [field](../src/components/field/field.md).
- **After sending a form:** a [notice](../src/components/notice/notice.md) above the form says how many things to fix and links to each.
- **In one part of a page:** a notice in its place. The rest keeps working.
- **The whole page:** a page of its own, with what happened and a way on. See the [404 template](../../../apps/docs/src/templates/not-found.tsx).

Say what is still safe. Keep what the reader wrote.

## When there is nothing

Use [empty](../src/components/empty/empty.md) where the list would have been, on the same edge.

- **Nothing yet:** what will be here, and how to start.
- **No match:** repeat the search, and offer to clear it.
- **All done:** say so, and stop. "Nothing to review."

## While waiting

- **Under a second:** show nothing. A flash of a spinner makes it feel slower.
- **Longer:** say the step, and leave the page as it is. Don't replace the text with gray bars: they move when the text
  comes.
- **When it can be counted:** [progress](../src/components/progress/progress.md) with a number.
- **When it has steps that people look into:** [steps](../src/components/steps/steps.md), with the one that runs open.
- **When it goes on in the background:** a [state](../src/components/state/state.md) on the row it's about.

## Before something is destroyed

1. **Can it be undone?** Then do it right away, and offer "Undo" where it happened.
2. **If not,** ask in a [dialog](../src/components/dialog/dialog.md). The title says what will be gone. The button repeats the verb.
3. **Never ask twice.** People learn to press the button without reading.

## Finding your way

- **In a site:** the [masthead](../src/components/masthead/masthead.md) has at most 5 links.
- **In a manual or an app:** a [nav](../src/components/nav/nav.md) in a rail or a panel.
- **In a tool that people have open all day:** [panels](../src/components/panels/panels.md) as panes: where to go, what there
  is, and the one that is open.
- **In a long page:** [contents](../src/components/contents/contents.md) in the rail.
- **To the next one:** a [pager](../src/components/pager/pager.md) at the end.
- **Up:** [breadcrumbs](../src/components/breadcrumbs/breadcrumbs.md) above the title, from 2 levels down.

**Every view worth going back to has an address.** When people would share it, the search and the chosen tab go in there
too: with `url` on a [filter](../src/components/filter/filter.md) and on [tabs](../src/components/tabs/tabs.md), or `data-fp-filter-url` and
`data-fp-tabs="url"`.
