/** The element that the part of an address after `#` names. */
export function named(hash: string): HTMLElement | null {
  const id = hash.slice(1);
  if (!id) return null;
  try {
    return document.getElementById(decodeURIComponent(id));
  } catch {
    // The id holds a percent sign that stands for itself.
    return document.getElementById(id);
  }
}
