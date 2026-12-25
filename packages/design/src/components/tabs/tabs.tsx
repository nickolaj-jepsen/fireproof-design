import type { ComponentProps, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { type Announced, cx, unless } from "../../lib.ts";
import { Scripts } from "../scripts/scripts.tsx";
import styles from "./tabs.module.css";

type Level = 2 | 3 | 4 | 5;

/** Say what the choice is, such as "Install with". */
export type TabListProps = ComponentProps<"ul"> & Announced;

/** The row of tabs. It comes first in the `Tabs`. */
export function TabList({ className, ...rest }: TabListProps) {
  return (
    <ul suppressHydrationWarning role="list" {...rest} className={cx(styles.list, className)} />
  );
}

export interface TabProps extends Omit<ComponentProps<"a">, "href"> {
  /** The id of the panel it opens. */
  panel: string;
  /** 1 or 2 words. */
  children: ReactNode;
}

/** One tab. */
export function Tab({ panel, className, ...rest }: TabProps) {
  return (
    <li suppressHydrationWarning>
      <a
        suppressHydrationWarning
        {...rest}
        className={cx(styles.tab, className)}
        href={`#${panel}`}
      />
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
    <section suppressHydrationWarning {...rest} className={cx(styles.panel, className)}>
      <Title className={styles.title}>{title}</Title>
      {children}
    </section>
  );
}

export interface TabItem {
  /** The id of the panel. A link to it, or to something in the panel, opens the tab. */
  id: string;
  /** 1 or 2 words. They are on the tab, and the title of the panel where there is no script. */
  label: ReactNode;
  content: ReactNode;
}

interface Own extends Omit<ComponentProps<"div">, "children"> {
  /** `underline` leaves out the hairline, for a small choice inside something else. */
  variant?: "rule" | "underline";
}
type FromItems = {
  /** What the choice is, such as "Install with". */
  "aria-label": string;
  tabs: readonly TabItem[];
  /** The level of the titles in the page. 3 unless set. */
  level?: Level;
  children?: undefined;
};
type FromParts = {
  /** In place of `tabs` and the label: a `TabList` with a `Tab` for each `TabPanel` after it. */
  children: ReactNode;
  "aria-label"?: undefined;
  tabs?: undefined;
  level?: undefined;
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
export type TabsProps = Own & ((FromItems & (InPage | InState)) | (FromParts & InPage));

const isPlain = (event: MouseEvent | KeyboardEvent): boolean =>
  !(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey);

/** One of a few parts at a time. The shared script turns the links and sections into tabs, or your state does. */
export function Tabs({
  "aria-label": label,
  tabs,
  variant,
  level,
  url,
  value,
  onValueChange,
  className,
  children,
  ...rest
}: TabsProps) {
  const held = value !== undefined;
  /** What the script writes otherwise. */
  const tabOf = (id: string) =>
    held && {
      id: `${id}-tab`,
      role: "tab",
      "aria-controls": id,
      "aria-selected": id === value,
      tabIndex: id === value ? 0 : -1,
      onClick: (event: MouseEvent) => {
        if (!isPlain(event)) return;
        event.preventDefault();
        onValueChange?.(id);
      },
    };
  const panelOf = (id: string) =>
    held && { role: "tabpanel", "aria-labelledby": `${id}-tab`, tabIndex: 0, hidden: id !== value };
  return (
    <div
      {...(!held && { "data-fp-tabs": url ? "url" : "" })}
      {...rest}
      className={cx(styles.root, className)}
      data-variant={unless("rule", variant)}
    >
      {!held && <Scripts />}
      {tabs ? (
        <>
          <TabList aria-label={label ?? ""} {...(held && { role: "tablist", onKeyDown: step })}>
            {tabs.map((tab) => (
              <Tab key={tab.id} panel={tab.id} {...tabOf(tab.id)}>
                {tab.label}
              </Tab>
            ))}
          </TabList>
          {tabs.map((tab) => (
            <TabPanel key={tab.id} id={tab.id} title={tab.label} level={level} {...panelOf(tab.id)}>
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

/** The arrow keys, Home and End move between the tabs and open the one they come to. */
function step(event: KeyboardEvent<HTMLUListElement>): void {
  if (!isPlain(event)) return;
  const all = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=tab]")];
  const at = all.indexOf(event.target as HTMLElement);
  const by = event.currentTarget.matches(":dir(rtl)") ? -1 : 1;
  const next = {
    ArrowRight: all.at((at + by) % all.length),
    ArrowLeft: all.at((at - by) % all.length),
    Home: all[0],
    End: all.at(-1),
    " ": all[at],
  }[event.key];
  if (!next) return;
  event.preventDefault();
  next.focus();
  next.click();
}
