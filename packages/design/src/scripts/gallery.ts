import { listen, say } from "./say.ts";

const ITEM = ".fp-gallery-item";
const SET = ".fp-gallery-set";
/** How far a finger has to go to the side, in pixels. */
const SWIPE = 40;
/** How far an arrow key scrolls a picture in full size, in pixels. */
const SCROLL = 80;

interface Words {
  sets: string;
  expand: string;
  previous: string;
  next: string;
  zoom: string;
  close: string;
  count: string;
}
const WORDS: Words = {
  sets: "Show",
  expand: "Expand",
  previous: "Previous picture",
  next: "Next picture",
  zoom: "Full size",
  close: "Close",
  count: "{n} of {all}",
};

let groupCount = 0;

function wordsOf(root: Element): Words {
  const raw = (root as HTMLElement).dataset.fpWords;
  if (!raw) return WORDS;
  try {
    return { ...WORDS, ...(JSON.parse(raw) as Partial<Words>) };
  } catch {
    return WORDS;
  }
}

const setsOf = (root: Element): HTMLElement[] =>
  [...root.children].filter((e): e is HTMLElement => e.matches(SET));

const itemsOf = (container: Element): HTMLElement[] =>
  [...container.children].filter((e): e is HTMLElement => e.matches(ITEM));

const linkOf = (item: Element): HTMLAnchorElement | null =>
  item.querySelector("a[data-fp-gallery-expand]");

function activeContainer(root: Element): HTMLElement {
  const sets = setsOf(root);
  if (sets.length) return sets.find((s) => !s.hidden) ?? sets[0]!;
  return root as HTMLElement;
}

/** The one on show in the set that is on show. */
function current(root: Element): HTMLElement | undefined {
  const items = itemsOf(activeContainer(root));
  return items.find((i) => i.hasAttribute("data-fp-active")) ?? items[0];
}

function fullUrlOf(item: HTMLElement): string | undefined {
  if (item.dataset.full === "false") return undefined;
  return (
    item.dataset.full ||
    item.querySelector(".fp-gallery-picture img")?.getAttribute("src") ||
    undefined
  );
}

function thumbUrlOf(item: HTMLElement): string {
  return (
    item.dataset.thumb || item.querySelector(".fp-gallery-picture img")?.getAttribute("src") || ""
  );
}

function prepareContainer(container: HTMLElement, say: Words): void {
  const items = itemsOf(container);
  if (!items.length) return;
  const active = items.find((i) => i.hasAttribute("data-fp-active")) ?? items[0]!;
  for (const item of items) {
    if (item === active) item.setAttribute("data-fp-active", "");
    else item.removeAttribute("data-fp-active");

    const fullUrl = fullUrlOf(item);
    const caption = item.querySelector(".fp-gallery-caption");
    if (fullUrl && caption && !caption.querySelector("[data-fp-gallery-expand]")) {
      const expand = document.createElement("a");
      expand.href = fullUrl;
      expand.dataset.fpGalleryExpand = "";
      expand.textContent = say.expand;
      caption.append(expand);
    }
  }

  let thumbs = container.querySelector<HTMLElement>(":scope > [data-fp-gallery-thumbs]");
  if (items.length < 2) {
    thumbs?.remove();
    return;
  }
  const existing = thumbs
    ? [...thumbs.querySelectorAll<HTMLInputElement>("input[type=radio]")]
    : [];
  const same =
    existing.length === items.length &&
    items.every((item, i) => existing[i]?.value === (item.dataset.name ?? ""));
  if (same) return;

  const groupName = existing[0]?.name || `fp-gallery-${++groupCount}`;
  thumbs ??= document.createElement("div");
  thumbs.dataset.fpGalleryThumbs = "";
  const labels = items.map((item) => {
    const name = item.dataset.name ?? "";
    const label = document.createElement("label");
    label.dataset.fpGalleryThumb = "";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = groupName;
    input.value = name;
    input.checked = item === active;
    const img = document.createElement("img");
    img.src = thumbUrlOf(item);
    img.alt = "";
    img.loading = "lazy";
    const span = document.createElement("span");
    span.textContent = name;
    label.append(input, img, span);
    return label;
  });
  thumbs.replaceChildren(...labels);
  if (!thumbs.parentElement) container.append(thumbs);
}

