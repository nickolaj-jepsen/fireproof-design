import { say } from "./say.ts";

const ITEM = ".fp-gallery-item";
/** How far a finger has to go to the side, in pixels. */
const SWIPE = 40;

const radioOf = (item: Element): HTMLInputElement | null =>
  item.querySelector(".fp-gallery-thumb > input");
const linkOf = (item: Element): HTMLAnchorElement | null =>
  item.querySelector("a[data-fp-gallery-expand]");

const siblings = (item: Element): Element[] =>
  [...(item.parentElement?.children ?? [])].filter((e) => e.matches(ITEM));

/** The one on show in the set that is on show. */
function current(gallery: Element): Element | undefined {
  const items = [...gallery.querySelectorAll(ITEM)].filter((i) =>
    i.parentElement?.checkVisibility(),
  );
  return items.find((i) => radioOf(i)?.checked) ?? items[0];
}

/** Chooses the next or the previous picture of the same set. After the last comes the first. */
function step(gallery: Element, by: number): void {
  const now = current(gallery);
  const all = now ? siblings(now) : [];
  const next = now && all.at((all.indexOf(now) + by) % all.length);
  const radio = next && radioOf(next);
  if (!radio || next === now) return;
  // As a reader would, so that whatever keeps track of the choice hears of it. React listens for the click.
  radio.click();
}

/** Puts the picture on show in the large view. */
function fill(gallery: Element, view: HTMLDialogElement): void {
  const item = current(gallery);
  const link = item && linkOf(item);
  if (!item || !link) return;
  const large = view.querySelector<HTMLElement>(".fp-gallery-large");
  const picture = large?.querySelector("img");
  const small = item.querySelector<HTMLImageElement>(".fp-gallery-picture img");
  const [caption, count] = view.querySelectorAll<HTMLElement>(".fp-gallery-head > p");
  if (!large || !picture || !caption || !count) return;
  if (picture.src !== link.href) picture.src = link.href;
  picture.alt = small?.alt ?? "";
  caption.textContent = item.querySelector(".fp-gallery-caption > p")?.textContent ?? "";
  const all = siblings(item);
  const wording = count.dataset.fpGalleryCount || "{n} of {all}";
  count.textContent = wording
    .replace("{n}", String(all.indexOf(item) + 1))
    .replace("{all}", String(all.length));
  for (const button of view.querySelectorAll<HTMLElement>("[data-fp-gallery-step]"))
    button.hidden = all.length < 2;
  count.hidden = all.length < 2;
}

/** Says whether a click on the large picture would show more of it: the file is larger than its place. */
function measure(picture: HTMLImageElement): void {
  const large = picture.parentElement;
  if (!large) return;
  delete large.dataset.fpZoom;
  const { naturalWidth, naturalHeight, clientWidth, clientHeight } = picture;
  if (naturalWidth > clientWidth || naturalHeight > clientHeight) large.dataset.fpZoom = "in";
}

/** Where on the picture a click was, from 0 to 1 each way. Outside of that it was beside the picture. */
function spot(picture: HTMLImageElement, { clientX, clientY }: MouseEvent): [number, number] {
  const { left, top, width, height } = picture.getBoundingClientRect();
  const { naturalWidth, naturalHeight } = picture;
  const scale = Math.min(1, width / naturalWidth, height / naturalHeight);
  return [
    (clientX - left - width / 2) / (naturalWidth * scale) + 0.5,
    (clientY - top - height / 2) / (naturalHeight * scale) + 0.5,
  ];
}

function open(gallery: Element): void {
  const view = gallery.querySelector<HTMLDialogElement>(":scope > dialog");
  if (!view || view.open) return;
  fill(gallery, view);
  view.showModal();
  const picture = view.querySelector<HTMLImageElement>(".fp-gallery-large > img");
  if (picture?.complete) measure(picture);
}

/**
 * The large view of a `[data-fp-gallery]`, and swiping through it. Which picture is on show is up to its radios and
 * the CSS, so choosing one works without this.
 */
