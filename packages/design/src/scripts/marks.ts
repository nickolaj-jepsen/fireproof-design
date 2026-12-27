import { observe, touches } from "./observe.ts";

/** Sets with one marked item, whose mark is its `::after`, and the direction that the mark can go in. */
const SETS = [
  { set: ".fp-tabs-list", item: '[role="tab"][aria-selected="true"]', along: "x" },
  { set: ".fp-segmented", item: ".fp-segmented-item:has(> input:checked)", along: "x" },
  { set: "nav.fp-segmented", item: '[aria-current]:not([aria-current="false"])', along: "x" },
  { set: ".fp-contents", item: '[aria-current="true"]', along: "y" },
  { set: ".fp-nav", item: '[aria-current]:not([aria-current="false"])', along: "y" },
] as const;
const ANY = SETS.map(({ set }) => set).join();

type Ends = readonly [start: number, end: number];
interface Marked {
  item: Element;
  /** The way here: from which ends to which, and where the item was then. */
  move?: { animation: Animation; from: Ends; to: Ends; at: number };
}

/** Twice the time a color takes, in ms. It is 0 for people who ask for less motion, and while a page is first drawn. */
function time(item: Element): number {
  const fade = getComputedStyle(item).getPropertyValue("--fp-fade").trim();
  return 2 * Number.parseFloat(fade) * (fade.endsWith("ms") ? 1 : 1000) || 0;
}

/** Moves the mark of an item from where the last one was. */
function move(last: Marked, item: Element, along: "x" | "y"): Marked {
  const duration = time(item);
  if (!duration || !last.item.isConnected) return { item };
  const [start, end, side] =
    along === "x" ? (["left", "right", "bottom"] as const) : (["top", "bottom", "left"] as const);
  const was = last.item.getBoundingClientRect();
  const is = item.getBoundingClientRect();
  // Only along its own line: not to another row or column, and not from or to one that isn't drawn.
  if (!was.width || !is.width || Math.abs(was[side] - is[side]) > 1) return { item };

  // The mark can start further in than the item does.
  const style = getComputedStyle(item, "::after");
  const inset = [style[start], style[end]].map((v) => Number.parseFloat(v) || 0) as [
    number,
    number,
  ];
  const to: Ends = [is[start] + inset[0], is[end] - inset[1]];
  let from: Ends = [was[start] + inset[0], was[end] - inset[1]];
  // One that is still on its way goes on from where it is, also when the page has scrolled since.
  const done = last.move?.animation.effect?.getComputedTiming().progress;
  if (last.move && typeof done === "number") {
    const { from: a, to: b, at } = last.move;
    const scrolled = was[start] - at;
    from = [a[0] + (b[0] - a[0]) * done + scrolled, a[1] + (b[1] - a[1]) * done + scrolled];
  }

  const timing = { duration, easing: "cubic-bezier(0.3, 0, 0.1, 1)" };
  const animation = item.animate(
    {
      [start]: [`${from[0] - is[start]}px`, `${inset[0]}px`],
      [end]: [`${is[end] - from[1]}px`, `${inset[1]}px`],
    },
    { ...timing, pseudoElement: "::after" },
  );
  // The choices after this one have a ground, which would hide the mark.
  if (item.matches(".fp-segmented-item")) item.animate({ zIndex: [3, 3] }, timing);
  return { item, move: { animation, from, to, at: is[start] } };
}

/**
 * When another item of a set becomes the current one, its mark comes from the last one. At rest the CSS draws the mark,
 * so without this it is at its new place at once.
 */
export function marks(): void {
  const marked = new WeakMap<Element, Marked>();

  const look = (still = false): void => {
    for (const { set, item: selector, along } of SETS) {
      for (const root of document.querySelectorAll(set)) {
        const item = root.querySelector(selector);
        const last = marked.get(root);
        if (!item || item === last?.item) continue;
        marked.set(root, last && !still ? move(last, item, along) : { item });
      }
    }
  };

  // After a framework has put back what its state doesn't allow.
  document.addEventListener("change", () => queueMicrotask(look));
  // A page can choose without an event, and a mark that jumped then must not come from where it was before.
  for (const type of ["pointerdown", "keydown"])
    document.addEventListener(
      type,
      (event) => {
        if ((event.target as Element).closest?.(".fp-segmented")) look(true);
      },
      { capture: true, passive: true },
    );
  observe(
    (records) => {
      if (touches(records, ANY)) look();
    },
    { attributes: ["aria-current", "aria-selected"] },
  );
  look();
}
