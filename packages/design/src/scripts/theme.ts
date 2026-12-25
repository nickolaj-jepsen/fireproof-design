const KEY = "fp-theme";
type Choice = "system" | "light" | "dark";

/**
 * Puts a stored theme back before the page is drawn. Run it as an inline script in `<head>`, above the
 * stylesheets: later, and the page flashes in the other theme.
 */
export const themeInit = `try{var t=localStorage.getItem("${KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

function stored(): Choice {
  try {
    const value = localStorage.getItem(KEY);
    return value === "light" || value === "dark" ? value : "system";
  } catch {
    return "system";
  }
}

function show(choice: Choice): void {
  if (choice === "system") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = choice;
  for (const radio of document.querySelectorAll<HTMLInputElement>(
    "[data-fp-theme] input[type=radio]",
  )) {
    radio.checked = radio.value === choice;
  }
}

/** Radios inside `[data-fp-theme]`, valued system, light and dark, set the theme of the page and store it. */
export function theme(): void {
  show(stored());
  document.addEventListener("change", (event) => {
    const radio = event.target as HTMLInputElement;
    if (!radio.closest("[data-fp-theme]")) return;
    const choice = radio.value as Choice;
    try {
      if (choice === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, choice);
    } catch {
      // Storage is blocked: the choice still holds for this page.
    }
    show(choice);
  });
  // Another tab changed it.
  addEventListener("storage", (event) => {
    if (event.key === KEY || event.key === null) show(stored());
  });
}
