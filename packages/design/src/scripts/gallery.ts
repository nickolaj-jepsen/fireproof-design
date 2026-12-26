import { listen, say } from "./say.ts";

const ITEM = ".fp-gallery-item";
/** How far a finger has to go to the side, in pixels. */
const SWIPE = 40;
/** How far an arrow key scrolls a picture in full size, in pixels. */
const SCROLL = 80;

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
  // A video has no large view, so the open one goes past it.
  const large = gallery.querySelector(":scope > dialog[open]");
  const all = now ? siblings(now).filter((item) => !large || item === now || linkOf(item)) : [];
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

/** `in` when a click would show more of the picture, and `out` when it is in full size already. */
function setZoom(large: HTMLElement, zoom: "in" | "out" | undefined): void {
  if (zoom) large.dataset.fpZoom = zoom;
  else delete large.dataset.fpZoom;
  const button = large.closest("dialog")?.querySelector("[data-fp-gallery-zoom]");
  if (!button) return;
  button.ariaPressed = String(zoom === "out");
  // The button is out of sight now, and the keys stop working without a focus in the view.
  if (!zoom && button === document.activeElement) focusStep(large, 1);
}

function focusStep(within: Element, by: number): void {
  const view = within.closest("dialog");
  view?.querySelector<HTMLElement>(`[data-fp-gallery-step="${by}"]:not([hidden])`)?.focus();
}

/** Shows the picture in full size, with this place on it in the middle, or all of it again. */
function zoom(large: HTMLElement, picture: HTMLImageElement, x = 0.5, y = 0.5): void {
  if (large.dataset.fpZoom === "out") {
    setZoom(large, "in");
    return;
  }
  setZoom(large, "out");
  const at = picture.getBoundingClientRect();
  const place = large.getBoundingClientRect();
  large.scrollBy(
    at.left + x * at.width - place.left - place.width / 2,
    at.top + y * at.height - place.top - place.height / 2,
  );
}

/** Says whether a click on the large picture would show more of it: the file is larger than its place. */
function measure(picture: HTMLImageElement): void {
  const large = picture.parentElement;
  if (!large) return;
  // In full size it is never larger than its place.
  delete large.dataset.fpZoom;
  const { naturalWidth, naturalHeight, clientWidth, clientHeight } = picture;
  const more = naturalWidth > clientWidth || naturalHeight > clientHeight;
  setZoom(large, more ? "in" : undefined);
}

/** Where on the picture a click was, from 0 to 1 each way. Outside of that it was beside the picture. */
function spot(picture: HTMLImageElement, { clientX, clientY }: MouseEvent): [number, number] {
  const { left, top, width, height } = picture.getBoundingClientRect();
  const { naturalWidth, naturalHeight } = picture;
  // A drawing fills its place, whatever size it has.
  const most = /^data:image\/svg|\.svg($|[?#])/.test(picture.src) ? Infinity : 1;
  const scale = Math.min(most, width / naturalWidth, height / naturalHeight);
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
  focusStep(view, 1);
  const picture = view.querySelector<HTMLImageElement>(".fp-gallery-large > img");
  if (picture?.complete) measure(picture);
}

/**
 * The large view of a `[data-fp-gallery]`, and swiping through it. Which picture is on show is up to its radios and
 * the CSS, so choosing one works without this.
 */
export function gallery(): void {
  listen();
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
      const view = at.closest("dialog");
      const large = view?.querySelector<HTMLElement>(".fp-gallery-large");
      const picture = large?.querySelector("img");
      if (large && picture && at.closest("[data-fp-gallery-zoom]")) {
        zoom(large, picture);
        return;
      }
      if (large?.contains(at) && picture) {
        const [x, y] = spot(picture, event);
        const beside = Math.abs(x - 0.5) > 0.5 || Math.abs(y - 0.5) > 0.5;
        if (large.dataset.fpZoom !== "out" && beside) view?.close();
        else if (large.dataset.fpZoom) zoom(large, picture, x, y);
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
      // One without sound can be a drawing that moves, and would stand still when the reader comes back.
      for (const video of root?.querySelectorAll("video") ?? [])
        if (!video.muted && !video.checkVisibility()) video.pause();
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
    const down = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    const view = (event.target as Element).closest<HTMLElement>("[data-fp-gallery] > dialog[open]");
    const root = galleryOf(view);
    if (!(by || down) || !view || !root || event.ctrlKey || event.metaKey || event.altKey) return;
    const full = view.querySelector('.fp-gallery-large[data-fp-zoom="out"]');
    if (!by && !full) return;
    event.preventDefault();
    if (full) {
      full.scrollBy((by ?? 0) * SCROLL, (down ?? 0) * SCROLL);
      return;
    }
    if (!by) return;
    const go = view.matches(":dir(rtl)") ? -by : by;
    // The ring that a key brings up is then around the button that does the same.
    if (document.activeElement?.matches("[data-fp-gallery-step]")) focusStep(view, go);
    step(root, go);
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
