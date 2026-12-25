import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./panels.module.css";

export interface PanelsProps extends ComponentProps<"div"> {
  /** `main` when the panels are all that the page is about. It then has the id `main`. */
  as?: "div" | "main";
  /** `sidebar` puts the first panel beside the second, `grid` gives equal columns, `stack` is one column. */
  layout?: "stack" | "sidebar" | "grid";
  /** The panels fill the window and each scrolls on its own, like an app. */
  fill?: boolean;
  /** How wide the first panel is in `sidebar`. 13rem unless set. */
  side?: string;
  /** The least a column takes in `grid`. 20rem unless set. */
  column?: string;
  /** How tall the area is with `fill`. The window unless set, so take off what is above it. */
  height?: string;
}

/** The parts of a page or an app, on panels of their own. */
export function Panels({
  as: Tag = "div",
  layout,
  fill,
  side,
  column,
  height,
  className,
  style,
  ...rest
}: PanelsProps) {
  const sizes = {
    "--fp-panels-side": side,
    "--fp-panels-column": column,
    "--fp-panels-height": height,
    ...style,
  } as CSSProperties;
  return (
    <Tag
      id={Tag === "main" ? "main" : undefined}
      data-surface="panels"
      {...rest}
      className={cx(styles.root, className)}
      style={sizes}
      data-layout={unless("stack", layout)}
      data-fill={fill ? "" : undefined}
    />
  );
}

export interface PanelProps extends Omit<ComponentProps<"div">, "title"> {
  /** `aside` for what goes with another panel, and `div` around a `Nav`, which is a landmark of its own. */
  as?: "section" | "aside" | "div";
  title?: ReactNode;
  /** The level of the title in the page. 2 unless set. */
  level?: 1 | 2 | 3 | 4;
  /** Buttons and links for the whole panel, beside the title. */
  actions?: ReactNode;
  /** What is in it reaches the edges of the panel, such as a picture. */
  flush?: boolean;
  /** `all` takes the whole width in a sidebar layout or a grid. */
  span?: "all";
  /** Attributes for the body. One that scrolls and holds only text needs `tabIndex`, a role and a name. */
  bodyProps?: ComponentProps<"div">;
}

/** One part of the page, with a title when it needs one. */
export function Panel({
  as: Tag = "section",
  title,
  level = 2,
  actions,
  flush,
  span,
  bodyProps,
  className,
  children,
  ...rest
}: PanelProps) {
  const Title = `h${level}` as const;
  return (
    <Tag {...rest} className={cx(styles.panel, className)} data-span={span}>
      {(title || actions) && (
        <header className={styles.head}>
          {title && <Title className={styles.title}>{title}</Title>}
          {actions}
        </header>
      )}
      <div
        {...bodyProps}
        className={cx(styles.body, bodyProps?.className)}
        data-flush={flush ? "" : undefined}
      >
        {children}
      </div>
    </Tag>
  );
}
