import type { ComponentProps, SyntheticEvent } from "react";
import { cx, unless } from "../../lib.ts";
import { Icon } from "../icon/icon.tsx";
import { Input } from "../input/input.tsx";
import { FilterScript } from "../../scripts/react/filter.tsx";
import styles from "./filter.module.css";

export { matches } from "../../matches.ts";

/** The words of the filter itself, for another language. */
export interface FilterWords {
  /** "Search" and the things unless set. */
  label: string;
  /** How many match, in words. `{shown} of {all}` unless set. */
  count: string;
  /** What the button that clears the field is called. "Clear" unless set. */
  clear: string;
  /** What it says when nothing matches, with `{term}` for the search. `No {things} match “{term}”.` unless set. */
  empty: string;
  /** What the button in the empty message is called. "Clear the search" unless set. */
  clearSearch: string;
}

interface Own extends Omit<
  ComponentProps<"input">,
  "list" | "type" | "value" | "defaultValue" | "children"
> {
  /** What is in the list, as a plural: "wallpapers". */
  things: string;
  /** "Search" and the things unless set. */
  label?: string;
  /** The key `/` goes to the field. For a page where searching is the main thing to do. */
  slash?: boolean;
  /** Words for another language. */
  words?: Partial<FilterWords>;
}
/** The list is on the page as it is, and the shared script hides what doesn't match. */
interface OnPage {
  /** The id of the list, grid or table it searches. */
  list: string;
  /** What to search for from the start. */
  defaultValue?: string;
  /** Keeps the search in the address, under this name: `q` gives `?q=fjord`. */
  url?: string;
  value?: undefined;
  onValueChange?: undefined;
  shown?: undefined;
  all?: undefined;
}
/** Your state holds the search, and you draw what matches. */
interface InState {
  value: string;
  onValueChange: (search: string) => void;
  /** How many match. */
  shown: number;
  /** How many there are. */
  all: number;
  list?: undefined;
  defaultValue?: undefined;
  url?: undefined;
}
export type FilterProps = Own & (InState | OnPage);

/** The wording the script uses by itself. */
const COUNT = "{shown} of {all}";

/** Searches a list as the reader types. `className` and `style` go on the element around, the rest on the field. */
export function Filter({
  list,
  things,
  label,
  defaultValue,
  slash,
  url,
  words,
  value,
  onValueChange,
  shown,
  all,
  className,
  style,
  ...rest
}: FilterProps) {
  const held = value !== undefined;
  const term = value?.trim();
  const fieldLabel = label ?? words?.label ?? `Search ${things}`;
  const count = words?.count ?? COUNT;
  const clearLabel = words?.clear ?? "Clear";
  const clear =
    onValueChange &&
    ((event: SyntheticEvent<HTMLElement>) => {
      onValueChange("");
      event.currentTarget.closest(`.${styles.root}`)?.querySelector("input")?.focus();
    });
  return (
    <div className={cx(styles.root, className)} style={style} data-fp-script="">
      <FilterScript />
      <div className={styles.field}>
        <Icon name="search" />
        <Input
          type="search"
          aria-label={fieldLabel}
          placeholder={fieldLabel}
          autoComplete="off"
          aria-keyshortcuts={slash ? "/" : undefined}
          {...rest}
          {...(held
            ? {
                value,
                onChange: (event) => {
                  rest.onChange?.(event);
                  onValueChange?.(event.currentTarget.value);
                },
                onKeyDown: (event) => {
                  rest.onKeyDown?.(event);
                  if (event.key !== "Escape" || !value || event.defaultPrevented) return;
                  // Only the search is cleared. A dialog around it stays open.
                  event.preventDefault();
                  clear?.(event);
                },
              }
            : {
                defaultValue,
                "data-fp-filter": list,
                "data-fp-filter-things": things,
                "data-fp-filter-url": url,
                "data-fp-filter-empty": words?.empty,
                "data-fp-filter-clear-text": words?.clearSearch,
              })}
        />
        {slash && (
          <kbd className={styles.key} aria-hidden="true">
            /
          </kbd>
        )}
        <button
          type="button"
          className={styles.clear}
          title={clearLabel}
          {...(held ? { onClick: clear } : { "data-fp-filter-clear": "" })}
        >
          <Icon name="close" />
          <span className="fp-visually-hidden">{clearLabel}</span>
        </button>
      </div>
      {held ? (
        <span className={styles.count} role="status">
          {term && count.replace("{shown}", String(shown)).replace("{all}", String(all))}
        </span>
      ) : (
        <span
          className={styles.count}
          data-fp-filter-count={unless(COUNT, count) ?? ""}
          suppressHydrationWarning
        >
          {""}
        </span>
      )}
    </div>
  );
}
