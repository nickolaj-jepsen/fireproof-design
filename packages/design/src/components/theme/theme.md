Use the theme picker on sites people return to or stay in for long (omit on small sites, which follow the system
automatically).

- **Placement:** end of the [footer](../footer/) or in an app sidebar. Keep all 3 options ("System", "Light", "Dark") so
  readers can return to system preference.
- **Multiple pickers:** if a page has more than one, give the second picker's radios a different `name`.

## Preventing theme flash

Because the server does not know the stored preference, run `themeInit` inline in `<head>` before any stylesheet
(otherwise the page flashes the wrong theme).

**React** (`suppressHydrationWarning` prevents hydration mismatches on `<html>`):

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

**Astro** (`is:inline` keeps it inline; `data-astro-rerun` preserves the theme across `<ClientRouter />` navigations):

```astro
---
import { themeInit } from "@fireproofed/design/scripts";
---

<head>
  <script is:inline data-astro-rerun set:html={themeInit} />
</head>
```

**Plain HTML:**

```html
<script>
  try {
    var t = localStorage.getItem("fp-theme");
    if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  } catch (e) {}
</script>
```

With a Content Security Policy, allow the inline script via nonce or `themeInitHash` from `@fireproofed/design/scripts`
(put in `script-src` in single quotes). The `theme` script syncs `data-theme` on `<html>` across open tabs.
