import { Code, Tab, Tabs } from "@fireproofed/design/react";
import { highlight } from "../lib/markdown.ts";

const Source = ({
  name,
  label,
  lang,
  text,
}: {
  name: string;
  label: string;
  lang: string;
  text: string;
}) => (
  <Code
    name={name}
    aria-label={label}
    copy
    copyLabel={`Copy ${label}`}
    code={text}
    lang={lang}
    highlight={highlight}
  />
);

const NO_SCRIPT = "<noscript>This needs script.</noscript>";

export const idOf = (name: string): string =>
  name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");

interface Shown {
  name: string;
  about?: string | undefined;
  /** Attributes for the stage. */
  frame?: Record<string, string | undefined>;
  html: string;
  astro: string;
  react: string;
}

/**
 * One example: drawn from its HTML, which is the contract, with the source of each version under it. `about` is
 * already HTML.
 */
export function Example({ component, example }: { component: string; example: Shown }) {
  const id = `example-${idOf(example.name)}`;
  // Its outer element is hidden without script, which would leave an empty frame.
  const needsScript = /^<[^>]*\sdata-fp-script/.test(example.html);
  return (
    <div className="docs-example" id={id}>
      <h3>{example.name}</h3>
      {example.about && <p dangerouslySetInnerHTML={{ __html: example.about }} />}
      <div
        className="docs-stage"
        data-docs-stage=""
        {...example.frame}
        dangerouslySetInnerHTML={{ __html: example.html + (needsScript ? NO_SCRIPT : "") }}
      />
      <Tabs aria-label={`Source of ${example.name}`} variant="underline">
        <Tab id={`${id}-html`} label="HTML" level={4}>
          <Source
            name={`${component}.html`}
            label={`${example.name}, HTML`}
            lang="html"
            text={example.html}
          />
        </Tab>
        <Tab id={`${id}-astro`} label="Astro" level={4}>
          <Source
            name={`${component}.astro`}
            label={`${example.name}, Astro`}
            lang="astro"
            text={example.astro}
          />
        </Tab>
        <Tab id={`${id}-react`} label="React" level={4}>
          <Source
            name={`${component}.tsx`}
            label={`${example.name}, React`}
            lang="tsx"
            text={example.react}
          />
        </Tab>
      </Tabs>
    </div>
  );
}
