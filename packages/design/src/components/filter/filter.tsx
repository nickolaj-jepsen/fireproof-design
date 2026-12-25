import type { ComponentProps, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import { Button } from "../button/button.tsx";
import { Icon } from "../icon/icon.tsx";
import { Input } from "../input/input.tsx";
import styles from "./filter.module.css";

export interface FilterProps extends Omit<ComponentProps<"div">, "children" | "defaultValue"> {
  /** The id of the list, grid or table it searches. */
  list: string;
  /** What is in the list, as a plural: "wallpapers". */
  things: string;
  /** "Search" and the things unless set. */
  label?: string;
  /** What to search for from the start. */
  defaultValue?: string;
  /** The key `/` goes to the field. For a page where searching is the main thing to do. */
  slash?: boolean;
  /** Keeps the search in the address, under this name: `q` gives `?q=fjord`. */
  url?: string;
  /** How many match, in words. `{shown} of {all}` unless set. */
  count?: string;
  /** What the button that clears it is called. "Clear" unless set. */
  clearLabel?: string;
  /** What it says when nothing matches: a `FilterNone` unless set. `false` when that stands after the list. */
  none?: ReactNode;
}

/** The wording the script uses by itself. */
const COUNT = "{shown} of {all}";

/** Searches a list that is already on the page, as the reader types. */
export function Filter({
  list,
  things,
  label = `Search ${things}`,
  defaultValue,
  slash,
  url,
  count = COUNT,
  clearLabel = "Clear",
  none = <FilterNone things={things} />,
  className,
  ...rest
}: FilterProps) {
  return (
    <div {...rest} className={cx(styles.root, className)} data-fp-script="">
      <div className={styles.field}>
        <Icon name="search" />
        <Input
          type="search"
          aria-label={label}
          placeholder={label}
          defaultValue={defaultValue}
          autoComplete="off"
          aria-keyshortcuts={slash ? "/" : undefined}
          data-fp-filter={list}
          data-fp-filter-url={url}
        />
        {slash && (
          <kbd className={styles.key} aria-hidden="true">
            /
          </kbd>
        )}
        <button type="button" className={styles.clear} title={clearLabel} data-fp-filter-clear="">
          <Icon name="close" />
          <span className="fp-visually-hidden">{clearLabel}</span>
        </button>
      </div>
      <span className={styles.count} data-fp-filter-count={unless(COUNT, count) ?? ""} />
      {none}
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
}

/** What a filter says when nothing matches, for one in a head: it goes after the list. */
export function FilterNone({
  things,
  message = `No ${things} match “{term}”.`,
  clearLabel = "Clear the search",
  className,
  ...rest
}: FilterNoneProps) {
  const [before, after] = message.split("{term}");
  return (
    <p {...rest} className={cx(styles.none, className)} data-fp-filter-none="" hidden>
      {before}
      {after !== undefined && <span data-fp-filter-term="" />}
      {after}{" "}
      <Button variant="underline" data-fp-filter-clear="">
        {clearLabel}
      </Button>
    </p>
  );
}
