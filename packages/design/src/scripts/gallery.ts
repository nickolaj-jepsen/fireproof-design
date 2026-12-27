import { listen, say } from "./say.ts";
import { MOVE, time } from "./time.ts";

const ITEM = ".fp-gallery-item";
/** What the picture is called while it goes to the large view. The stylesheet has the name too. */
const PICTURE = "fp-gallery-picture";
/** How far a finger has to go to the side, in pixels. */
const SWIPE = 40;
/** How far an arrow key scrolls a picture in full size, in pixels. */
const SCROLL = 80;

interface Words {
  previous: string;
  next: string;
  zoom: string;
  close: string;
  count: string;
}
const WORDS: Words = {
  previous: "Previous picture",
  next: "Next picture",
  zoom: "Full size",
  close: "Close",
  count: "{n} of {all}",
};
const wordsOf = (gallery: Element): Words => ({
  ...WORDS,
  ...(JSON.parse(gallery.getAttribute("data-fp-gallery-words") ?? "{}") as Partial<Words>),
});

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

/** The large view, while it is on the page. */
let shown: { gallery: Element; view: HTMLDialogElement; look: MutationObserver } | undefined;
const viewOf = (gallery: Element): HTMLDialogElement | undefined =>
  shown?.gallery === gallery && shown.view.isConnected ? shown.view : undefined;

/** Chooses the next or the previous picture of the same set. After the last comes the first. */
function step(gallery: Element, by: number): void {
  const now = current(gallery);
  // A video has no large view, so the open one goes past it.
  const all = now ? siblings(now).filter((item) => !viewOf(gallery) || linkOf(item)) : [];
  const next = now && all.at((all.indexOf(now) + by) % all.length);
  const radio = next && radioOf(next);
  if (!radio || next === now) return;
  // As a reader would, so that whatever keeps track of the choice hears of it. React listens for the click.
  radio.click();
}

/** Slides the next picture in and the last one out, as the stylesheet does on the page. */
function slide(picture: HTMLImageElement, last: HTMLImageElement, from: number): void {
  const timing = { duration: 1.5 * time(picture), easing: MOVE };
  if (!timing.duration) return;
  // One that is still on its way out.
  picture.nextElementSibling?.remove();
  picture.after(last);
  picture.animate({ translate: [`${100 * from}%`, "0%"] }, timing);
  const out = last.animate({ translate: ["0%", `${-100 * from}%`] }, timing);
  out.finished.then(
    () => last.remove(),
    () => {},
  );
}

/** Which one the large view shows. */
const inView = new WeakMap<HTMLDialogElement, Element>();

/** Puts the picture on show in the large view. */
function fill(gallery: Element, view: HTMLDialogElement): void {
  const item = current(gallery);
  const link = item && linkOf(item);
  if (!item || !link) return;
  const large = view.querySelector<HTMLElement>("[data-fp-gallery-large]");
  const picture = large?.querySelector("img");
  const small = item.querySelector<HTMLImageElement>(".fp-gallery-picture img");
  const [caption, count] = view.querySelectorAll<HTMLElement>("[data-fp-gallery-head] > p");
  if (!large || !picture || !caption || !count) return;
  const before = inView.get(view);
  inView.set(view, item);
  if (picture.src !== link.href) {
    const last = picture.cloneNode() as HTMLImageElement;
    last.alt = "";
    picture.src = link.href;
    if (before && large.dataset.fpZoom !== "out") {
      const after = before.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_FOLLOWING;
      const from = !after === view.matches(":dir(rtl)") ? 1 : -1;
      // Until the file is there, the last one stays.
      if (picture.complete) slide(picture, last, from);
      else {
        const ready = (): void => {
          if (picture.src === link.href) slide(picture, last, from);
        };
        picture.addEventListener("load", ready, { once: true });
      }
    }
  }
  picture.alt = small?.alt ?? "";
  caption.textContent = item.querySelector(".fp-gallery-caption > p")?.textContent ?? "";
  const all = siblings(item).filter(linkOf);
  count.textContent = wordsOf(gallery)
    .count.replace("{n}", String(all.indexOf(item) + 1))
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

const element = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attributes: Record<string, string>,
  ...inside: (Node | string)[]
): HTMLElementTagNameMap[K] => {
  const made = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) made.setAttribute(name, value);
  made.append(...inside);
  return made;
};
const iconButton = (icon: string, label: string, attributes: Record<string, string>) =>
  element(
    "button",
    {
      type: "button",
      class: "fp-button",
      "data-variant": "icon",
      title: label,
      ...attributes,
    },
    element("span", { class: "fp-icon", "data-icon": icon }),
    element("span", { class: "fp-visually-hidden" }, label),
  );

