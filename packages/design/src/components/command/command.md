Use a command for one line that people run in a shell, such as how to install something. For more lines, or for anything
that isn't a command, use [code](../code/).

## Rules

- **One command in each.** People copy it, run it, and look at what happens. 2 steps are 2 commands, with a sentence
  between them.
- **Leave out the `$`.** It's drawn before the command, so nobody copies it.
- **It works as it stands.** If something has to be filled in, say so in the text above, and write a name that says
  what: `YOUR_TOKEN`.
- **A long command wraps.** People should see all of it before they run it. `Command` keeps an option or a path in one
  piece. One that is too long for a line breaks after a sign, such as `/` or `@`, and not in a name. In HTML, put each
  of them in a `fp-command-word`, with a `<wbr>` after each `/`, `@` and `#` inside it. Without it the line can break
  after the `--` of an option.
- **When people need only one of a few, use [tabs](../tabs/):** npm, pnpm and Nix are one tab each, with one command in
  it.

## For screen readers

With more than one command on a page, name each button with `copyLabel`, or `aria-label`: "Copy the install command".
The `$` isn't read.
