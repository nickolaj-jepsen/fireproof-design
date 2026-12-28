/**
 * What happens when a reader chooses how the examples are drawn, or which version of the code they show. Look.astro puts
 * back what was chosen before, and works on each example while the page is still being read.
 */
type Look = Partial<Record<"window" | "theme" | "density" | "surface", string>>;
declare const docs: {
  look: Look;
  code: string;
  restore: () => void;
  dress: (example: HTMLElement) => void;
};

const examples = [...document.querySelectorAll<HTMLElement>(".docs-example")];
const stageOf = (example: Element) => example.querySelector<HTMLElement>(".docs-stage")!;
const tabsOf = (example: Element) => example.querySelector<HTMLElement>(":scope > .fp-tabs")!;

/** Makes a change that can make what is above the reader longer or shorter, and leaves `anchor` where it was. */
function hold(anchor: Element | undefined, change: () => void): void {
  const before = anchor?.getBoundingClientRect().top;
  change();
  if (!anchor || before === undefined) return;
  scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: "instant" });
}

// ---- The phone. Its styles ask how wide the window is, so it takes a window of its own to show them.
/** On a phone everything is already as on a phone. The same width is in docs.css. */
const roomy = matchMedia("(min-width: 40.0625rem)");

/** What is chosen for the page of an example, without what the example says for itself. */
function lookOf(stage: HTMLElement): Look {
  const own = stage.dataset.docsOwn?.split(" ") ?? [];
  return Object.fromEntries(
    Object.entries(docs.look).filter(
      ([name, value]) => value && name !== "window" && !own.includes(name),
    ),
  );
}

function address(stage: HTMLElement): string {
  const look = new URLSearchParams(lookOf(stage));
  return `${stage.dataset.docsStage}${look.size ? `?${look}` : ""}`;
}

/** Gives the page in a frame the look that is chosen here. */
function dressFrame(frame: HTMLIFrameElement): void {
  const page = frame.contentDocument?.documentElement;
  if (!page) return;
  const look = lookOf(frame.parentElement!);
  look.theme ??= document.documentElement.dataset.theme;
  for (const name of ["theme", "density", "surface"] as const) {
    if (look[name]) page.dataset[name] = look[name];
    else delete page.dataset[name];
  }
}

function draw(example: HTMLElement): void {
  const stage = stageOf(example);
  const link = example.querySelector<HTMLAnchorElement>("[data-docs-alone]");
  if (link) link.href = address(stage);

  const old = stage.querySelector<HTMLIFrameElement>(":scope > iframe");
  if (docs.look.window !== "phone" || !roomy.matches) return old?.remove();
  if (old) return dressFrame(old);
  const frame = document.createElement("iframe");
  frame.title = `${example.querySelector("h3")?.textContent}, on a phone`;
  frame.src = address(stage);
  frame.addEventListener("load", () => {
    const body = frame.contentDocument?.body;
    if (!body) return;
    dressFrame(frame);
    // As tall as what is in it, so there is nothing to scroll inside the page. From then on it shows, see docs.css.
    new ResizeObserver(() => {
      frame.style.height = `${Math.ceil(body.getBoundingClientRect().height)}px`;
    }).observe(body);
  });
  stage.append(frame);
}

function drawAll(): void {
  for (const example of examples) {
    docs.dress(example);
    draw(example);
  }
}

/** The example being read: the last one to start above a third of the window. */
const reading = (): HTMLElement | undefined =>
  examples.findLast((e) => e.getBoundingClientRect().top <= innerHeight / 3);

document.addEventListener("change", ({ target }) => {
  if (!(target instanceof HTMLInputElement)) return;
  const name = target.closest<HTMLElement>("[data-look]")?.dataset.look as keyof Look | undefined;
  if (!name) return;
  docs.look[name] = target.value;
  try {
    sessionStorage.setItem("docs-look", JSON.stringify(docs.look));
  } catch {
    // It is chosen all the same, on this page.
  }
  hold(reading(), drawAll);
});

roomy.addEventListener("change", drawAll);
// The theme of the page itself, from the picker in the footer.
new MutationObserver(() => {
  for (const frame of document.querySelectorAll<HTMLIFrameElement>(".docs-stage > iframe"))
    dressFrame(frame);
}).observe(document.documentElement, { attributeFilter: ["data-theme"] });
// Back on a page, the browser puts the bar as the reader left it, and they can have chosen something else since. A page
// that it kept as a whole is drawn like that too.
addEventListener("pageshow", ({ persisted }) => {
  docs.restore();
  if (persisted) drawAll();
});
for (const example of examples) draw(example);

// ---- The version of the code, which is the same one in every example.
function showCode(code: string, anchor?: Element): void {
  docs.code = code;
  hold(anchor, () => {
    for (const example of examples) {
      docs.dress(example);
      // The tabs would follow by themselves, but only after this.
      tabsOf(example).dispatchEvent(new Event("fp-sync", { bubbles: true }));
    }
  });
}

document.addEventListener("fp-tab", (event) => {
  const tabs = event.target as Element;
  const example = tabs.closest<HTMLElement>(".docs-example");
  if (!example || tabs !== tabsOf(example)) return;
  const code = (event as CustomEvent<string>).detail.slice(example.id.length + 1);
  showCode(code, tabs);
  // An address that names another version would bring that one back.
  const named = versionAt(location.hash.slice(1));
  if (named) history.replaceState(history.state, "", `#${named.example.id}-${code}`);
  try {
    localStorage.setItem("docs-code", code);
  } catch {
    // It shows all the same, on this page.
  }
});

/** The version that something is in. */
function versionOf(element: Element | null): { example: Element; code: string } | undefined {
  const panel = element?.closest(".docs-example > .fp-tabs > [role=tabpanel]");
  const example = panel?.closest(".docs-example");
  return panel && example ? { example, code: panel.id.slice(example.id.length + 1) } : undefined;
}
const versionAt = (id: string) => (id ? versionOf(document.getElementById(id)) : undefined);

// The browser's search found a word in it, or a link names it.
document.addEventListener("beforematch", ({ target }) => {
  const version = versionOf(target as Element);
  if (version) showCode(version.code);
});
function follow(): void {
  const id = location.hash.slice(1);
  const version = versionAt(id);
  if (!version) return;
  showCode(version.code);
  document.getElementById(id)?.scrollIntoView();
}
addEventListener("hashchange", follow);
addEventListener("DOMContentLoaded", follow);

// ---- The rest of a long listing. It opens in every version of the example, so that switching keeps it open.
document.addEventListener("click", ({ target }) => {
  const button = (target as Element).closest(".docs-more");
  const example = button?.closest(".docs-example");
  if (!button || !example) return;
  const opens = button.getAttribute("aria-expanded") !== "true";
  // What opens goes on under the lines that are there. What closes would leave the reader far below it.
  hold(opens ? undefined : button, () => {
    for (const other of example.querySelectorAll(".docs-more"))
      other.setAttribute("aria-expanded", String(opens));
  });
});
