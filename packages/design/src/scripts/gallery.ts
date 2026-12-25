import { named } from "./hash.ts";

/**
 * The small pictures in `[data-fp-gallery]` are links to the large ones, and a link scrolls the page as well. This
 * moves only the row.
 */
export function gallery(): void {
  document.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>("[data-fp-gallery] a");
    const picture = link && named(link.hash);
    const row = picture?.parentElement;
    if (!row) return;
    event.preventDefault();
    const { left } = row.getBoundingClientRect();
    row.scrollLeft += picture.getBoundingClientRect().left - left;
  });
}