/** What a part of the page can have of its own, and the large view of a gallery in it as well. */
const INHERITED = ["lang", "dir", "data-theme", "data-density", "data-focus", "data-surface"];

/**
 * The large view. It is only on the page while it is open, and outside of the gallery: React throws away what it finds in a
 * part that it takes over from the server.
 */
function draw(gallery: Element): HTMLDialogElement {
  const words = wordsOf(gallery);
  const view = element(
    "dialog",
    { "data-fp-gallery-view": "", "aria-label": gallery.getAttribute("aria-label") ?? "" },
    element(
      "div",
      { "data-fp-gallery-head": "" },
      element("p", {}),
      element("p", { "data-fp-gallery-count": "" }),
      iconButton("zoom", words.zoom, { "aria-pressed": "false", "data-fp-gallery-zoom": "" }),
      iconButton("arrow-left", words.previous, { "data-fp-gallery-step": "-1" }),
      iconButton("arrow-right", words.next, { "data-fp-gallery-step": "1" }),
      element("form", { method: "dialog" }, iconButton("close", words.close, { type: "submit" })),
    ),
    element("div", { "data-fp-gallery-large": "" }, element("img", { alt: "" })),
  );
  // A popover closes when something outside of it opens.
  const place = gallery.closest(":popover-open") ?? document.body;
  for (const name of INHERITED) {
    const part = gallery.closest(`[${name}]`);
    if (part && !part.contains(place)) view.setAttribute(name, part.getAttribute(name) ?? "");
  }
  place.append(view);
  return view;
}

/** Where a picture is drawn, inside the place it has: its middle, and how large it is to the file. */
function drawn(picture: HTMLImageElement): { x: number; y: number; scale: number } {
  const { left, top, width, height } = picture.getBoundingClientRect();
  const across = width / picture.naturalWidth;
  const down = height / picture.naturalHeight;
  const fit = getComputedStyle(picture).objectFit;
  const scale = fit === "cover" ? Math.max(across, down) : Math.min(across, down);
  return {
    x: left + width / 2,
    y: top + height / 2,
    // As the stylesheet has it: a photo is no larger than its file.
    scale: fit === "scale-down" ? Math.min(scale, 1) : scale,
  };
}

/**
 * Opens the large view, with the picture going there from its place on the page. Only when the file is there already:
 * the page stands still until the browser has seen both.
 */
function grow(small: HTMLImageElement | null, view: HTMLDialogElement, show: () => void): void {
  const large = view.querySelector<HTMLImageElement>("[data-fp-gallery-large] > img");
  const duration = small?.naturalWidth ? time(small) : 0;
  if (!small || !large?.naturalWidth || !duration || !document.startViewTransition) {
    show();
    return;
  }
  const from = drawn(small);
  // Not in its `style`: React compares that when it takes over a part of the page.
  const hold = (style: PropertyIndexedKeyframes) => small.animate(style, { duration: 60_000 });
  const named = hold({ viewTransitionName: [PICTURE, PICTURE] });
  let hidden: Animation | undefined;
  const change = document.startViewTransition(() => {
    named.cancel();
    // The one on the page is out of sight while the large one is on its way from there.
    hidden = hold({ visibility: ["hidden", "hidden"] });
    large.style.viewTransitionName = PICTURE;
    view.style.viewTransitionName = "fp-gallery-view";
    show();
  });
  const go = (): void => {
    const place = large.getBoundingClientRect();
    const to = drawn(large);
    // As wide on its way as on the page, also when one of the 2 files is smaller.
    const by = (from.scale * small.naturalWidth) / (to.scale * large.naturalWidth);
    if (!by || !Number.isFinite(by)) return;
    const at = (x: number, y: number, scale: number): string =>
      `translate(${x - (scale * place.width) / 2}px, ${y - (scale * place.height) / 2}px) scale(${scale})`;
    document.documentElement.animate(
      { transform: [at(from.x, from.y, by), at(to.x, to.y, 1)] },
      { duration, easing: MOVE, pseudoElement: `::view-transition-group(${PICTURE})` },
    );
  };
  // It can be skipped, such as in a window out of sight. The view is open all the same.
  change.ready.then(go, () => {});
  void change.finished.finally(() => {
    hidden?.cancel();
    large.style.viewTransitionName = "";
    view.style.viewTransitionName = "";
  });
}

