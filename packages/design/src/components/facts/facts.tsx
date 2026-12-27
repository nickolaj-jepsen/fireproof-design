import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./facts.module.css";

export interface FactsProps extends ComponentProps<"dl"> {
  /** `stack` puts the label over the value, for a rail. `columns` puts a few of those side by side, under a title. */
  layout?: "row" | "stack" | "columns";
  /** How wide the label is beside the value. 10rem unless set. */
  labelWidth?: string;
}

/** What is known about one thing. */
export function Facts({ layout, labelWidth, className, style, ...rest }: FactsProps) {
  const width = labelWidth ? ({ "--fp-facts-label": labelWidth } as CSSProperties) : undefined;
  return (
    <dl
      {...rest}
      className={cx(styles.root, className)}
      data-layout={unless("row", layout)}
      style={width ? { ...width, ...style } : style}
    />
  );
}

export interface FactProps extends ComponentProps<"div"> {
  label: ReactNode;
  /** Set for a value that is typed, counted or copied, such as a version or a date. */
  mono?: boolean;
  /** The value. */
  children: ReactNode;
}

export function Fact({ label, mono, children, ...rest }: FactProps) {
  return (
    <div {...rest}>
      <dt>{label}</dt>
      <dd data-mono={mono ? "" : undefined}>{children}</dd>
    </div>
  );
}