/** Builds set tabs, thumbnail strips, and expand links for a gallery. Safe to run again. */
function prepare(root: Element): void {
  const words = wordsOf(root);
  const sets = setsOf(root);
  if (sets.length > 1) {
    let bar = root.querySelector<HTMLElement>(":scope > .fp-gallery-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "fp-gallery-bar";
      root.prepend(bar);
    }
    let switcher = bar.querySelector<HTMLElement>(":scope > [data-fp-gallery-sets]");
    const existing = switcher
      ? [...switcher.querySelectorAll<HTMLInputElement>("input[type=radio]")]
      : [];
    const same =
      existing.length === sets.length &&
      sets.every((set, i) => existing[i]?.value === (set.dataset.name ?? ""));
    if (!same) {
      const activeSet = sets.find((s) => !s.hidden) ?? sets[0]!;
      for (const set of sets) set.hidden = set !== activeSet;
      const groupName = existing[0]?.name || `fp-gallery-sets-${++groupCount}`;
      switcher ??= document.createElement("div");
      switcher.setAttribute("role", "radiogroup");
      switcher.setAttribute("aria-label", words.sets);
      switcher.dataset.fpGallerySets = "";
      switcher.replaceChildren(
        ...sets.map((set) => {
          const name = set.dataset.name ?? "";
          const label = document.createElement("label");
          const input = document.createElement("input");
          input.type = "radio";
          input.name = groupName;
          input.value = name;
          input.checked = set === activeSet;
          label.append(input, name);
          return label;
        }),
      );
      bar.prepend(switcher);
    }
    for (const set of sets) prepareContainer(set, words);
  } else if (sets.length === 1) {
    sets[0]!.hidden = false;
    prepareContainer(sets[0]!, words);
  } else {
    prepareContainer(root as HTMLElement, words);
  }
  if (!root.hasAttribute("data-fp-ready")) root.setAttribute("data-fp-ready", "");
}

function ensureView(root: Element): HTMLDialogElement {
  const existing = root.querySelector<HTMLDialogElement>(":scope > dialog[data-fp-gallery-view]");
  if (existing) return existing;
  const words = wordsOf(root);
  const view = document.createElement("dialog");
  view.dataset.fpGalleryView = "";
  view.setAttribute("aria-label", root.getAttribute("aria-label") ?? "");

  const head = document.createElement("div");
  head.dataset.fpGalleryHead = "";
  const caption = document.createElement("p");
  const count = document.createElement("p");
  count.dataset.fpGalleryCount = "";

  const makeButton = (label: string, attr: string, value = ""): HTMLButtonElement => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute(attr, value);
    button.setAttribute("aria-label", label);
    button.title = label;
    return button;
  };
  const zoomBtn = makeButton(words.zoom, "data-fp-gallery-zoom");
  zoomBtn.setAttribute("aria-pressed", "false");
  const prevBtn = makeButton(words.previous, "data-fp-gallery-step", "-1");
  const nextBtn = makeButton(words.next, "data-fp-gallery-step", "1");

  const form = document.createElement("form");
  form.method = "dialog";
  const closeBtn = document.createElement("button");
  closeBtn.type = "submit";
  closeBtn.dataset.fpGalleryClose = "";
  closeBtn.setAttribute("aria-label", words.close);
  closeBtn.title = words.close;
  form.append(closeBtn);

  head.append(caption, count, zoomBtn, prevBtn, nextBtn, form);

  const large = document.createElement("div");
  large.dataset.fpGalleryLarge = "";
  const img = document.createElement("img");
  img.alt = "";
  large.append(img);

  view.append(head, large);
  root.append(view);
  return view;
}

/** Chooses the next or the previous picture of the same set. After the last comes the first. */
function step(root: Element, by: number): void {
  const container = activeContainer(root);
  const allItems = itemsOf(container);
  const now = current(root);
  // A video has no large view, so the open one goes past it.
  const large = root.querySelector(":scope > dialog[open]");
  const all = now ? allItems.filter((item) => !large || item === now || linkOf(item)) : [];
  const next = now && all.at((all.indexOf(now) + by) % all.length);
  if (!next || next === now) return;
  const idx = allItems.indexOf(next);
  const radios = container.querySelectorAll<HTMLInputElement>(
    ":scope > [data-fp-gallery-thumbs] input[type=radio]",
  );
  // As a reader would, so that whatever keeps track of the choice hears of it. React listens for the click.
  radios[idx]?.click();
}

