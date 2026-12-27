import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { type Announced, cx } from "../../lib.ts";
import { CommandsScript } from "../../scripts/react/commands.tsx";
import styles from "./popover.module.css";

interface Own extends ComponentProps<"div"> {
  /** What the button that opens it names in `popoverTarget`. */
  id: string;
  /** How wide it is, as far as the window has the room. 24rem unless set. */
  width?: string;
  /** Whole blocks: text in a `<p>`, a `Command`, a `List`. */
  children: ReactNode;
}
/** Say what is in it, and of which thing, such as "Install spellfix". */
export type PopoverProps = Own & Announced;

/** Something to read or copy, in a panel under the button of the page that opens it. */
export function Popover({ width, className, style, children, ...rest }: PopoverProps) {
  const own = width ? ({ "--fp-popover-width": width } as CSSProperties) : undefined;
  return (
    <div
      popover="auto"
      role="group"
      {...rest}
      className={cx(styles.root, className)}
      style={own ? { ...own, ...style } : style}
    >
      {children}
      <CommandsScript />
    </div>
  );
}
