import type { ComponentProps, ReactNode } from "react";
import { cx, type LinkElement } from "../../lib.ts";
import { Icon, type IconName } from "../icon/icon.tsx";
import styles from "./action.module.css";

interface Own {
  icon: IconName;
  /** What to know before choosing, such as the size of a file. */
  hint?: ReactNode;
  children: ReactNode;
}
type AsButton = Omit<ComponentProps<"button">, keyof Own> & { href?: undefined; link?: undefined };
type AsLink = Omit<ComponentProps<"a">, keyof Own> & {
  href: string;
  /** Draws the link, such as the one of your router. */
  link?: LinkElement;
};
export type ActionProps = Own & (AsButton | AsLink);

/** The one thing a page is for. A link when it has an `href`, and a button otherwise. */
export function Action({ icon, hint, className, children, link: A = "a", ...rest }: ActionProps) {
  const name = cx(styles.root, className);
  const content = (
    <>
      <Icon name={icon} />
      <span className={styles.label}>{children}</span>
      {hint && <span className={styles.hint}>{hint}</span>}
    </>
  );
  if (rest.href !== undefined) {
    return (
      <A {...rest} className={name}>
        {content}
      </A>
    );
  }
  return (
    <button type="button" {...rest} className={name}>
      {content}
    </button>
  );
}

/** The action with quieter ones beside it. */
export function ActionRow({ className, ...rest }: ComponentProps<"div">) {
  return <div {...rest} className={cx(styles.row, className)} />;
}
