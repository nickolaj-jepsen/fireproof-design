import type { ComponentProps, ReactNode, RefCallback } from "react";
import { type Announced, cx, unless } from "../../lib.ts";
import { TabsScript } from "../../scripts/react/tabs.tsx";
import styles from "./tabs.module.css";

type Level = 2 | 3 | 4 | 5;

export interface TabProps extends Omit<ComponentProps<"section">, "title"> {
  /** A link to it, or to something in the panel, opens the tab. */
  id: string;
  /** 1 or 2 words. They are on the tab, and the title of the panel where there is no script. */
  label: ReactNode;
  /** The level of the title in the page. 3 unless set. */
  level?: Level;
}

/** One tab and what it shows. */
export function Tab({ label, level = 3, className, children, ...rest }: TabProps) {
  const Title = `h${level}` as const;
  return (
    <section suppressHydrationWarning {...rest} className={cx(styles.panel, className)}>
      <Title className={styles.title}>{label}</Title>
      {children}
    </section>
  );
}

type Own = Omit<ComponentProps<"div">, "children"> &
  Announced & {
    /** `underline` leaves out the hairline, for a small choice inside something else. */
    variant?: "rule" | "underline";
    children: ReactNode;
  };
/** The first one is open, and the shared script opens the others. */
interface InPage {
  /** Keeps the chosen tab in the address, so that it can be shared and is still open after a reload. */
  url?: boolean;
  value?: undefined;
  onValueChange?: undefined;
}
interface InState {
  /** The id of the open one, when your state holds it. */
  value: string;
  onValueChange: (id: string) => void;
  url?: undefined;
}
export type TabsProps = Own & (InPage | InState);

const EMPTY = { __html: "" };

const listen =
  (onValueChange: (id: string) => void): RefCallback<HTMLDivElement> =>
  (root) => {
    if (!root) return undefined;
    root.dispatchEvent(new Event("fp-sync", { bubbles: true }));
    const onTab = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "string")
        onValueChange(event.detail);
    };
    root.addEventListener("fp-tab", onTab);
    return () => root.removeEventListener("fp-tab", onTab);
  };

/** One of a few parts at a time. Put `Tab`s inside. */
export function Tabs({
  variant,
  url,
  value,
  onValueChange,
  className,
  children,
  ...rest
}: TabsProps) {
  return (
    <div
      role="group"
      {...rest}
      {...(onValueChange && { ref: listen(onValueChange) })}
      className={cx(styles.root, className)}
      data-variant={unless("rule", variant)}
      data-fp-tabs={url ? "url" : ""}
      data-fp-value={value}
    >
      <div className={styles.list} suppressHydrationWarning dangerouslySetInnerHTML={EMPTY} />
      {children}
      <TabsScript />
    </div>
  );
}
