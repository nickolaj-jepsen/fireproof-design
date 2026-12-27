import {
  type ComponentProps,
  type CSSProperties,
  type ReactNode,
  type RefCallback,
  type SyntheticEvent,
  useId,
} from "react";
import { cx } from "../../lib.ts";
import { AsItWas, WhileOpen } from "../../while-open.tsx";
import { Button } from "../button/button.tsx";
import { CommandsScript } from "../../scripts/react/commands.tsx";
import styles from "./dialog.module.css";

interface Own extends Omit<ComponentProps<"dialog">, "id" | "title" | "open"> {
  title: ReactNode;
  /** The main action first, then the way out. */
  actions?: ReactNode;
  /** Lets the keyboard scroll the body when it can be longer than the screen. */
  scroll?: boolean;
  /** Wraps the body and actions in `<form method="dialog">`, or a form with these props. */
  form?: boolean | Omit<ComponentProps<"form">, "children">;
  /** The widest it gets. 32rem unless set. */
  width?: string;
  /** What the button that closes it is called. "Close" unless set. */
  closeLabel?: string;
  /** What it says or asks. */
  children: ReactNode;
}
export type DialogProps = Own &
  (
    | {
        /** Your state says whether it is open. What is inside is only there while it is, so it starts afresh. */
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
/** Closed because the part of the page around it is out of sight, and not by the reader or by your state. */
const hidden = new WeakSet<EventTarget>();

const FIELD = ":is(input:not([type=hidden]), select, textarea):enabled";

function show(dialog: HTMLDialogElement, open: boolean): void {
  if (open && !dialog.open) {
    // Escape leaves the answer of the last time in some browsers.
    dialog.returnValue = "";
    before.set(dialog, document.activeElement);
    dialog.showModal();
    // React doesn't write `autofocus` on what it draws in the browser. A form then starts in its first field.
    if (!dialog.querySelector("[autofocus]")) dialog.querySelector<HTMLElement>(FIELD)?.focus();
  } else if (open && !dialog.matches(":modal")) {
    // Its place in the page has changed. That left it open, but no longer on top of the rest.
    const at = document.activeElement;
    dialog.open = false;
    dialog.showModal();
    if (at instanceof HTMLElement && dialog.contains(at)) at.focus();
  } else if (!open && dialog.open) dialog.close();
}

/** Asks for something before anything else can go on. */
export function Dialog({
  id: given,
  title,
  actions,
  scroll,
  form,
  width,
  closeLabel = "Close",
  open,
  onClose,
  className,
  style,
  children,
  ...rest
}: DialogProps) {
  const made = useId();
  const id = given ?? `dialog${made}`;
  const widest = width ? ({ "--fp-dialog-width": width } as CSSProperties) : undefined;
  const content = (
    <>
      <div className={styles.body} tabIndex={scroll ? 0 : undefined}>
        {children}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </>
  );
  const inside = form ? (
    <form {...(form === true ? { method: "dialog" } : form)}>{content}</form>
  ) : (
    content
  );
  return (
    <dialog
      aria-labelledby={`${id}-title`}
      {...rest}
      // React also tells about a dialog inside this one.
      {...(onClose && {
        onClose: (event) => {
          if (event.target === event.currentTarget && !hidden.delete(event.target)) onClose(event);
        },
      })}
      suppressHydrationWarning
      data-fp-held={open === undefined ? undefined : ""}
      id={id}
      className={cx(styles.root, className)}
      style={widest ? { ...widest, ...style } : style}
    >
      <div {...(open !== undefined && { ref: controlled(open) })} className={styles.head}>
        <h2 className={styles.title} id={`${id}-title`}>
          {open === undefined ? title : <AsItWas open={open}>{title}</AsItWas>}
        </h2>
        <Button variant="icon" icon="close" title={closeLabel} command="close" commandfor={id}>
          {closeLabel}
        </Button>
      </div>
      {open === undefined ? (
        inside
      ) : (
        <WhileOpen open={open} dialog={id}>
          {inside}
        </WhileOpen>
      )}
      <CommandsScript />
    </dialog>
  );
}

/** It is on the head and finds the dialog from there, so that the page's own `ref` stays as it is. */
const controlled =
  (open: boolean): RefCallback<HTMLDivElement> =>
  (head) => {
    const dialog = head?.closest("dialog");
    if (!dialog) return undefined;
    show(dialog, open);
    return () => {
      if (!dialog.open) return;
      queueMicrotask(() => {
        // The page around it is kept, but hidden: a router does that, and React while something is loading. It would
        // still block what is there now. It opens again with the page.
        if (dialog.open && dialog.isConnected && !dialog.checkVisibility()) {
          hidden.add(dialog);
          dialog.close();
        }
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
