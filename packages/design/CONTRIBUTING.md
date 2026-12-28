# Adding a component

A component is one folder in `src/components/`. Read `button`, `list`, `notice` and `field` first: they are the
reference for everything below.

| File                    | What it holds                                                                  |
| ----------------------- | ------------------------------------------------------------------------------ |
| `<name>.module.css`     | Styles. `.root` is published as `fp-<name>` and `.part` as `fp-<name>-<part>`. |
| `<name>.contract.ts`    | Public API: class names, attributes, custom properties, scripts.               |
| `<name>.tsx`            | React components.                                                              |
| `<Name>.astro`          | Same components for Astro, one file each.                                      |
| `<name>.examples.tsx`   | Each example in React and HTML. A test holds both to the same markup.          |
| `<name>.examples.astro` | Same examples in Astro, by the same names. A test holds them to that HTML too. |
| `<name>.md`             | Component guide: neighbor choice, Fireproof-specific constraints, traps.       |

## Styles

- Take every color, size, space and line height from a token (`dist/css/tokens.css`). Write plain nested CSS; the build
  puts it in `@layer fp.components`.
- Keep the rhythm: lines, rows and controls are multiples of 8px (4px in compact). Subtract `var(--fp-hair)` from the
  padding on the side of a border.
- Hover and focus change only color, background or underline. What reaches past the words (a fill, ring or mark) goes
  `var(--fp-reach)` past them.
- Space arbitrary child blocks with `:where(.part > * + *)` at top level so components with their own margin keep it.
- `base.css` underlines every bare `<a>`. A component with plain links in a list, bar or heading clears it with
  `text-decoration-line: none`.
- Use `--fp-radius-control` or `--fp-radius-panel`, logical properties, and container queries (`34rem` for components,
  `40rem` for page).
- Variations use `data-variant`, meanings use their own attribute (`data-state`, `data-tone`), and platform state stays
  native (`aria-current`, `:checked`, `[open]`, `:disabled`). Private properties start with `--_`.
- Set `font-variant-ligatures: none` on mono, and align mixed serif/mono rows on the baseline.
- `icon("name")` in a mask pulls from `src/icons.ts`. Add a drawing there when many places need it.
- Forced colors drop backgrounds: add a border or outline when a background carries meaning.

## React

- Must work in a server component and in an `.astro` file: no hook except `useId`, no context, no `cloneElement`. Attach
  a `ref` or handler only when the page passes state or a handler. Exception: `gallery-choice.tsx` is a client context
  and throws in `.astro`.
- Interactive components use a shared script from `src/scripts/` via `data-fp-*` and render `<Scripts />`. When page
  state holds the value, React handles it and leaves the attribute out. Never both.
- Put `suppressHydrationWarning` on anything a script mutates before hydration.
- Use `value` with `onValueChange(value)` when the DOM event cannot give the right type; otherwise use React's event.
- Prefix `useId()` with `name` or label (a server can produce colliding counters).
- Accept the element's props, spread `{...rest}` first, and merge `className` with `cx`. Put `className` and `style` on
  the outermost element and the rest on the interactive element (or `<li>` in a row, item or tile).
- Leave the default variant attribute out: `data-variant={unless("frame", variant)}`.
- Name props after what is shown (`label`, `hint`, `actions`; `title`, `meta`, `end`). `label` is always visible;
  screen-reader-only names use `aria-label` (or `<part>Label`, e.g. `closeLabel`).
- Every component that draws a link takes `link?: LinkElement` as its last prop (`link: A = "a"`). Every component that
  can be current takes `current?: Current` via `currentAs` (`"page"` for pages, `"true"` for items).
- Default English strings ("Close", etc.) are props so pages can translate them. Frequently set custom properties get a
  prop (`labelWidth` for `--fp-field-label`).
- Require accessible names in the types (`test/types.tsx` tests the rejections). React passes `commandfor`, `command`
  and `popoverTarget` through to the DOM.

## Astro

Written by hand for speed and tree-shaking. Read `item`, `button`, `copy` and `src/astro.ts`.

