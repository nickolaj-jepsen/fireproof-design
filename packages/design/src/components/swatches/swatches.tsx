import type { ComponentProps, CSSProperties } from "react";
import { cx } from "../../lib.ts";
import styles from "./swatches.module.css";

export interface SwatchesProps extends Omit<
  ComponentProps<"span">,
  "children" | "role" | "aria-hidden"
> {
  /** Any CSS colors, such as `#CF6A4C` or `var(--fp-accent)`. */
  colors: readonly string[];
  /** What it shows, where no words beside it say so. Without it, a screen reader skips the colors. */
  "aria-label"?: string;
}

/** A few colors side by side. */
export function Swatches({ colors, className, ...rest }: SwatchesProps) {
  const named = rest["aria-label"] || rest["aria-labelledby"];
  return (
    <span
      {...rest}
      {...(named ? { role: "img" } : { "aria-hidden": true })}
      className={cx(styles.root, className)}
    >
      {colors.map((color, i) => (
        <span
          key={i}
          className={styles.color}
          style={{ "--fp-swatches-color": color } as CSSProperties}
        />
      ))}
    </span>
  );
}
