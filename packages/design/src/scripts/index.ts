/**
 * The behavior HTML and CSS cannot give. Each script listens on the document, so it works for anything added
 * later and for whatever framework drew it.
 */
import { commands } from "./commands.ts";
import { contents } from "./contents.ts";
import { copy } from "./copy.ts";
import { filter } from "./filter.ts";
import { listen, say } from "./say.ts";
import { tabs } from "./tabs.ts";
import { theme, themeInit } from "./theme.ts";

let started = false;

/** Starts every script. Calling it again does nothing. */
export function start(): void {
  if (started || typeof document === "undefined") return;
  started = true;
  listen();
  commands();
  contents();
  copy();
  filter();
  tabs();
  theme();
}

export { say, themeInit };
