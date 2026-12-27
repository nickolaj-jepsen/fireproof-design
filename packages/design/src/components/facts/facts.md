Use facts for what people look up about one thing: a size, a version, a license. To compare things by the same facts,
use a [table](../table/). For settings that can be changed, use a [field](../field/) with its label beside it.

## Rules

- **A label is 1 or 2 words, and the value is as short as it can be.** A whole sentence belongs in the text.
- **Put the fact people come for first.** The rest can follow in the order they would ask.
- **Keep the same order on every page** of the same kind, so people learn where to look.
- **Leave out a fact that isn't known**, or say "Not known" when people would wonder.
- **Set `mono`, or `data-mono`, on a value that is counted, typed or copied:** a size, a version, a date. Words stay in
  serif.
- **Set `labelWidth`, or `--fp-facts-label`, when all the labels are short.** The values then stand closer to them.
- **Don't repeat what the page already shows**, such as the name in the title.

## More than one value

Short ones, such as tags, go on one line with commas between them. Use a list when each needs a line of its own.

## In a rail

Use `layout="stack"`, or `data-layout="stack"`, in a rail or a panel. The label is then over the value, and both start
on the same edge as everything else there. The default does this by itself when its place is under 30rem wide.

## Under a title

Use `layout="columns"`, or `data-layout="columns"`, for 3 to 5 facts that people check each time they open a thing, such
as who does it and since when. They stand side by side, and 2 on a line in a narrow place. The columns don't
follow the values, so each fact stays put from one thing to the next.

Put the longest value last. The columns are as wide as each other, but that one is never under 10rem. With more facts, or with one that needs a sentence, use the
default: a column has room for a word or 2.

## For screen readers

It is a real `<dl>`, so each value is read with its label. Keep the `<div>` around each pair: it holds them together. A
list of values is a `<ul role="list">`, so they are counted.
