import { type ComponentProps, type CSSProperties, type ReactNode, useId } from "react";
import { type Announced, cx, openerName } from "../../lib.ts";
import { CommandsScript } from "../../scripts/react/commands.tsx";
import { Button } from "../button/button.tsx";
import { Icon } from "../icon/icon.tsx";
import styles from "./popover.module.css";

interface Own extends Omit<ComponentProps<"div">, "id"> {
  /** How the button looks. `underline` in a row, a tile or a table. */
  variant?: "frame" | "primary" | "underline";
  /** How wide it is, as far as the window has the room. 24rem unless set. */
  width?: string;
  /** Whole blocks: text in a `<p>`, a `Command`, a `List`. */
  children: ReactNode;
}
type Opener =
  | {
      /** What the button says. `id` is made up unless set. */
      label: string;
      id?: string;
    }
  | {
      /** What your own button names in `popoverTarget`. */
      id: string;
      label?: undefined;
    };
/** Say what is in it, and of which thing, such as "Install spellfix". The button is called that too. */
export type PopoverProps = Own & Opener & Announced;

/** A button, and the panel with something to read or copy that it opens. */
export function Popover({
  id: given,
  label,
  variant,
  width,
  className,
  style,
  children,
  ...rest
}: PopoverProps) {
  const made = useId();
  const id = given ?? `popover${made}`;
  const own = width ? ({ "--fp-popover-width": width } as CSSProperties) : undefined;
  const panel = (
    <div
      popover="auto"
      suppressHydrationWarning
      role="group"
      {...rest}
      id={id}
      className={cx(styles.root, className)}
      style={own ? { ...own, ...style } : style}
    >
      {children}
      <CommandsScript />
    </div>
  );
  if (label === undefined) return panel;
  return (
    <>
      <Button
        variant={variant}
        popoverTarget={id}
        aria-label={openerName(label, rest["aria-label"])}
      >
        {label} <Icon name="chevron-down" />
      </Button>
      {panel}
    </>
  );
}
