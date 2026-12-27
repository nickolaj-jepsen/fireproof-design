Use segmented to pick 1 of 2 to 5 short choices (1 or 2 words each). For longer choices use [radios](../radio/); for
more than 5 use [select](../select/); for on/off use [switch](../switch/).

- **One is always chosen** (add `"All"` as the first option for no filter), and keep only one segmented control per row.
  Wrapping onto 2 lines is fine on phones; if it wraps on desktop, there are too many choices.
- **Radios vs links:** use `SegmentedNav` and `SegmentedLink` (`fp-segmented-item` on `<a>` in `<nav>`) when each view
  has its own URL. Otherwise use `Segmented` with `options`:
  ```tsx
  const [view, setView] = useState<"parts" | "assembled">("parts");

  <Segmented label="Shape" name="shape" options={["16:9", "16:10", "21:9"]} />
  <Segmented aria-label="View" value={view} onValueChange={setView} options={["parts", "assembled"]} />
  ```
- **Defaults and naming:** the first option is selected unless `defaultValue` (React) or `value` (Astro) sets another.
  `name` is required unless React state controls `value`. Passing `label` renders a [field set](../field/) with `hint`
  and `error` support; `aria-label` renders a `radiogroup`.

## Switching content without script

CSS can react to radio selection with `:has()` (in Astro, use `<style is:global>` so the selector reaches `<main>` in
the layout):

```css
main:has(input[value="parts"]:checked) .assembled {
  display: none;
}
```
