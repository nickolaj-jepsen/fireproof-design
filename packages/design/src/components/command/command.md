Use a command for one line to run in a shell. For multiple lines or non-commands, use [code](../code/).

- **Omit the leading `$`** (CSS draws it so it is never copied).
- **Name each copy button** with `copyLabel` (`aria-label` in HTML) when a page has more than one command.
- **Wrapping:** `Command` wraps options and paths in `fp-command-word` with `<wbr>` after `/`, `@` and `#` so long lines
  do not break after `--`. In plain HTML, add those wrappers yourself.
- **Alternative tools** (npm, pnpm, Nix) go in [tabs](../tabs/), one command per tab.
