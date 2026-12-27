Use steps for what a task did, in the order it did it: the log of a build, a check of many files, an import. Each line
says what was done and how it went, so people open only the one that needs them.

For text that some readers need and most don't, use [details](../details/): a summary there says what is inside, and has
no result. For one thing to wait for, use [progress](../progress/). For things to choose from, use a [list](../list/).

## Rules

- **Open the step that runs, or that went wrong**, with `open`. Someone who comes to a log wants that one, and the others
  only have to say how they went.
- **Don't close a step when it's done.** Someone may be reading it, and what is under it would jump. It can be closed the
  next time the page loads.
- **Say how each step went in a word or a number**, in `end` or `fp-steps-end`: "4 of 4", "Fits". People then know which
  one to open.
- **A [state](../state/) goes there only when someone has to do something.** Green on each step that went well hides the
  one that didn't.
- **Don't put steps in a step.** What a step gave is lines. A task with steps in its steps is 2 tasks.
- **Keep a line short:** what it is, and a number or a word in `end`. Output to read or copy goes in a [code](../code/)
  block of its own.
- **A step that gave nothing has nothing to open.** Leave its lines out, and in HTML make it a `div`.

## While it runs

Set `value`, `max` and `barLabel`, or put a `progress` with the class `fp-steps-bar` before the first step. The line above
the steps then fills up. Say the same in words in the [section head](../section/), such as "7 of 10 checks", because a
line alone doesn't say of what.

When it's done, leave `value` out. The bar goes, the line of the section is under it, and nothing moves. New steps go at
the end, for the same reason.

## In a narrow place

How it went stands at the end of the line. When the name would get less than 8rem beside it, it goes under the name.

## For screen readers

Each step is the browser's own `<details>`, which says whether it's open, and its lines are a list, so they are counted.
How it went is read with the name: "astro 0 of 3". `barLabel`, or `aria-label`, names the bar. A change is not announced
by itself: announce the end, as with [progress](../progress/).
