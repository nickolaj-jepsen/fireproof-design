Use a split to show what one whole is made of: 2 to 5 parts that add up to it, where others draw a pie. For amounts that
don't add up to anything, or when more than 5 parts matter, use a [bar](../bar/) in a table; for how much of a limit is
used use a [meter](../meter/).

- **Say the whole in a sentence above it,** with the unit: the split shows only the parts. A `<dl>` has no name of its
  own, so give it a heading too.
- **Order:** the largest first, and what is left over last. Add up small parts that don't matter to "Other".
- **Names of 1 to 4 words.** They stay on one line, and one that is longer than the whole bar is cut off. Under `14rem`
  the names are a list under the bar, and can wrap.
- **Numbers over 3 characters** need `numberWidth` (`--fp-split-number`), or the names don't start on one edge.
- **Tiny parts** are drawn at least 2px wide, so they look larger than they are. A part of 0 has only its name and
  number.
- **In HTML,** keep the `<dt>` first, although the number is shown before it.
