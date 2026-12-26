Use it on a site people come back to or stay in for long. "System" is chosen until they say something else, and it's
right for most. Leave the picker out of a small site: without it, the page follows the system.

## Rules

- **Put it at the end of the [footer](../footer/)**, or in the sidebar of an app. It is set once and then left alone.
- **One on a page is enough.** If there are 2, give the radios of the second another `name`. The script finds them by
  `data-fp-theme`.
- **Keep all 3 choices.** With only "Light" and "Dark", nobody can go back to following the system.
- **Look at your pictures in both themes.** A drawing with black lines disappears in the dark.

## Without a flash

The choice is kept in the browser, and the server does not know it. So one line of script has to set the theme before
the page is drawn. It's `themeInit`, and it goes in the `<head>`, above the stylesheets. In a file of its own, or
further down, the page shows in the wrong theme for a moment.

**React.** The line changes `<html>` before React sees it, so tell React to expect that:

```tsx
import { themeInit } from "@fireproofed/design/scripts";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

**Astro.** `is:inline` keeps Astro from moving it to a file. `data-astro-rerun` runs it again after `<ClientRouter />` has
changed the page, which otherwise takes the theme away:

```astro
---
import { themeInit } from "@fireproofed/design/scripts";
---

<head>
  <script is:inline data-astro-rerun set:html={themeInit} />
</head>
```

**Plain HTML.** This is the same line, written out:

```html
<script>
  try {
    var t = localStorage.getItem("fp-theme");
    if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

A site with a content security policy has to allow it, by its hash or a nonce. `themeInitHash` from
`@fireproofed/design/scripts` gives the SHA-256 hash to put in `script-src` (in single quotes).

## How it works

The shared script listens to the radios inside `[data-fp-theme]`. The components bring it, and elsewhere `auto.js` or
`start()` does. It sets `data-theme` on `<html>`, or removes it for "System", and other open tabs follow. Without script the picker can't
work, so `data-fp-script` hides it.

## For screen readers

It's a [segmented choice](../segmented/) with a name, "Theme" unless you set `aria-label`. The name doesn't show, because
the words "System", "Light" and "Dark" say enough to those who see them together.
