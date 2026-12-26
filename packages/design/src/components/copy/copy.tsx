import type { ComponentProps, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import { CopyScript } from "../../scripts/react/copy.tsx";
import styles from "./copy.module.css";

export interface CopyButtonProps extends Omit<ComponentProps<"button">, "value"> {
  /** What to copy. An empty one copies the text of the `data-fp-copy-source` nearest to the button. */
  value: string;
  /** `icon` hides the label, for a row of many. */
  variant?: "underline" | "icon";
  /** What it says for 2 seconds after. */
  done?: ReactNode;
  /** The label. Name the thing when there is more than one button: "Copy bag-comb.stl". */
  children?: ReactNode;
  /** What a screen reader says when the browser doesn't allow it: how else to get the value. */
  failed?: string;
}

/** Copies a value, and says so where it stands. */
export function CopyButton({
  value,
  variant,
  done = "Copied",
  className,
  children = "Copy",
  failed,
  ...rest
}: CopyButtonProps) {
  return (
    <button
      suppressHydrationWarning
      type="button"
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("underline", variant)}
      data-fp-copy={value}
      data-fp-copy-failed={failed}
      data-fp-script=""
    >
      <span className={styles.label}>{children}</span>
      <span className={styles.done} aria-hidden="true">
        {done}
      </span>
      <CopyScript />
    </button>
  );
}
