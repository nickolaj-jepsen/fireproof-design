import type { ComponentProps } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./state.module.css";

export interface StateProps extends ComponentProps<"span"> {
  /** Picks the color and the mark. Without it, the state is a plain label. */
  state?: "done" | "failed" | "running" | "waiting" | "warning" | "queued" | "on" | "off";
  /** `mark` in lists, `tag` beside a title, `tint` when state is the main thing to scan for. */
  variant?: "mark" | "tag" | "tint";
}

/** Says how a thing is, in a word. */
export function State({ state, variant, className, ...rest }: StateProps) {
  return (
    <span
      {...rest}
      className={cx(styles.root, className)}
      data-state={state}
      data-variant={unless("mark", variant)}
    />
  );
}
