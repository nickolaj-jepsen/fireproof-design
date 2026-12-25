# Adding a component

A component is one folder in `src/components/`. Read `button`, `list`, `notice` and `field` first: they are the
reference for everything below.

| File                  | What it holds                                                                                 |
| --------------------- | --------------------------------------------------------------------------------------------- |
| `<name>.module.css`   | The styles. `.root` is published as `fp-<name>` and `.part` as `fp-<name>-<part>`.            |
| `<name>.tsx`          | The React components.                                                                         |
| `<name>.contract.ts`  | What is public: the class names, the attributes, the custom properties, the scripts it needs. |
| `<name>.examples.tsx` | Each example in React and in HTML. A test holds the two to the same markup.                   |
| `<name>.md`           | The guide: when to use it, the rules with their reasons, and what assistive technology needs. |

## Styles

- Take every color, size, space and line height from a token. `dist/css/tokens.css` lists them. No raw colors, no
  shadows, no gradients.
- Write plain nested CSS. The build puts it in the layer `fp.components`, so a site's own CSS always wins.
- Keep the 8px rhythm: a line of text, a row and a control are each a multiple of 8px. A hairline is a border, and
  the padding on its side is `var(--fp-hair)` smaller.
- Hover and focus change a color, a background or an underline. Nothing changes size or place.
- Corners use `--fp-radius-control` or `--fp-radius-panel`. Both are 0 except in panels.
- Use logical properties, and a container query where the layout depends on the place and not the window. The usual
  steps are 34rem for a component and 40rem for the page.
- A variation is `data-variant`, a meaning is its own attribute (`data-state`, `data-tone`), and what the platform
  already says is styled from there: `aria-current`, `:checked`, `[open]`, `:disabled`.
- Properties that are not public start with `--_`.
- Mono for what is typed, counted or copied, with `font-variant-ligatures: none`. Serif for the rest. Align a row that
  mixes them on the baseline.
- `icon("name")` in a mask stands for a drawing from `src/icons.ts`.
- Forced colors drop backgrounds. When a background carries meaning, give it a border or an outline there.

## React

- It has to work in a server component: no hooks, no context, no event handlers of its own. What needs script uses a
  shared one from `src/scripts/`, hooked up with a `data-fp-*` attribute.
- Take the props of the element, put `{...rest}` first and merge `className` with `cx`.
- The default variant leaves its attribute out: `data-variant={unless("frame", variant)}`.
- Name props after what the reader sees: `label`, `hint`, `actions`. A boolean is for something that is there or not.
- React writes `commandfor`, `command` and `popoverTarget` through to the DOM.

## Examples

- Start with the plainest use. Show every class and every value of every attribute at least once: a test checks it.
- Use the running material, so the examples read as one site: a wallpaper gallery ("Fog on the fjord"), printed parts
  ("Bag comb"), agents and their tasks, a theme editor. Real words, never lorem ipsum.
- Ids are unique within the file.

## The guide

- No top heading. Open with what to use it for, and what to use instead for the neighbor case.
- Rules are bold, then the reason. Three to seven of them.
- Sentence case, short sentences, no em dashes, no middle dots, digits for numbers.

## Checking it

```sh
node scripts/css.ts                     # types of the class names, after a change to a .module.css
FP_ONLY=<name> pnpm exec vitest run     # the contract
pnpm exec tsc -p .
node scripts/shot.ts <name> --out /tmp/shots                     # pictures in both themes, wide and phone
node scripts/shot.ts <name> --out /tmp/shots --surface panels --density compact
```

`shot.ts` also reports contrast and other accessibility problems, a page that scrolls sideways, and anything that moves
under the pointer. Look at the pictures: it can't tell whether something looks right.
