import type { ComponentProps, CSSProperties } from "react";
import type { IconName } from "../../icons.ts";
import { cx } from "../../lib.ts";
import styles from "./icon.module.css";

export type { IconName };
export interface IconProps extends Omit<ComponentProps<"span">, "children"> {
  name: IconName;
  /** How large it is, such as `1.5rem`. As large as the ones in buttons unless set. */
  size?: string;
}

/** A drawing beside a word. It says nothing to a screen reader, so the word has to be there. */
export function Icon({ name, size, className, style, ...rest }: IconProps) {
  const own = size ? ({ "--fp-icon": size } as CSSProperties) : undefined;
  return (
    <span
      {...rest}
      className={cx(styles.root, className)}
      style={own ? { ...own, ...style } : style}
      data-icon={name}
    />
  );
}
