Use it for a color that people bring as a hex code or pick by eye. When there are only a few to choose from, use
[radios](../radio/) or a [select](../select/) with their names.

- **Listen to the text input only.** Picking a color writes the code there and sends `input` events while the picker
  moves, and `change` when it is done. The swatch has no name, so a form sends one value.
- **Check the code on the server too.** The field takes 3 or 6 digits in any case, with or without the `#`, and writes
  `#RRGGBB` when you leave it. Without script it sends what was typed.
- **Say what is wrong in `error`**, such as a text color too close to its background. The browser says no more than that
  the format is wrong.
- **Programmatic updates:** if your own script changes `.value`, dispatch an input event so the swatch follows:
  `input.dispatchEvent(new Event("input", { bubbles: true }))`.

## In React

`onValueChange` gets the code as it is typed, so it can be half a color. Go on with the last one that was whole:

```tsx
const [accent, setAccent] = useState("#CF6A4C");
const [code, setCode] = useState(accent);

<ColorInput
  label="Accent"
  value={code}
  onValueChange={(typed) => {
    setCode(typed);
    if (/^#[\dA-F]{6}$/i.test(typed)) setAccent(typed);
  }}
/>;
```
