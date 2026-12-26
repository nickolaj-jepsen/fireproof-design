import type { ComponentProps } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./row.module.css";

export interface RowProps extends ComponentProps<"div"> {
  /** `tight` for icons and what they belong to, `wide` for things without a frame, such as states and links. */
  gap?: "tight" | "regular" | "wide";
}

/** Small things side by side. What doesn't fit goes to the next line. */
export function Row({ gap, className, ...rest }: RowProps) {
  return <div {...rest} className={cx(styles.root, className)} data-gap={unless("regular", gap)} />;
}
