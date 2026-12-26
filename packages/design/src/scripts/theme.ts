import { observe, touches } from "./observe.ts";

const KEY = "fp-theme";
type Choice = "system" | "light" | "dark";

/**
 * Puts a stored theme back before the page is drawn. Run it as an inline script in `<head>`, above the
 * stylesheets: later, and the page flashes in the other theme.
 */
export const themeInit = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
/** Content Security Policy hash for `themeInit`, to use in `script-src` as `'sha256-...'`. */
export const themeInitHash = "sha256-PBEw8lFDYM3rfbWo5JjC8UUwQTrEqax4Y3N5JdPdAVE=";

function stored(): Choice {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

let choice: Choice = "system";

function set(): void {
  if (choice === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = choice;
}

/** Checks the right radios. Without a picker the theme is the site's own, and nothing here may touch it. */
function mark(): void {
  const radios = document.querySelectorAll<HTMLInputElement>("[data-fp-theme] input[type=radio]");
  for (const radio of radios) radio.checked = radio.value === choice;
  // A router can put a new <html> in place of the one with the choice on it.
  if (radios.length && choice !== "system" && document.documentElement.dataset.theme !== choice)
    set();
}

/** Radios inside `[data-fp-theme]`, valued system, light and dark, set the theme of the page and store it. */
export function theme(): void {
  choice = stored();
  mark();
  document.addEventListener("change", (event) => {
    const radio = event.target as HTMLInputElement;
    if (!radio.closest("[data-fp-theme]")) return;
    choice = radio.value as Choice;
    try {
      if (choice === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch {
      // Storage is blocked: the choice still holds for this page.
    }
    set();
    mark();
  });
  // For a picker that is drawn later.
  observe((records) => {
    if (records.some((r) => r.type === "childList") && touches(records, "[data-fp-theme]")) mark();
  });
  // Another tab changed it.
  addEventListener("storage", (event) => {
    if (event.key !== KEY && event.key !== null) return;
    if (!document.querySelector("[data-fp-theme]")) return;
    choice = stored();
    set();
    mark();
  });
}
