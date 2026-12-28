Use swatches to show the 2 to 5 colors that a theme or a filament is made of. To say how something is going use a
[state](../state/), because a color alone never says it. For a picture of the thing itself use a [plate](../plate/), and
to let people set a color use a [color input](../color/).

- **Words come first:** put the name beside the colors. Where there is no room for it, set `aria-label` to what they show.
- **A button with only swatches in it** needs the name of the theme in its own `aria-label` and `title`. The swatches stay
  without one.
- **Same order everywhere:** background, text, accent. People compare 2 themes square by square.
- **Colors that change while the page is open:** pass custom properties, such as `var(--seed-bg)`, and set those on
  `:root` or anything else around the swatches. Nothing has to be drawn again.