/** Puts the picture on show in the large view. */
function fill(root: Element, view: HTMLDialogElement): void {
  const container = activeContainer(root);
  const item = current(root);
  const link = item && linkOf(item);
  if (!item || !link) return;
  const large = view.querySelector<HTMLElement>("[data-fp-gallery-large]");
  const picture = large?.querySelector("img");
  const small = item.querySelector<HTMLImageElement>(".fp-gallery-picture img");
  const [caption, count] = view.querySelectorAll<HTMLElement>("[data-fp-gallery-head] > p");
  if (!large || !picture || !caption || !count) return;
  if (picture.src !== link.href) picture.src = link.href;
  picture.alt = small?.alt ?? "";
  caption.textContent = item.querySelector(".fp-gallery-caption > p")?.textContent ?? "";
  const all = itemsOf(container);
  const words = wordsOf(root);
  count.textContent = words.count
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

function open(root: Element): void {
  const view = ensureView(root);
  if (view.open) return;
  fill(root, view);
  view.showModal();
  focusStep(view, 1);
  const picture = view.querySelector<HTMLImageElement>("[data-fp-gallery-large] > img");
  if (picture?.complete) measure(picture);
}

/**
 * Turns `[data-fp-gallery]` into an interactive gallery with thumbnails, set switcher, swipe, and a lazy large view.
 * Without script the items stand under each other with their captions.
 */
export function gallery(): void {
  listen();
  const galleryOf = (target: EventTarget | null | undefined): Element | null | undefined =>
    target instanceof Element ? target.closest("[data-fp-gallery]") : undefined;

  const prepareAll = (): void => {
    for (const root of document.querySelectorAll("[data-fp-gallery]")) prepare(root);
  };
  prepareAll();
  new MutationObserver(prepareAll).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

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
      const view = at.closest("dialog[data-fp-gallery-view]");
      const large = view?.querySelector<HTMLElement>("[data-fp-gallery-large]");
      const picture = large?.querySelector("img");
      if (large && picture && at.closest("[data-fp-gallery-zoom]")) {
        zoom(large, picture);
        return;
      }
      if (large?.contains(at) && picture) {
        const [x, y] = spot(picture, event);
        const beside = Math.abs(x - 0.5) > 0.5 || Math.abs(y - 0.5) > 0.5;
        if (large.dataset.fpZoom !== "out" && beside) (view as HTMLDialogElement).close();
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
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      const root = galleryOf(target);
      if (!root) return;

      const setSwitcher = target.closest("[data-fp-gallery-sets]");
      if (setSwitcher) {
        const radios = [...setSwitcher.querySelectorAll<HTMLInputElement>("input[type=radio]")];
        const idx = radios.indexOf(target);
        const sets = setsOf(root);
        sets.forEach((set, i) => (set.hidden = i !== idx));
      }

      const thumbStrip = target.closest("[data-fp-gallery-thumbs]");
      if (thumbStrip) {
        const container = thumbStrip.parentElement;
        if (container) {
          const radios = [...thumbStrip.querySelectorAll<HTMLInputElement>("input[type=radio]")];
          const idx = radios.indexOf(target);
          itemsOf(container).forEach((item, i) => {
            if (i === idx) item.setAttribute("data-fp-active", "");
            else item.removeAttribute("data-fp-active");
          });
        }
      }

      // One without sound can be a drawing that moves, and would stand still when the reader comes back.
      for (const video of root.querySelectorAll("video"))
        if (!video.muted && !video.checkVisibility()) video.pause();
      const view = root.querySelector<HTMLDialogElement>(":scope > dialog[open]");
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
      if (target instanceof HTMLImageElement && target.matches("[data-fp-gallery-large] > img"))
        measure(target);
    },
    { capture: true },
  );

  document.addEventListener("keydown", (event) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    const down = { ArrowUp: -1, ArrowDown: 1 }[event.key];
    const view = (event.target as Element).closest<HTMLElement>(
      "[data-fp-gallery] > dialog[data-fp-gallery-view][open]",
    );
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
      const root =
        (target as Element).matches("[data-fp-gallery] > dialog[data-fp-gallery-view]") &&
        galleryOf(target);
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
        ".fp-gallery-picture, [data-fp-gallery-large]:not([data-fp-zoom=out])",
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