export function gallery(): void {
  const galleryOf = (target: EventTarget | null | undefined): Element | null | undefined =>
    target instanceof Element ? target.closest("[data-fp-gallery]") : undefined;

  document.addEventListener(
    "click",
    (event) => {
      const at = event.target as Element;
      const root = galleryOf(at);
      if (!root) return;

      const button = at.closest<HTMLElement>("[data-fp-gallery-step]");
      if (button) {
        step(root, Number(button.dataset.fpGalleryStep));
        return;
      }
      const large = at.closest<HTMLElement>(".fp-gallery-large");
      const picture = large?.querySelector("img");
      if (large && picture) {
        const zoom = large.dataset.fpZoom;
        const [x, y] = spot(picture, event);
        if (zoom === "out") large.dataset.fpZoom = "in";
        else if (Math.abs(x - 0.5) > 0.5 || Math.abs(y - 0.5) > 0.5)
          large.closest("dialog")?.close();
        else if (zoom) {
          large.dataset.fpZoom = "out";
          // What was under the pointer goes to the middle.
          large.scrollLeft = x * picture.width - large.clientWidth / 2;
          large.scrollTop = y * picture.height - large.clientHeight / 2;
        }
        return;
      }
      // With a key held down the browser opens the link somewhere else.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const item = at.closest(ITEM);
      const expand = at.closest("[data-fp-gallery-expand]");
      const stage = at.closest(".fp-gallery-picture") && at instanceof HTMLImageElement;
      if (!item || !linkOf(item) || !(expand || stage)) return;
      event.preventDefault();
      open(root);
    },
    true,
  );

  document.addEventListener(
    "change",
    (event) => {
      const root = galleryOf(event.target);
      const view = root?.querySelector<HTMLDialogElement>(":scope > dialog[open]");
      if (!root || !view) return;
      fill(root, view);
      const said = [...view.querySelectorAll<HTMLElement>(".fp-gallery-head > p")];
      say(said.map((p) => p.textContent).join(", "));
    },
    true,
  );

  // It doesn't bubble.
  document.addEventListener(
    "load",
    ({ target }) => {
      if (target instanceof HTMLImageElement && target.matches(".fp-gallery-large > img"))
        measure(target);
    },
    { capture: true },
  );

  document.addEventListener("keydown", (event) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    const view = (event.target as Element).closest<HTMLElement>("[data-fp-gallery] > dialog[open]");
    const root = galleryOf(view);
    if (!by || !view || !root || event.ctrlKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    step(root, view.matches(":dir(rtl)") ? -by : by);
  });

  // The focus goes back to the picture that was last on show, and not to the one it was opened from.
  document.addEventListener(
    "close",
    ({ target }) => {
      const root = (target as Element).matches("[data-fp-gallery] > dialog") && galleryOf(target);
      const item = root && current(root);
      if (item) linkOf(item)?.focus({ preventScroll: true });
    },
    { capture: true },
  );

  // All of them are likely to be looked at now, and the next one should not have to load first.
  document.addEventListener(
    "pointerover",
    ({ target }) => {
      const root = galleryOf(target);
      for (const img of root?.querySelectorAll<HTMLImageElement>("img[loading=lazy]") ?? [])
        img.loading = "eager";
    },
    { passive: true },
  );

  let start: Touch | undefined;
  document.addEventListener(
    "touchstart",
    ({ touches, target }) => {
      const at = (target as Element).closest(
        ".fp-gallery-picture, .fp-gallery-large:not([data-fp-zoom=out])",
      );
      start = at && touches.length === 1 ? touches[0] : undefined;
    },
    { passive: true },
  );
  document.addEventListener(
    "touchend",
    ({ changedTouches: [end], target }) => {
      if (!start || !end) return;
      const x = end.clientX - start.clientX;
      const y = end.clientY - start.clientY;
      start = undefined;
      const root = galleryOf(target);
      if (!root || Math.abs(x) < SWIPE || Math.abs(x) < 2 * Math.abs(y)) return;
      step(root, x < 0 === !root.matches(":dir(rtl)") ? 1 : -1);
    },
    { passive: true },
  );
}
