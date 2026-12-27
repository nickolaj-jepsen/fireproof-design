import type { ComponentProps } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./page.module.css";

export interface PageProps extends ComponentProps<"div"> {
  /** The side the rail is on, where there is room for it. */
  rail?: "start" | "end";
  /** `main` when a title stands above both columns. `PageMain` is then a `div`. */
  as?: "div" | "main";
}

/** What is between the masthead and the footer. */
export function Page({ rail, as: Tag = "div", className, ...rest }: PageProps) {
  return (
    <Tag
      id={Tag === "main" ? "main" : undefined}
      {...rest}
      className={cx(styles.root, className)}
      data-rail={unless("end", rail)}
    />
  );
}

export interface PageMainProps extends ComponentProps<"div"> {
  as?: "main" | "div";
}

/** What the page is about. A `main` gets the id `main`, which is where the masthead's first link goes. */
export function PageMain({ as: Tag = "main", className, ...rest }: PageMainProps) {
  return (
    <Tag
      id={Tag === "main" ? "main" : undefined}
      {...rest}
      className={cx(styles.main, className)}
    />
  );
}

export interface PageRailProps extends ComponentProps<"div"> {
  /** `aside` makes it a landmark, for facts beside a `main`. Give it an `aria-label`. */
  as?: "div" | "aside";
}

/** Beside the main part where there is room. Else it is above or below, as in the markup. */
export function PageRail({ as: Tag = "div", className, ...rest }: PageRailProps) {
  return <Tag {...rest} className={cx(styles.rail, className)} />;
}
