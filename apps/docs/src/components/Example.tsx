import { Code, Tabs } from "@fireproofed/design/react";
import type { Component } from "../lib/content.ts";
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
  <Code name={name} label={label} copy copyLabel={`Copy ${label}`} html={highlight(text, lang)} />
);

export const idOf = (name: string): string =>
  name
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");

/** One example: drawn from its HTML, which is the contract, with the source of both versions under it. */
export function Example({
  component,
  example,
}: {
  component: string;
  example: Component["examples"][number];
}) {
  const id = `example-${idOf(example.name)}`;
  const frame = "frame" in example ? (example.frame as Record<string, string>) : undefined;
  return (
    <div className="docs-example" id={id}>
      <h3>{example.name}</h3>
      {example.about && <p>{example.about}</p>}
      <div
        className="docs-stage"
        data-docs-stage=""
        {...frame}
        dangerouslySetInnerHTML={{ __html: example.html }}
      />
      <Tabs
        label={`Source of ${example.name}`}
        variant="underline"
        level={4}
        tabs={[
          {
            id: `${id}-html`,
            label: "HTML",
            content: (
              <Source
                name={`${component}.html`}
                label={`${example.name}, HTML`}
                lang="html"
                text={example.html}
              />
            ),
          },
          {
            id: `${id}-react`,
            label: "React",
            content: (
              <Source
                name={`${component}.tsx`}
                label={`${example.name}, React`}
                lang="tsx"
                text={example.react}
              />
            ),
          },
        ]}
      />
    </div>
  );
}
