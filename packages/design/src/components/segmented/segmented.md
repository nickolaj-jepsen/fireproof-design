Use it to pick one of 2 to 5 when each is 1 or 2 words: a shape, a view, which state to show. When the choices need
explaining, use [radios](../radio/). When there are more, use a [select](../select/). To turn a thing on or off, use a
[switch](../switch/).

## Rules

- **Keep each choice to 1 or 2 words.** All of them have to be read at a glance.
- **The same kind of words:** "Draft, Normal, Fine". Not a noun, a verb and a number.
- **One is always chosen.** For "no filter", make the first one "All".
- **Put it right above what it changes**, and keep it there. It looks the same whatever is chosen, so nothing moves.
- **On 2 lines is fine on a phone.** On 2 lines on a wide screen, there are too many.
- **One in a row.** Next to another, it looks like one with 2 chosen.

## Frame or underline

Use the frame among buttons and inputs. Use `underline` in a bar that has a line of its own, such as the
[masthead](../masthead/), and on reading pages with few controls.

## Radios or links

If the reader would share the view or go back to it, give it an address and use links: `SegmentedLink` in a
`SegmentedNav`, or `fp-segmented-item` on an `<a>` in a `<nav>`. Mark the one they are on with `current`, or
`aria-current="page"`. In React, `link` draws it with the link of your router.

Otherwise use radios: a `Segmented` with `options`, or `fp-segmented-item` on a `<label>`.

```tsx
const [view, setView] = useState<"parts" | "assembled">("parts");

<Segmented label="Shape" name="shape" options={["16:9", "16:10", "21:9"]} />
<Segmented aria-label="View" value={view} onValueChange={setView} options={["parts", "assembled"]} />
```

The first one is chosen unless `defaultValue`, or `value` in Astro, says another. `name` can only be left out in React, when
your state holds the value.

CSS can follow the choice without script:

```css
main:has(input[value="parts"]:checked) .assembled {
  display: none;
}
```

In Astro, put it in a `<style is:global>`. A plain `<style>` doesn't reach a `<main>` in your layout.

The line moves to the new choice when the shared script `marks` is on the page, and the components bring that. Without
script it is there at once.

## For the keyboard and screen readers

Radios are 1 stop: Tab goes to the chosen one, and the arrow keys choose. Links are a stop each.

A name says what is being chosen. `aria-label` is for one above a list, where everyone else can see it. It has
`role="radiogroup"` then. With `label` the words show, and it becomes a [field set](../field/) with room for a `hint` and
an `error`.
