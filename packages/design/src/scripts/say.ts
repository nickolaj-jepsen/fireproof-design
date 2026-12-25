let region: HTMLElement | undefined;

/** Puts an empty live region on the page. A screen reader only hears one that was there before its text. */
export function listen(): void {
  region = document.querySelector<HTMLElement>("[data-fp-say]") ?? document.createElement("div");
  region.className = "fp-visually-hidden";
  region.setAttribute("role", "status");
  region.dataset.fpSay = "";
  document.body.append(region);
}

/** Says something to a screen reader that others can see. */
export function say(text: string): void {
  if (!region) listen();
  if (!region) return;
  region.textContent = "";
  // Everything outside an open dialog is silent, so the region goes where the reader is.
  const place = [...document.querySelectorAll("dialog:modal")].at(-1) ?? document.body;
  if (region.parentElement !== place) place.append(region);
  // The same words twice in a row are only read twice when the region was empty in between.
  requestAnimationFrame(() => {
    if (region) region.textContent = text;
  });
}
