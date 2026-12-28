Which component to pick for common UI jobs. Each answer is the default; change it when you have a reason.

## Showing many things

| Job                                           | Component                                 |
| --------------------------------------------- | ----------------------------------------- |
| Find one thing by name                        | [List](../src/components/list/list.md)    |
| Long names, or details matter as much as name | [Item](../src/components/item/item.md)    |
| Choose by looking                             | [Grid](../src/components/grid/grid.md)    |
| Compare numbers across rows                   | [Table](../src/components/table/table.md) |
| Facts about one thing                         | [Facts](../src/components/facts/facts.md) |
| What a task did, step by step                 | [Steps](../src/components/steps/steps.md) |
| Download files or browse folders              | [Files](../src/components/files/files.md) |

Add a [filter](../src/components/filter/filter.md) above roughly 20 items. Put per-row extra details (such as an install
command) in a [popover](../src/components/popover/popover.md). Put 3 to 5 key facts under a title in
[facts](../src/components/facts/facts.md) with `layout="columns"`.

## Charts

| Question                              | Component                                                     |
| ------------------------------------- | ------------------------------------------------------------- |
| How do things stand?                  | [Facts](../src/components/facts/facts.md) with `size="large"` |
| Which row is the most?                | [Bar](../src/components/bar/bar.md), in a list or a table     |
| How much of the limit is used?        | [Meter](../src/components/meter/meter.md)                     |
| Which way is this number going?       | [Trend](../src/components/trend/trend.md)                     |
| How much was it each day?             | [Chart](../src/components/chart/chart.md) with columns        |
| How do up to 4 things change in time? | [Chart](../src/components/chart/chart.md) with lines          |
| Which of the last runs failed?        | [Runs](../src/components/runs/runs.md)                        |
| What is the whole made of?            | [Split](../src/components/split/split.md)                     |
| Where did the time of a run go?       | [Timeline](../src/components/timeline/timeline.md)            |

A sentence or a [table](../src/components/table/table.md) is quicker for anything else. There is no pie, gauge or second
axis: use a split, a meter, or 2 charts under each other.

## Actions

- **Page primary action:** one [action link](../src/components/action/action.md) under the title, with at most 2
  underlined [buttons](../src/components/button/button.md) beside it (or more behind
  [details](../src/components/details/details.md)). Reading pages have none.
- **Form, dialog or toolbar primary action:** one `primary` [button](../src/components/button/button.md), placed first.
- **Rare actions:** a [menu](../src/components/menu/menu.md).

## Controls and forms

Put fields in a one-column [field group](../src/components/field/field.md); use a
[stack](../src/components/stack/stack.md) when a form also contains a notice or table. How React holds state for each is
in [frameworks](frameworks.md#state).

| Answer type                         | Component                                                          |
| ----------------------------------- | ------------------------------------------------------------------ |
| Text, number, date                  | [Input](../src/components/input/input.md)                          |
| On or off, takes effect immediately | [Switch](../src/components/switch/switch.md)                       |
| Yes or no, saved with the form      | [Checkbox](../src/components/checkbox/checkbox.md)                 |
| 1 of 2 to 5 short words             | [Segmented](../src/components/segmented/segmented.md)              |
| 1 of 2 to 7 needing explanation     | [Radio](../src/components/radio/radio.md)                          |
| 1 of many known values              | [Select](../src/components/select/select.md)                       |
| Any of a few                        | [Checkbox](../src/components/checkbox/checkbox.md), in a field set |
| Approximate amount                  | [Slider](../src/components/slider/slider.md)                       |
| Color                               | [Color input](../src/components/color/color.md)                    |

## Feedback, waiting and empty

- **Field error:** under the field ([field](../src/components/field/field.md)), keeping what was typed.
- **Form summary or page-section error:** [notice](../src/components/notice/notice.md) above it (whole-page failure gets
  its own page, see the [404 template](../../../apps/docs/src/templates/not-found.tsx)).
- **Nothing to show:** [empty](../src/components/empty/empty.md) on the same edge where the list would sit.
- **Waiting:** nothing under 1 second; counted work uses [progress](../src/components/progress/progress.md); inspectable
  step logs use [steps](../src/components/steps/steps.md) with the running step open; background row work uses
  [state](../src/components/state/state.md). Do not use gray skeleton bars.
- **Destructive action:** undo immediately when possible, otherwise confirm once in a
  [dialog](../src/components/dialog/dialog.md).

## Navigation

| Job                           | Component                                                   |
| ----------------------------- | ----------------------------------------------------------- |
| Site-wide (at most 5 links)   | [Masthead](../src/components/masthead/masthead.md)          |
| Many pages in a rail or panel | [Nav](../src/components/nav/nav.md)                         |
| Full-window multi-pane tool   | [Panels](../src/components/panels/panels.md) (`panes`)      |
| Headings of a long page       | [Contents](../src/components/contents/contents.md)          |
| Previous / next in a series   | [Pager](../src/components/pager/pager.md)                   |
| Hierarchy from 2 levels down  | [Breadcrumbs](../src/components/breadcrumbs/breadcrumbs.md) |

Put shareable filter/tab state in the URL with `url` on [filter](../src/components/filter/filter.md) and
[tabs](../src/components/tabs/tabs.md) (`data-fp-filter-url`, `data-fp-tabs="url"`).
