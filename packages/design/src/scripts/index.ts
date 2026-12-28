/**
 * The behavior HTML and CSS cannot give. Each script listens on the document, so it works for anything added
 * later and for whatever framework drew it.
 */
import { color } from "./color.ts";
import { commands } from "./commands.ts";
import { contents } from "./contents.ts";
import { copy } from "./copy.ts";
import { filter } from "./filter.ts";
import { gallery } from "./gallery.ts";
import { marks } from "./marks.ts";
import { run } from "./run.ts";
import { listen, say } from "./say.ts";
import { slider } from "./slider.ts";
import { tabs } from "./tabs.ts";
import { theme, themeInit, themeInitHash } from "./theme.ts";

/** Starts every script. Calling it again does nothing. */
export function start(): void {
  run({ listen, color, commands, contents, copy, filter, gallery, marks, slider, tabs, theme });
}

export { say, themeInit, themeInitHash };
