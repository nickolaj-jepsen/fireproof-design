import { listen, say } from "./say.ts";

const DONE_MS = 2000;

/** The text of a listing as it should be pasted: without the lines that a diff takes out. */
function textOf(source: Element): string {
  const copied = source.cloneNode(true) as Element;
  for (const line of copied.querySelectorAll('[data-mark="removed"]')) {
    const next = line.nextSibling;
    if (next instanceof Text) next.data = next.data.replace(/^\r?\n/, "");
    line.remove();
  }
  return copied.textContent ?? "";
}

async function write(text: string, button: HTMLElement): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Not there on a page without https, such as a dev server opened on a phone.
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.readOnly = true;
  area.className = "fp-visually-hidden";
  // Beside the button: while a dialog is open, nothing outside it can be selected.
  button.after(area);
  area.select();
  const done = document.execCommand("copy");
  area.remove();
  button.focus({ preventScroll: true });
  return done;
}

/**
 * A click on `[data-fp-copy]` copies its value. When the value is empty it copies the text of the
 * `[data-fp-copy-source]` in the same component. `data-fp-copied` is on the button while it says so.
 */
export function copy(): void {
  listen();
  const timers = new WeakMap<HTMLElement, ReturnType<typeof setTimeout>>();
  document.addEventListener(
    "click",
    async (event) => {
      const button = (event.target as Element).closest<HTMLElement>("[data-fp-copy]");
      if (!button) return;
      const area = button.closest(":has([data-fp-copy-source])");
      const sources = area?.querySelectorAll("[data-fp-copy-source]");
      // With more than one, or in another part of the page, it is not beside the button.
      const part = button.closest("section, article, li, dialog, main") ?? document.body;
      const source = sources?.length === 1 && part.contains(area) ? sources[0] : undefined;
      const text = button.dataset.fpCopy || (source ? textOf(source) : "");
      if (!text || !(await write(text, button))) {
        if (source) getSelection()?.selectAllChildren(source);
        say(button.dataset.fpCopyFailed || "Could not copy. Select the text and copy it by hand.");
        return;
      }
      button.dataset.fpCopied = "";
      say(button.querySelector(".fp-copy-done")?.textContent?.trim() || "Copied");
      // A second click starts the 2 seconds again.
      clearTimeout(timers.get(button));
      timers.set(
        button,
        setTimeout(() => delete button.dataset.fpCopied, DONE_MS),
      );
    },
    true,
  );
}
