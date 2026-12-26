# Adding a component

A component is one folder in `src/components/`. Read `button`, `list`, `notice` and `field` first: they are the
reference for everything below.

| File                    | What it holds                                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| `<name>.module.css`     | The styles. `.root` is published as `fp-<name>` and `.part` as `fp-<name>-<part>`.            |
| `<name>.contract.ts`    | What is public: the class names, the attributes, the custom properties, the scripts it needs. |
| `<name>.tsx`            | The React components.                                                                         |
| `<Name>.astro`          | The same components for Astro, a file for each.                                               |
| `<name>.examples.tsx`   | Each example in React and in HTML. A test holds the two to the same markup.                   |
| `<name>.examples.astro` | The same examples in Astro, by the same names. A test holds them to that HTML too.            |
| `<name>.md`             | The guide: when to use it, the rules with their reasons, and what assistive technology needs. |

## Styles

- Take every color, size, space and line height from a token. `dist/css/tokens.css` lists them. No raw colors, no
  shadows, no gradients.
- Write plain nested CSS. The build puts it in the layer `fp.components`, so a site's own CSS always wins.
- Keep the rhythm: a line of text, a row and a control are each a multiple of 8px, and of 4px in compact. A hairline is a border, and
  the padding on its side is `var(--fp-hair)` smaller.
- Hover and focus change a color, a background or an underline. Nothing changes size or place.
- What goes past the words, such as a fill, a ring or a mark, goes `var(--fp-reach)` past them.
- A part that holds any content puts space above each block after the first, with `:where(.part > * + *)` at the top
  level. It has no weight there, so a component with a margin of its own keeps it.
- `base.css` underlines every `<a>` without a class, because it's in a sentence. A component with plain links in a list, a
  bar or a heading takes the line away itself, with `text-decoration-line: none`.
- Corners use `--fp-radius-control` or `--fp-radius-panel`. Both are 0 except in panels.
- Use logical properties, and a container query where the layout depends on the place and not the window. The usual
  steps are 34rem for a component and 40rem for the page.
- A variation is `data-variant`, a meaning is its own attribute (`data-state`, `data-tone`), and what the platform
  already says is styled from there: `aria-current`, `:checked`, `[open]`, `:disabled`.
- Properties that are not public start with `--_`.
- Mono for what is typed, counted or copied, with `font-variant-ligatures: none`. Serif for the rest. Align a row that
  mixes them on the baseline.
- `icon("name")` in a mask stands for a drawing from `src/icons.ts`. Add one there when many places need it.
- Forced colors drop backgrounds. When a background carries meaning, give it a border or an outline there.

## React

- It has to work in a server component and in an `.astro` file: no hook but `useId`, no context, no `cloneElement`. A
  `ref` or a handler is only there when the page gives state or a handler, because a server component can't have one.
  The gallery is the exception. Its radios need the name of the set around them, also from a component of the page, so
  `gallery-choice.tsx` has a context and is a client module. In an `.astro` file, which no context reaches, it throws.
- What needs script uses a shared one from `src/scripts/`, hooked up with a `data-fp-*` attribute, and draws `<Scripts />`.
  When the page's state holds the value, React does the work and the attribute is left out. Never both.
- What a script writes to gets `suppressHydrationWarning`. A part of the page that comes late is changed before React sees
  it.
- State is `value` with `onValueChange(value)` where the event can't give the right type. Elsewhere it's React's own event.
- Put the `name` or the label before an id from `useId`. A server can count to the same number twice.
- Take the props of the element, put `{...rest}` first and merge `className` with `cx`.
- The default variant leaves its attribute out: `data-variant={unless("frame", variant)}`.
- Name props after what the reader sees: `label`, `hint`, `actions`. A boolean is for something that is there or not.
- `label` always shows. A name that only a screen reader says is `aria-label`, and for a part inside it ends in `Label`:
  `closeLabel`.
- `className` and `style` go on the outermost element, and the rest on the part people use. In a row, an item and a tile,
  that is the `<li>`.
- One name for one thing, as a prop and as a part: `title` is a heading, `meta` is short facts with an element each, and
  `end` is what stands at the end of a line.
- Everything that draws a link takes `link?: LinkElement` as its last prop, so that a router can draw it: `link: A = "a"`,
  then `<A>`. Everything that can be the current one takes `current?: Current`, written with `currentAs`: "page" where the
  links are pages, "true" where they are things.
- Words the component writes itself, such as "Close", are props with the English as default. A page can then be in another
  language.
- A custom property that people set often has a prop, named after what it sets: `labelWidth` for `--fp-field-label`.
- What needs a name for a screen reader asks for it in its types. `test/types.tsx` has the mistakes that types refuse.
- React writes `commandfor`, `command` and `popoverTarget` through to the DOM.

## Astro

Written by hand, because what is quick in Astro is not what a translation of React gives. `item`, `button` and `copy` are
the reference. `src/astro.ts` has the helpers.

