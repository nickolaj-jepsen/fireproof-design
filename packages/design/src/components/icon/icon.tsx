import type { ComponentProps } from "react";
import type { IconName } from "../../icons.ts";
import { cx } from "../../lib.ts";
import styles from "./icon.module.css";

export type { IconName };
export interface IconProps extends Omit<ComponentProps<"span">, "children"> {
  name: IconName;
}

/** A drawing beside a word. It says nothing to a screen reader, so the word has to be there. */
export function Icon({ name, className, ...rest }: IconProps) {
  return <span {...rest} className={cx(styles.root, className)} data-icon={name} />;
}
