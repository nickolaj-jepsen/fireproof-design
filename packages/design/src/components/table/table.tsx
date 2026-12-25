import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
import styles from "./table.module.css";

interface Own extends Omit<ComponentProps<"div">, "id"> {
  /** How narrow the table gets before it scrolls sideways, such as `40rem`. */
  min?: string;
  /** `thead` and `tbody`. */
  children: ReactNode;
}
export type TableProps = Own &
  (
    | { id: string; /** What the table shows. */ caption: ReactNode; labelledBy?: undefined }
    | {
        id?: string;
        caption?: undefined;
        /** The id of a heading that already says it. */ labelledBy: string;
      }
  );

/** Things compared by the same few facts. A wide table scrolls inside itself. */
export function Table({
  id,
  caption,
  labelledBy,
  min,
  className,
  style,
  children,
  ...rest
}: TableProps) {
  const width = min ? ({ "--fp-table-min": min } as CSSProperties) : undefined;
  return (
    <div
      role="group"
      tabIndex={0}
      {...rest}
      id={id}
      className={cx(styles.root, className)}
      style={width ? { ...width, ...style } : style}
      aria-labelledby={labelledBy ?? `${id}-caption`}
    >
      <table>
        {caption && <caption id={`${id}-caption`}>{caption}</caption>}
        {children}
      </table>
    </div>
  );
}
