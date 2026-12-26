The aim is WCAG 2.2 AA. Most of it comes with the components. This page says what they do, and what is left to you.

## What you get

- Text and controls have enough contrast in both themes, checked in every build.
- Everything works with the keyboard, and the focus is always visible: a ring of 2px, black or white. A field you type in
  has a caret already, so there only its frame turns black or white.
- Buttons, fields, choices and rows are at least 24px tall, and 40px on a touch screen. What stands in a text, such as a
  link or a footnote, is as tall as its line, and so is a link in a table or in facts.
- States are said in words, and drawn with a mark as well as a color.
- Pages work at 320px wide and with text at 200%.
- With forced colors, a Windows setting, frames and marks remain. With increased contrast (`prefers-contrast: more`), softer
  text and hairlines step up in contrast.
- With reduced motion (`prefers-reduced-motion: reduce`), transitions and progress movement stop.
- Without script, everything can be read. What cannot work is hidden.

## What is left to you

- **One `<h1>`, and headings in order.** Many people move through a page by its headings.
- **Text for each picture that says something.** `alt=""` for one that only decorates.
- **A label for each control**, in `label`, or in HTML in a [field](../src/components/field/field.md).
- **`lang` on `<html>`**, or the screen reader reads it in the wrong language.
- **Hide what only a script of yours can work**, with `data-fp-script` on it. Without script it is then not on the page.
- **Say what changed.** When something appears far from where the reader is, announce it with `role="status"`, or with
  `say()` from the scripts.
- **Move focus only when the reader asked for it**, such as by opening a dialog.

## The accent focus ring

`data-focus="accent"` on `<html>` or a section makes the ring accent-colored. It has 3:1 against the page and
the panels, but it looks like "chosen", so the default is black or white.

## Not tested

The components are tested in Chromium and Firefox, with axe, and with the keyboard. They have not been tested with a
screen reader, or in Safari.
