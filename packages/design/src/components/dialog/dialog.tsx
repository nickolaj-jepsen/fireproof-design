import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cx } from "../../lib.ts";
import { Button } from "../button/button.tsx";
import styles from "./dialog.module.css";

export interface DialogProps extends Omit<ComponentProps<"dialog">, "id" | "title"> {
  /** What the button that opens it names in `commandfor`. The title is `<id>-title`. */
  id: string;
  title: ReactNode;
  /** The widest it gets. 32rem unless set. */
  width?: string;
  /** What the button that closes it is called. "Close" unless set. */
  closeLabel?: string;
  /** A `DialogBody` and `DialogActions`, or a form around both. */
  children: ReactNode;
}

/** Asks for something before anything else can go on. A button with `command="show-modal"` opens it. */
export function Dialog({
  id,
  title,
  width,
  closeLabel = "Close",
  className,
  style,
  children,
  ...rest
}: DialogProps) {
  const widest = width ? ({ "--fp-dialog-width": width } as CSSProperties) : undefined;
  return (
    <dialog
      aria-labelledby={`${id}-title`}
      {...rest}
      id={id}
      className={cx(styles.root, className)}
      style={widest ? { ...widest, ...style } : style}
    >
      <div className={styles.head}>
        <h2 className={styles.title} id={`${id}-title`}>
          {title}
        </h2>
        <Button variant="icon" icon="close" title={closeLabel} command="close" commandfor={id}>
          {closeLabel}
        </Button>
      </div>
      {children}
    </dialog>
  );
}

/** What it says or asks. Give it `tabIndex={0}` when it can be longer than the screen. */
export function DialogBody({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.body, className)} />;
}

/** The main action first, then the way out. */
export function DialogActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.actions, className)} />;
}
