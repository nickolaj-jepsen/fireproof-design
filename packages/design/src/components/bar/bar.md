Use a bar where people compare the rows of a list or a table, and which is the most matters before how many. The bar lies
on the line under the row, so the names and the numbers stay where they were. For how much is left of a limit, use a
[meter](../meter/). For how one number changed over time, use a [trend](../trend/). For the parts of a whole on one
line, use a [split](../split/).

## Rules

- **Always print the number too.** The bar shows about how much, and the number says it.
- **Put the longest first,** and say so when it isn't obvious. In another order people have to compare bars that are far
  apart.
- **Give every row the same `max`,** mostly the highest value, also among the earlier ones. Bars with a max each can't be
  compared. For shares of a whole, the max is the total. In HTML, set `--fp-bar-max` once, on the list or the table, and
  each bar takes it from there.
- **Say which number the bar shows** when a row has 2 of them, in the caption or the heading: "Tokens this week".
- **Set `before` for one earlier value,** and print that number as well. It says that something went up or down, and never
  that it is good.
- **Give `null` where nobody counted,** or leave the property out, and write "Not known" in the row. A 0 has no bar either,
  so only the words tell the 2 apart.
- **Leave the bars out when there are only 2 or 3 rows,** or when all values are close. The numbers are then quicker.

## Where it goes

In a [list](../list/) it is in the row, before `ListEnd`. It is not a cell, so the columns stay as they are. In a
[table](../table/) it is in the first cell, after the name or the link, and it goes under the whole row.

In a table that scrolls sideways, the longest bar is as wide as what can be seen, so all of them can be compared before
anyone scrolls.

A row that is the current one has its bar in ink. The others are gray, so a list has no more color with bars than without.

## For screen readers

The bar is hidden from them with `aria-hidden="true"`, because it says nothing that the number in the row doesn't. The same
goes for the mark: give the earlier number a cell with a head of its own, such as "November".
