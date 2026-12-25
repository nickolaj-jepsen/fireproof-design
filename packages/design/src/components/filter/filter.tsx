import type { ComponentProps, ReactNode, SyntheticEvent } from "react";
import { cx, unless } from "../../lib.ts";
import { Button } from "../button/button.tsx";
import { Icon } from "../icon/icon.tsx";
import { Input } from "../input/input.tsx";
import { Scripts } from "../scripts/scripts.tsx";
import styles from "./filter.module.css";

export { matches } from "../../matches.ts";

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
  /** How many match, in words. `{shown} of {all}` unless set. */
  count?: string;
  /** What the button that clears it is called. "Clear" unless set. */
  clearLabel?: string;
  /** What it says when nothing matches. A `FilterNone` unless set, and `false` when that stands after the list. */
  none?: ReactNode;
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
  label = `Search ${things}`,
  defaultValue,
  slash,
  url,
  count = COUNT,
  clearLabel = "Clear",
  none,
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
  const clear =
    onValueChange &&
    ((event: SyntheticEvent<HTMLElement>) => {
      onValueChange("");
      // The button is gone once there is nothing to clear.
      event.currentTarget.closest(`.${styles.root}`)?.querySelector("input")?.focus();
    });
  return (
    <div className={cx(styles.root, className)} style={style} data-fp-script="">
      <Scripts />
      <div className={styles.field}>
        <Icon name="search" />
        <Input
          type="search"
          aria-label={label}
          placeholder={label}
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
            : { defaultValue, "data-fp-filter": list, "data-fp-filter-url": url })}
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
      {(!held || (term && shown === 0)) &&
        (none ?? <FilterNone things={things} term={term} onClear={clear} />)}
    </div>
  );
}

export interface FilterNoneProps extends Omit<ComponentProps<"p">, "children"> {
  /** What is in the list, as a plural: "wallpapers". */
  things: string;
  /** What it says, with `{term}` for the search. `No wallpapers match “{term}”.` unless set. */
  message?: string;
  /** What the button that clears the search is called. "Clear the search" unless set. */
  clearLabel?: string;
  /** The search, when your state holds it. Draw this only when nothing matches. */
  term?: string;
  /** Clears it, when your state holds it. */
  onClear?: (event: SyntheticEvent<HTMLElement>) => void;
}

/** What a filter says when nothing matches, for one in a head: it goes after the list. */
export function FilterNone({
  things,
  message = `No ${things} match “{term}”.`,
  clearLabel = "Clear the search",
  term,
  onClear,
  className,
  ...rest
}: FilterNoneProps) {
  const [before, after] = message.split("{term}");
  return (
    <p
      {...rest}
      className={cx(styles.none, className)}
      {...(term === undefined && { "data-fp-filter-none": "", hidden: true })}
      suppressHydrationWarning
    >
      {before}
      {after !== undefined &&
        (term ?? (
          <span data-fp-filter-term="" suppressHydrationWarning>
            {""}
          </span>
        ))}
      {after}{" "}
      <Button
        variant="underline"
        {...(term === undefined ? { "data-fp-filter-clear": "" } : { onClick: onClear })}
      >
        {clearLabel}
      </Button>
    </p>
  );
}