function open(gallery: Element): void {
  if (shown?.view.isConnected) return;
  const view = draw(gallery);
  // The gallery can go away under it, such as when a router shows another page.
  const look = new MutationObserver(() => gallery.checkVisibility() || view.close());
  shown = { gallery, view, look };
  look.observe(document, { childList: true, subtree: true, attributeFilter: ["style"] });
  fill(gallery, view);
  const small = current(gallery)?.querySelector<HTMLImageElement>(".fp-gallery-picture img");
  grow(small ?? null, view, () => {
    // The gallery can have gone away in the moment before this.
    if (!gallery.checkVisibility()) {
      look.disconnect();
      view.remove();
      return;
    }
    view.showModal();
    focusStep(view, 1);
    const picture = view.querySelector<HTMLImageElement>("[data-fp-gallery-large] > img");
    if (picture?.complete) measure(picture);
  });
}

/**
 * The large view of a `[data-fp-gallery]`, and swiping through it. Which picture is on show is up to its radios and
 * the CSS, so choosing one works without this.
 */
export function gallery(): void {
  listen();
  // Without a choice the first picture is on show, and a screen reader should hear the same.
  for (const set of document.querySelectorAll("[data-fp-gallery] > .fp-gallery-set")) {
    const radios = [...set.children].map(radioOf);
    if (radios[0] && !radios.some((radio) => radio?.checked)) radios[0].checked = true;
  }
  const galleryOf = (target: EventTarget | null): Element | null => {
    if (!(target instanceof Element)) return null;
    return shown?.view.contains(target) ? shown.gallery : target.closest("[data-fp-gallery]");
  };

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
      const large = view?.querySelector<HTMLElement>("[data-fp-gallery-large]");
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
        // Not by what can be seen: the last one is still on its way out.
        if (!video.muted && root && video.closest(ITEM) !== current(root)) video.pause();
      const view = root && viewOf(root);
      if (!view) return;
      fill(root, view);
      const said = [...view.querySelectorAll<HTMLElement>("[data-fp-gallery-head] > p")];
      say(said.map((p) => p.textContent).join(", "));
    },
    true,
  );

  // It doesn't bubble.
  document.addEventListener(
    "load",
    ({ target }) => {
      if (
        target instanceof HTMLImageElement &&
        target.matches("[data-fp-gallery-large] > img:first-child")
      )
        measure(target);
    },
    { capture: true },
  );

  document.addEventListener("keydown", (event) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    const down = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    const view = (event.target as Element).closest<HTMLElement>("[data-fp-gallery-view]");
    const root = galleryOf(view);
    if (!(by || down) || !view || !root || event.ctrlKey || event.metaKey || event.altKey) return;
    const full = view.querySelector('[data-fp-gallery-large][data-fp-zoom="out"]');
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
      if (!shown || target !== shown.view) return;
      const { gallery: root, view, look } = shown;
      shown = undefined;
      look.disconnect();
      const fades = view.getAnimations().map(({ finished }) => finished);
      if (fades.length) void Promise.allSettled(fades).then(() => view.remove());
      else view.remove();
      const item = current(root);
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
      // A finger on anything else in the frame, such as a map or the time line of a video, is for that.
      const at = (target as Element).closest(
        `.fp-gallery-item:has([data-fp-gallery-expand]) > .fp-gallery-picture :is(img, svg),
        .fp-gallery-picture > :is(img, picture, video:not([controls])),
        [data-fp-gallery-large]:not([data-fp-zoom=out])`,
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
