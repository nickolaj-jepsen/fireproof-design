import type { ComponentProps } from "react";
import { cx } from "../../lib.ts";
import styles from "./stack.module.css";

/** Blocks under each other, where nothing around them sets the space. */
export function Stack({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.root, className)} />;
}
