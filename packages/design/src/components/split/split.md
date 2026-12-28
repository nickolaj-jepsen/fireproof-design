Use a split to show what one whole is made of: 2 to 5 parts that add up to it, such as what fills a disk. It stands where
others draw a pie, and lengths on one line are quicker to compare than slices.

For parts that don't add up to anything, or when there are many, use a [bar](../bar/) in a list or a table. For how much of a
limit is used, use a [meter](../meter/). When only one share matters, a sentence is quicker than any drawing: "48 of 719 runs
failed, about 1 in 15."

## Rules

- **Say the whole in a sentence above it,** with the unit: "1,640 of 2,000 GB used. Pictures take almost half of it." The
  split shows only the parts, and their numbers have no unit.
- **Put the largest part first.** Its name stands under it, where it has the most room. What is left over goes last, also when
  it isn't the smallest.
- **Put a sixth part, and what comes after it, into "Other".** The lines are made for 5, and more can't be told apart. When each
  of them matters, use a [table](../table/).
- **Keep a name to 1 to 4 words.** It stays on one line. When it is longer than its part it covers the lines behind it, and when
  it is longer than the whole bar it is cut off.
- **Set `main`, or `data-main`, on the one part the sentence is about.** It is in ink and the rest is gray, so people see it
  first. With 2 of them nothing is first.
- **Set `state`, or `data-state`, only on a part that needs somebody.** It is taller and has a color. What passed stays gray.
- **Set `numberWidth`, or `--fp-split-number`, when a number has more than 3 characters:** `5ch` for "1,284". Without it the
  names don't start on one edge.

## Small parts, and none

A part is at least 2px wide, so that 1 failed run of 10,000 can still be seen. It then looks larger than it is, and its number
says how much it was.

A part of 0 has no place in the bar and no line, only its name and its number. In React and Astro it has no state either,
because nothing failed. In HTML, leave out `data-state` and the `fp-state` yourself. When all parts are 0, the bar is an empty
outline. Before there is anything to count, say so with [empty](../empty/) instead.

## In a narrow place

In a place under 14rem wide, or with very large text on a phone, there is no room for the lines. It is then a bar with a list under
it, in the same order, and a long name takes more lines.

## For screen readers

It is a real `<dl>`, so each number is read with its name. The bar and the lines are only styles, so nothing has to be hidden or
described. Keep the `<div>` around each pair, with the `<dt>` first: the number stands before the name only to look at. A `<dl>`
has no name of its own, so put a heading above it.
