/** What has started, on the document and not in this file: a page can end up with 2 copies of it. */
const STARTED = Symbol.for("fireproof");

/** Starts each script the first time it is asked for, by a component or by the page. */
export function run(scripts: Record<string, () => void>): void {
  if (typeof document === "undefined") return;
  const page = document as { [STARTED]?: Set<string> };
  const started = (page[STARTED] ??= new Set());
  for (const [name, script] of Object.entries(scripts)) {
    if (started.has(name)) continue;
    started.add(name);
    try {
      script();
    } catch (error) {
      // The others don't depend on it.
      reportError(error);
    }
  }
}
