import type { ComponentProps, ReactNode } from "react";
import { cx, unless } from "../../lib.ts";
import styles from "./tabs.module.css";

type Level = 2 | 3 | 4 | 5;

export interface TabListProps extends ComponentProps<"ul"> {
  /** What the choice is, such as "Install with". A screen reader says it, and it is not shown. */
  label: string;
}

/** The row of tabs. It comes first in the `Tabs`. */
export function TabList({ label, className, ...rest }: TabListProps) {
  return <ul role="list" aria-label={label} {...rest} className={cx(styles.list, className)} />;
}

export interface TabProps extends Omit<ComponentProps<"a">, "href"> {
  /** The id of the panel it opens. */
  panel: string;
  /** One or two words. */
  children: ReactNode;
}

/** One tab. */
export function Tab({ panel, className, ...rest }: TabProps) {
  return (
    <li>
      <a {...rest} className={cx(styles.tab, className)} href={`#${panel}`} />
    </li>
  );
}

export interface TabPanelProps extends Omit<ComponentProps<"section">, "title"> {
  /** A link to it, or to something in the panel, opens the tab. */
  id: string;
  /** The words of the tab. They show where there is no script. */
  title: ReactNode;
  /** The level of the title in the page. 3 unless set. */
  level?: Level;
}

/** What one tab shows. */
export function TabPanel({ title, level = 3, className, children, ...rest }: TabPanelProps) {
  const Title = `h${level}` as const;
  return (
    <section {...rest} className={cx(styles.panel, className)}>
      <Title className={styles.title}>{title}</Title>
      {children}
    </section>
  );
}

export interface TabItem {
  /** The id of the panel. A link to it, or to something in the panel, opens the tab. */
  id: string;
  /** One or two words. They are on the tab, and the title of the panel where there is no script. */
  label: ReactNode;
  content: ReactNode;
}

interface Own extends Omit<ComponentProps<"div">, "children"> {
  /** `underline` leaves out the hairline, for a small choice inside something else. */
  variant?: "rule" | "underline";
  /** Keeps the chosen tab in the address, so that it can be shared and is still open after a reload. */
  url?: boolean;
}
type FromItems = {
  /** What the choice is, such as "Install with". A screen reader says it, and it is not shown. */
  label: string;
  /** The first one is open. */
  tabs: readonly TabItem[];
  /** The level of the titles in the page. 3 unless set. */
  level?: Level;
  children?: undefined;
};
type FromParts = {
  /** In place of `label` and `tabs`: a `TabList` with a `Tab` for each `TabPanel` after it. */
  children: ReactNode;
  label?: undefined;
  tabs?: undefined;
  level?: undefined;
};
export type TabsProps = Own & (FromItems | FromParts);

/** One of a few parts at a time. The shared script turns the links and sections into tabs. */
export function Tabs({
  label,
  tabs,
  variant,
  level,
  url,
  className,
  children,
  ...rest
}: TabsProps) {
  return (
    <div
      data-fp-tabs={url ? "url" : ""}
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("rule", variant)}
    >
      {tabs ? (
        <>
          <TabList label={label}>
            {tabs.map((tab) => (
              <Tab key={tab.id} panel={tab.id}>
                {tab.label}
              </Tab>
            ))}
          </TabList>
          {tabs.map((tab) => (
            <TabPanel key={tab.id} id={tab.id} title={tab.label} level={level}>
              {tab.content}
            </TabPanel>
          ))}
        </>
      ) : (
        children
      )}
    </div>
  );
}
