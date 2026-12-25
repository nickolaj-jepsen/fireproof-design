Use an icon to make a repeated action quicker to find. Most of the time the word does the work and the icon only
points at it.

## Rules

- **Put the word beside it.** An icon alone is for actions everyone knows: close, search, and copy or download in a
  row of many. Anything else gets misread, and a touch screen has no tooltip to explain it.
- **One icon, one meaning.** `download` always saves a file. If 2 actions could share an icon, neither gets one.
- **Never emoji.** They look different on every system and bring colors of their own.
- **Draw a missing one on the same grid:** 16px square, a 1.4px line, square ends. Set `--fp-icon-shape` to it, or
  add it to `src/icons.ts` when others need it too.

## Size

It is 16px, like the ones in buttons. Set `size`, or `--fp-icon`, beside larger words.

## For screen readers

The icon is an empty `<span>`, so it is skipped. The name has to come from text: visible beside it, or in a
`fp-visually-hidden` span when the icon stands alone.
