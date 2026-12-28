import { Code, Link, Tab, Tabs } from "@fireproofed/design/react";
import type { CSSProperties } from "react";
import { idOf, withImports } from "../lib/content.ts";
import { highlight } from "../lib/markdown.ts";
import { alone, type Drawn, Stage } from "./Stage.tsx";

/** The start of a listing shows this many lines, or else enough of what comes after the imports. */
const START = 12;
const AFTER_IMPORTS = 6;
/** Hiding fewer lines than this isn't worth a button. */
const REST = 5;

const Source = ({
  id,
  name,
  label,
  lang,
  text,
}: {
  id: string;
  name: string;
  label: string;
  lang: string;
  text: string;
}) => {
  const lines = text.split("\n");
  const markup = lines.findIndex((line) => line.startsWith("<"));
  const start = Math.max(START, markup + AFTER_IMPORTS);
  return (
    <div className="docs-source" style={{ "--docs-lines": start } as CSSProperties}>
      <Code
        id={id}
        name={name}
        aria-label={label}
        copy
        copyLabel={`Copy ${label}`}
        code={text}
        lang={lang}
        highlight={highlight}
      />
      {lines.length >= start + REST && (
        <button
          type="button"
          className="docs-more"
          aria-expanded="false"
          aria-controls={id}
          data-fp-script=""
        >
          <span className="fp-icon" data-icon="chevron-down" />
          <span>{`Show all ${lines.length} lines`}</span>
          <span>Show fewer lines</span>
        </button>
      )}
    </div>
  );
};

interface Shown extends Drawn {
  about?: string | undefined;
  astro: string;
  react: string;
}

/**
 * One example, with the source of each version under it. `about` is already HTML. The page holds which version shows, so
 * that it is the same one in all of them.
 */
export function Example({ component, example }: { component: string; example: Shown }) {
  const id = `example-${idOf(example.name)}`;
  const sources = [
    { key: "html", label: "HTML", file: "html", lang: "html", text: example.html },
    { key: "astro", label: "Astro", file: "astro", lang: "astro", text: example.astro },
    { key: "react", label: "React", file: "tsx", lang: "tsx", text: withImports(example.react) },
  ];
  return (
    <div className="docs-example" id={id}>
      <div className="docs-example-head">
        <h3>
          <a className="docs-anchor" href={`#${id}`}>
            {example.name}
          </a>
        </h3>
        {example.frame?.["data-place"] === "window" && (
          <Link href={alone(component, example.name)} data-docs-alone="">
            Open by itself
            <span className="fp-visually-hidden">{`: ${example.name}`}</span>
          </Link>
        )}
      </div>
      {example.about && <p dangerouslySetInnerHTML={{ __html: example.about }} />}
      <Stage component={component} example={example} />
      <Tabs
        aria-label={`Source of ${example.name}`}
        variant="underline"
        value={`${id}-html`}
        onValueChange={() => {}}
      >
        {sources.map(({ key, label, file, lang, text }) => (
          <Tab key={key} id={`${id}-${key}`} label={label} level={4}>
            <Source
              id={`${id}-${key}-code`}
              name={`${component}.${file}`}
              label={`${example.name}, ${label}`}
              lang={lang}
              text={text}
            />
          </Tab>
        ))}
      </Tabs>
    </div>
  );
}
