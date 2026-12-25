import { say } from "./say.ts";

const DONE_MS = 2000;

/**
 * A click on `[data-fp-copy]` copies its value. When the value is empty it copies the text of the
 * `[data-fp-copy-source]` in the same component. `data-fp-copied` is on the button while it says so.
 */
export function copy(): void {
  document.addEventListener("click", async (event) => {
    const button = (event.target as Element).closest<HTMLElement>("[data-fp-copy]");
    if (!button) return;
    const source = button
      .closest(":has([data-fp-copy-source])")
      ?.querySelector("[data-fp-copy-source]");
    const text = button.dataset.fpCopy || source?.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      say("Could not copy. Select the text and copy it by hand.");
      return;
    }
    button.dataset.fpCopied = "";
    say("Copied");
    setTimeout(() => delete button.dataset.fpCopied, DONE_MS);
  });
}
