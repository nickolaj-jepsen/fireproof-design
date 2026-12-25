import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type SyntheticEvent,
  useId,
} from "react";
import { after, cx } from "../../lib.ts";
import { Button } from "../button/button.tsx";
import { Scripts } from "../scripts/scripts.tsx";
import styles from "./dialog.module.css";

interface Own extends Omit<ComponentProps<"dialog">, "id" | "title" | "open"> {
  title: ReactNode;
  /** The widest it gets. 32rem unless set. */
  width?: string;
  /** What the button that closes it is called. "Close" unless set. */
  closeLabel?: string;
  /** A `DialogBody` and `DialogActions`, or a form around both. */
  children: ReactNode;
}
export type DialogProps = Own &
  (
    | {
        /** Your state says whether it is open. */
        open: boolean;
        /** It has closed: by Escape, by a button, by a form, or by your state. */
        onClose: (event: SyntheticEvent<HTMLDialogElement>) => void;
        id?: string;
      }
    | {
        /** What the button that opens it names in `commandfor`. The title is `<id>-title`. */
        id: string;
        open?: undefined;
      }
  );

/** What had the focus before a dialog opened. */
const before = new WeakMap<HTMLDialogElement, Element | null>();

const FIELD = ":is(input:not([type=hidden]), select, textarea):enabled";

function show(dialog: HTMLDialogElement, open: boolean): void {
  if (open && !dialog.open) {
    // Escape leaves the answer of the last time in some browsers.
    dialog.returnValue = "";
    before.set(dialog, document.activeElement);
    dialog.showModal();
    // React doesn't write `autofocus` on what it draws in the browser. A form then starts in its first field.
    if (!dialog.querySelector("[autofocus]")) dialog.querySelector<HTMLElement>(FIELD)?.focus();
  } else if (!open && dialog.open) dialog.close();
}

/** Asks for something before anything else can go on. */
export function Dialog({
  id: given,
  title,
  width,
  closeLabel = "Close",
  open,
  onClose,
  ref,
  className,
  style,
  children,
  ...rest
}: DialogProps) {
  const made = useId();
  const id = given ?? `dialog${made}`;
  const widest = width ? ({ "--fp-dialog-width": width } as CSSProperties) : undefined;
  return (
    <dialog
      aria-labelledby={`${id}-title`}
      {...rest}
      {...(open !== undefined && { ref: controlled(ref, open) })}
      {...(open === undefined && ref && { ref })}
      // React also tells about a dialog inside this one.
      {...(onClose && {
        onClose: (event) => event.target === event.currentTarget && onClose(event),
      })}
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
      <Scripts />
    </dialog>
  );
}

const controlled = (ref: DialogProps["ref"], open: boolean) => {
  const run = after(ref, (dialog: HTMLDialogElement) => show(dialog, open));
  return (dialog: HTMLDialogElement | null) => {
    const done = run(dialog);
    return () => {
      if (typeof done === "function") done();
      if (!dialog?.open) return;
      queueMicrotask(() => {
        // The page around it is kept, but hidden, as a router can do. It would still block the next one.
        if (dialog.isConnected && !dialog.checkVisibility()) dialog.close();
        // The browser gives the focus back when a dialog closes, and not when it is taken out of the page.
        const to = before.get(dialog);
        if (
          !dialog.isConnected &&
          to instanceof HTMLElement &&
          document.activeElement === document.body
        )
          to.focus();
      });
    };
  };
};

/** What it says or asks. Give it `tabIndex={0}` when it can be longer than the screen. */
export function DialogBody({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.body, className)} />;
}

/** The main action first, then the way out. */
export function DialogActions({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.actions, className)} />;
}
