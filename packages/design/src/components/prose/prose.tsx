import type { ComponentProps } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./prose.module.css";

export interface ProseProps extends ComponentProps<"div"> {
  /** `small` for text in a panel or an app. */
  size?: "regular" | "small";
  /** `article` for a text that stands on its own, such as a post. */
  as?: "div" | "article";
}

/** Running text. Everything plain inside is styled, and every component inside keeps its own look. */
export function Prose({ size, as: Tag = "div", className, ...rest }: ProseProps) {
  return (
    <Tag {...rest} className={cx(styles.root, className)} data-size={unless("regular", size)} />
  );
}
