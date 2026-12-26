let region: HTMLElement | undefined;

/** Puts an empty live region on the page. A screen reader only hears one that was there before its text. */
export function listen(): void {
  if (region) return;
  region = document.querySelector<HTMLElement>("[data-fp-say]") ?? document.createElement("div");
  region.className = "fp-visually-hidden";
  region.setAttribute("role", "status");
  region.dataset.fpSay = "";
  document.body.append(region);
}

function back(this: Element): void {
  // Something may have been said outside of it since.
  if (!region || !this.contains(region)) return;
  region.textContent = "";
  document.body.append(region);
}

/** Says something to a screen reader that others can see. */
export function say(text: string): void {
  listen();
  if (!region) return;
  region.textContent = "";
  // Everything outside an open dialog is silent, so the region goes where the reader is.
  const place = [...document.querySelectorAll("dialog:modal")].at(-1) ?? document.body;
  if (region.parentElement !== place) {
    place.append(region);
    // In a closed dialog it would not be there for the next one.
    if (place !== document.body) place.addEventListener("close", back, { once: true });
  }
  // The same words twice in a row are only read twice when the region was empty in between.
  requestAnimationFrame(() => {
    if (region) region.textContent = text;
  });
}
