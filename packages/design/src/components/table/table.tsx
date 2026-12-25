import { type ComponentProps, type CSSProperties, type ReactNode, useId } from "react";
import { cx } from "../../lib.ts";
import styles from "./table.module.css";

interface Own extends ComponentProps<"div"> {
  /** How narrow the table gets before it scrolls sideways, such as `40rem`. */
  minWidth?: string;
  /** `thead` and `tbody`. */
  children: ReactNode;
}
export type TableProps = Own &
  (
    | { caption?: undefined; "aria-label": string }
    | {
        caption?: undefined;
        /** The id of a heading that already says it. */ "aria-labelledby": string;
      }
    | { /** What the table shows. */ caption: ReactNode }
  );

/** Things compared by the same few facts. A wide table scrolls inside itself. */
export function Table({ caption, minWidth, className, style, children, ...rest }: TableProps) {
  const made = useId();
  const captionId = `${rest.id ?? `table${made}`}-caption`;
  const width = minWidth ? ({ "--fp-table-min": minWidth } as CSSProperties) : undefined;
  return (
    <div
      role="group"
      tabIndex={0}
      {...rest}
      className={cx(styles.root, className)}
      style={width ? { ...width, ...style } : style}
      {...(caption && { "aria-labelledby": captionId })}
    >
      <table>
        {caption && <caption id={captionId}>{caption}</caption>}
        {children}
      </table>
    </div>
  );
}