- Branch `<a>` and `<span>` directly; dynamic `<Tag>` takes a slow path (worth it only for variable heading levels).
- No `await` in frontmatter: it blocks streaming of everything after the component.
- Use `fill()` for slot-or-prop text, `part()` when the wrapper omits itself when empty, and `need()`/`needSlot()` for
  required input. A `<slot>` fallback shows nothing when a passed slot renders empty.
- Controls read `label`/`hint`/`error` with `read()`. Components without a bare `<slot />` type `children` as
  `OnlySlots`; use `never` to forbid 2 slots at once.
- When `class` lands on a different element than `{...rest}`, spread `{...scope(rest, more)}` there so page-scoped
  `<style>` reaches it.
- Write full class names (`class="fp-item-name"`) and import CSS only for side effects. Never import unused components
  (each import adds CSS).
- Put `{...rest}` first: of 2 identical attributes the first wins, so overridable defaults (`type = "button"`) live in
  frontmatter.
- A `<script>` calls `run()` with only what the component needs. Place it inside the outer element where no selector
  counts children, and never put markup holding a `<script>` in a variable or list (the compiler drops it silently).
- Props match React; HTML attributes keep HTML names. Examples show their full source, so keep only imports between
  `---`.

## Contract, examples and guide

- **Contract:** list every required attribute (`role`, `aria-label`, `tabindex`, `data-fp-*`) in `element`, `parts`, or
  `attributes`. Link each custom property that has a prop (`{ prop: "labelWidth", about: "…" }`).
- **Examples:** start plainest; add one per use case, not per prop. Use the running material ("Fog on the fjord",
  "Bag comb", agents/tasks, theme editor) and unique ids per file.
- **Guide (`<name>.md`):** no top `# ` heading. Open with what to use it for and what to use instead for the neighbor
  case. Document only Fireproof-specific constraints and traps not already in `.contract.ts`, examples, `docs/voice.md`,
  or `docs/frameworks.md`. Link sibling components as `../name/` and `docs/` as `../../../docs/name.md`. Follow
  [voice](docs/voice.md).

## Checking it

Run these in `packages/design`. Browser tests and screenshots need Chromium (`nix develop` provides it, or set
`CHROMIUM`); without it those tests skip and `pnpm check` still passes.

```sh
node scripts/css.ts                                              # regenerate CSS class types after editing .module.css
FP_ONLY=<name> pnpm exec vitest run components astro             # contract, plus Astro vs React vs HTML
node scripts/build.ts && pnpm exec vitest run scripts react      # scripts and state (tests dist/, and stops if it is old)
pnpm exec vitest run gallery layout motion                       # the same for galleries, layout, and what moves
pnpm exec tsc -p . --runExternalCode                             # flag checks .astro files
node scripts/shot.ts <name> --out /tmp/shots                     # screenshots in both themes, wide and phone
node scripts/shot.ts <name> --out /tmp/shots --surface panels --density compact
node scripts/shot.ts <name> --check --rtl --forced-colors --contrast --zoom 200 --width 1280
node scripts/shot.ts <name> --check --compare /tmp/baseline      # compare against baseline
BROWSER=firefox node scripts/shot.ts <name> --check              # also accepts webkit
```

`shot.ts` checks contrast, axe, horizontal overflow, and hover movement, but inspect the screenshots yourself. After
layout, focus, or script changes, check Firefox directly (for scripting Firefox, use `puppeteer-core` with the system
binary; Playwright requires its own build).

After changing how templates look, run `pnpm build` and `pnpm --filter @fireproofed/docs shots` in the root and commit
the updated pictures (no test compares them).

Before finishing, run `pnpm check` and `pnpm test:consumers` in the root. The second packs the tarball and builds 5
small sites to catch missing packed files, lost scripts, leaked styles, or examples that do not compile when copied.

## Releasing

1. Pack into a real consumer site (such as CADastrophe) and compare pages at 1440px and 390px against before.
2. In `CHANGELOG.md`, turn "Unreleased" into the version and the date, as in `## 0.0.1, 2026-12-27`. Set the same version
   in `package.json`, and commit both. `publish.yml` stops when either is missing.
3. Push tag `v<version>`. `.github/workflows/publish.yml` waits for CI to pass on that commit in `main`, runs checks and
   publishes.
