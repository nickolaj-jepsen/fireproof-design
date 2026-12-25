/** The names taken on each page. Astro has one request for every page it draws, also in a build. */
const pages = new WeakMap<Request, Set<string>>();

/**
 * A name that no other gallery on the page has, as from React's `useId`. Radios with the same name are one choice.
 *
 * It is made from what the gallery shows. A number alone would change from build to build, because what waits for
 * something is drawn later. Only a gallery that shows the same as one before it gets a number as well.
 */
export function ownName(page: Request, shows: unknown): string {
  let hash = 0;
  for (const letter of JSON.stringify(shows))
    hash = (Math.imul(hash, 31) + (letter.codePointAt(0) ?? 0)) | 0;
  const first = `fp-gallery-${(hash >>> 0).toString(36)}`;

  let taken = pages.get(page);
  if (!taken) pages.set(page, (taken = new Set()));
  let name = first;
  for (let n = 2; taken.has(name); n++) name = `${first}-${n}`;
  taken.add(name);
  return name;
}
