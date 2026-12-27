/**
 * One shared MutationObserver on the document, so adding interactive scripts never stacks redundant
 * full-document observers. Stored on `document` by symbol in case a page loads two copies of the module.
 */
const OBSERVER = Symbol.for("fireproof.observe");

export interface WatchOptions {
  characterData?: boolean;
  attributes?: readonly string[];
}

interface Entry {
  run: (records: MutationRecord[]) => void;
  characterData: boolean;
  attributes: readonly string[];
}

interface Hub {
  entries: Entry[];
  observer: MutationObserver;
}

const elementOf = (node: Node | null): Element | null =>
  node instanceof Element ? node : (node?.parentElement ?? null);

/** Whether any mutation in `records` happened inside `selector`, or added or removed a matching element. */
export function touches(records: MutationRecord[], selector: string): boolean {
  for (const record of records) {
    if (elementOf(record.target)?.closest(selector)) return true;
    for (const list of [record.addedNodes, record.removedNodes]) {
      for (const node of list) {
        if (node instanceof Element && (node.matches(selector) || node.querySelector(selector)))
          return true;
      }
    }
  }
  return false;
}

/** Each script hears only what it asked for. Otherwise one that writes an attribute could wake itself through another. */
const wants = (entry: Entry, { type, attributeName }: MutationRecord): boolean =>
  type === "childList" ||
  (type === "characterData"
    ? entry.characterData
    : attributeName !== null && entry.attributes.includes(attributeName));

function reconfigure(hub: Hub): void {
  const attributes = [...new Set(hub.entries.flatMap((entry) => entry.attributes))];
  const characterData = hub.entries.some((entry) => entry.characterData);
  // On the same element this only changes what it looks for. Without a disconnect, which would drop what has happened
  // since the last script started.
  hub.observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    ...(characterData && { characterData: true }),
    ...(attributes.length > 0 && { attributes: true, attributeFilter: attributes }),
  });
}

/** Runs `run` when the document mutates, sharing one MutationObserver across every Fireproof script. */
export function observe(
  run: (records: MutationRecord[]) => void,
  options: WatchOptions = {},
): void {
  if (typeof document === "undefined") return;
  const page = document as { [OBSERVER]?: Hub };
  const hub = (page[OBSERVER] ??= (() => {
    const entries: Entry[] = [];
    const observer = new MutationObserver((records) => {
      for (const entry of entries) {
        const own = records.filter((record) => wants(entry, record));
        if (!own.length) continue;
        try {
          entry.run(own);
        } catch (error) {
          reportError(error);
        }
      }
    });
    return { entries, observer };
  })());
  hub.entries.push({
    run,
    characterData: Boolean(options.characterData),
    attributes: options.attributes ?? [],
  });
  reconfigure(hub);
}