- Write `<a>` and `<span>` out in 2 branches. `<Tag>` with a name in a variable takes a slow path in Astro, and only a
  heading that is not on its usual level is worth it.
- No `await` between the `---`. It makes Astro wait for the component before it draws what comes after.
- What can be a slot or a prop goes through `fill()`, and through `part()` when its element is only there with something in
  it. A `<slot>` with the prop as its fallback shows nothing when the slot turns out to be empty.
- Something a component can't do without is checked with `need()` or `needSlot()`.
- A control reads its label, hint and error with `read()`, which says whether it stands in a field and makes the ids.
- A component without a bare `<slot />` types its `children` as `OnlySlots`. `never` refuses 2 slots at once.
- A component that has its `class` on another element than `{...rest}` puts `{...scope(rest, more)}` there too, or a scoped
  `<style>` of the page doesn't reach it.
- Write class names in full, `class="fp-item-name"`, and import the stylesheet only for its effect. Import nothing that isn't
  drawn: each import is CSS on the page.
- `{...rest}` goes first in the tag. Of 2 equal attributes the first one counts, so what a page may change is a default
  between the `---`, as `type = "button"` is.
- A `<script>` calls `run()` with only what the component needs. Put it inside the outer element, where no selector counts
  the children. Never put markup with a script in a variable or a list: the compiler then drops it without a word.
- Props are named as in React, and attributes as in HTML.
- An example shows its whole source on the site, so it has nothing but imports between the `---`.

## The contract

- Name every attribute a page has to write, also `role`, `aria-label`, `tabindex` and `data-fp-*`: in `element`, in the
  part it goes on, or in `attributes`.
- A property that has a prop names it: `{ prop: "labelWidth", about: "…" }`.

## Examples

- Start with the plainest use. Show every class and every value of every attribute at least once: a test checks it.
- Add one for each way to use the component, not for each prop.
- Use the running material, so the examples read as one site: a wallpaper gallery ("Fog on the fjord"), printed parts
  ("Bag comb"), agents and their tasks, a theme editor. Real words, never lorem ipsum.
- Ids are unique within the file.
- No `style`, apart from a property of a contract in the HTML: people and agents copy what is there. Use a row, a stack or
  another component. What is only there to show the example, such as a narrow place, goes in `frame`. A test checks it.

## The guide

- No top heading. Open with what to use it for, and what to use instead for the neighbor case.
- Rules are bold, then the reason. 3 to 7 of them.
- Link to another component as `../name/`, and from `docs/` to its guide in `src/`. The build turns both into pages.
- Give the prop first, then the class or the attribute: "in `FieldActions`, or `fp-field-actions`".
- Sentence case, short sentences, no em dashes, no middle dots, digits for every number. "A few" or "many", not
  "several".

## Checking it

Run these in `packages/design`. The pictures and the tests in a browser need Chromium: `nix develop` has it, or set
`CHROMIUM` to yours. Without it those tests are skipped, and `pnpm check` still passes.

```sh
node scripts/css.ts                                              # types of the class names, after a change to a .module.css
FP_ONLY=<name> pnpm exec vitest run components astro             # the contract, and Astro against React and the HTML
node scripts/build.ts && pnpm exec vitest run scripts react      # scripts and state. They test dist/, so build first
pnpm exec tsc -p . --runExternalCode                             # that flag is for the .astro files
node scripts/shot.ts <name> --out /tmp/shots                     # pictures in both themes, wide and phone
node scripts/shot.ts <name> --out /tmp/shots --surface panels --density compact
node scripts/shot.ts <name> --check --rtl --forced-colors --contrast --zoom 200 --width 1280
node scripts/shot.ts <name> --check --compare /tmp/baseline      # compare against baseline screenshots
BROWSER=firefox node scripts/shot.ts <name> --check              # also accepts webkit
```

`shot.ts` also reports contrast and other accessibility problems, a page that scrolls sideways, and anything that moves
under the pointer. Look at the pictures: it can't tell whether something looks right.

All of this uses Chromium. After a change to layout, focus or a script, look at the page in Firefox yourself. With a script,
use puppeteer-core and the Firefox you have: Playwright works only with the build made for its own version.

After a change in how the templates look, run `pnpm build` and `pnpm --filter @fireproofed/docs shots` in the root, and
commit the pictures. The front page of the docs shows them, and no test compares them.

When you are done, run `pnpm check` and `pnpm test:consumers` in the root, as CI does. The second one installs the package
in 5 small sites, and finds what the workspace hides: a file that is not packed, a script that is lost, styles on a page
that doesn't use them.

## Releasing

1. Pack it into a site that uses it, such as CADastrophe, and compare its pages with those from before, at 1440px and
   390px. The checks here can't see what a new rule does to markup that a site wrote itself.
2. In `CHANGELOG.md`, turn "Unreleased" into the version, set the same version in `package.json`, and commit both.
3. Push a tag with that version, such as `v0.1.1`. The workflow runs the checks and publishes it. How the first version
   goes out is in `.github/workflows/publish.yml`.
