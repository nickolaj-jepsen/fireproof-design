import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
import { State } from "../state/state.tsx";
import styles from "./split.module.css";

export interface SplitProps extends ComponentProps<"dl"> {
  /** How wide the numbers are, such as `5ch` for "1,284". `3ch` unless set, which is room for 3 characters. */
  numberWidth?: string;
}

/** How one whole divides into 2 to 5 parts. The largest comes first. */
export function Split({ numberWidth, className, style, ...rest }: SplitProps) {
  const width = numberWidth ? ({ "--fp-split-number": numberWidth } as CSSProperties) : undefined;
  return (
    <dl
      {...rest}
      className={cx(styles.root, className)}
      style={width ? { ...width, ...style } : style}
    />
  );
}

export interface SplitPartProps extends Omit<ComponentProps<"div">, "children"> {
  /** How much it is, in the same unit as the other parts. */
  value: number;
  /** What it is, in 1 to 3 words. */
  label: ReactNode;
  /** The number as it is read: "1,284", "$8.40". The bare number unless set. */
  text?: string;
  /** Gives the part and its name the color and the mark. A part of 0 has none: nothing failed. */
  state?: "failed" | "warning";
  /** The one that the sentence above is about. It is in ink. */
  main?: boolean;
}

export function SplitPart({ value, label, text, state, main, style, ...rest }: SplitPartProps) {
  const shown = value > 0 ? state : undefined;
  const own = { "--fp-split-value": value } as CSSProperties;
  return (
    <div
      {...rest}
      style={{ ...own, ...style }}
      data-state={shown}
      data-main={main ? "" : undefined}
    >
      <dt>{shown ? <State state={shown}>{label}</State> : label}</dt>
      <dd>{text ?? value}</dd>
    </div>
  );
}
