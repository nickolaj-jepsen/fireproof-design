import { named } from "./hash.ts";
import { observe } from "./observe.ts";

const LINKS = '[data-fp-contents] a[href*="#"]';
/** How far down the view a heading has to be to count as read: what fills the screen, not what just left it. */
const READ = 1 / 3;

/** The heading a link in the list goes to, unless it is hidden. */
function target(link: HTMLAnchorElement): Element | null {
  const heading = named(link.hash);
  return heading?.checkVisibility() ? heading : null;
}

/** What scrolls the element: a panel, or the page. */
function scroller(element: Element): Element {
  for (let el = element.parentElement; el; el = el.parentElement) {
    if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY))
      return el;
  }
  return document.documentElement;
}

/** Where in the window it shows what it scrolls. */
function view(area: Element): { top: number; bottom: number } {
  const top = area === document.documentElement ? 0 : area.getBoundingClientRect().top;
  return { top, bottom: top + area.clientHeight };
}

/**
 * The line a heading has to be above. On the last stretch it moves down to the end of the view, so every short
 * section at the end of the page gets its turn.
 */
function line(area: Element): number {
  const { top, bottom } = view(area);
  // What a sticky bar covers doesn't count.
  const covered = Number.parseFloat(getComputedStyle(area).scrollPaddingTop) || 0;
  const below = (bottom - top - covered) * (1 - READ);
  const most = area.scrollHeight - area.clientHeight;
  const stretch = Math.min(most, below);
  const left = Math.max(0, most - area.scrollTop);
  return bottom - (stretch > 0 ? below * Math.min(1, left / stretch) : below);
}

/** Keeps the marked link in sight when the list scrolls by itself. The page is never scrolled for it. */
function keepInSight(link: Element): void {
  const area = scroller(link);
  if (area === document.documentElement) return;
  const outer = view(area);
  const { top, bottom } = link.getBoundingClientRect();
  if (top < outer.top || bottom > outer.bottom)
    area.scrollTop += (top + bottom - outer.top - outer.bottom) / 2;
}

/** Marks where the reader is in every `[data-fp-contents]` list of links to headings. */
export function contents(): void {
  /** The heading of the link that was used last. It stays marked until the reader scrolls on, even when it is
      too close to the end of the page to come up to the line. */
  let chosen: Element | null = null;
  /** It has been in view, so when it no longer is, the reader has scrolled on. */
  let arrived = false;
  let queued = false;
  /** Lists beside a page that has left its start. */
  const away = new WeakSet<Element>();

  const mark = (list: HTMLElement): void => {
    const pairs = [...list.querySelectorAll<HTMLAnchorElement>('a[href*="#"]')].flatMap((link) => {
      const heading = target(link);
      return heading ? [{ link, heading }] : [];
    });
    const [first] = pairs;
    if (!first) return;
    list.dataset.fpContents = "on";
    const page = scroller(first.heading);
    const limit = line(page);
    const current =
      pairs.find((p) => p.heading === chosen) ??
      pairs.findLast((p) => p.heading.getBoundingClientRect().top <= limit);
    if (page.scrollTop > 0) away.add(list);
    for (const { link } of pairs) {
      if (link !== current?.link) link.removeAttribute("aria-current");
      else if (!link.hasAttribute("aria-current")) {
        link.setAttribute("aria-current", "true");
        keepInSight(link);
      }
    }
    // Back at the start of the page, the rail is too: what stands above the list is worth seeing again.
    if (page.scrollTop <= 0 && away.delete(list)) {
      const rail = scroller(list);
      if (rail !== page) rail.scrollTop = 0;
    }
  };

  const update = (): void => {
    queued = false;
    const lists = document.querySelectorAll<HTMLElement>("[data-fp-contents]");
    if (!lists.length) return;
    if (chosen) {
      const outer = view(scroller(chosen));
      const { top, bottom } = chosen.getBoundingClientRect();
      if (bottom > outer.top && top < outer.bottom) arrived = true;
      else if (arrived) chosen = null;
    }
    for (const list of lists) mark(list);
  };
  const queue = (): void => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>(LINKS);
    if (!link) return;
    chosen = target(link);
    arrived = false;
    queue();
  });
  // Any of these can be the start of scrolling by hand.
  for (const type of ["wheel", "touchmove", "keydown"])
    addEventListener(type, () => (chosen = null), { passive: true });

  // Scrolling doesn't bubble. Caught on the way down, it also tells about a panel that scrolls by itself.
  document.addEventListener("scroll", queue, { capture: true, passive: true });
  addEventListener("resize", queue);
  observe((records) => {
    if (records.some((r) => r.type === "childList") && document.querySelector("[data-fp-contents]"))
      queue();
  });
  update();
}
