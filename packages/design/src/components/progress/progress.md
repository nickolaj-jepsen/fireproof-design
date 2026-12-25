Use progress for work that takes more than a few seconds while the reader waits. For work that goes on by itself in a list
of others, a [state](../state/) is enough: "In progress".

## Rules

- **Name the step:** "Rendering wallpapers", not "Loading".
- **Give a number people can use.** "4 of 12" says more than "33%". A percentage is for what has no unit, such as an
  upload.
- **Leave `value` out when you don't know it.** A bar that stops at 99% is a lie people remember. In `Progress` a `max`
  of 0 does the same, such as before the files are counted.
- **Show nothing for the first second.** A bar that comes and goes makes a quick thing feel slow.
- **When it's done, take it away** and show the result, or say it once: "Rendered 12 wallpapers".
- **When it fails, take it away too**, and use a [notice](../notice/) that says how far it got.

The bar has the color of the state "running". The accent is for what is chosen, and nobody chose this.

## For screen readers

It's a real `<progress>`, so its name and value can be read at any time. Give a bar alone, `ProgressBar` or
`fp-progress-bar`, an `aria-label`. A change is not announced by itself. Announce the
end with `role="status"` or `say()`, and not each step on the way.
