import { idOf } from "../lib/content.ts";
import { url } from "../lib/markdown.ts";

export interface Drawn {
  name: string;
  /** Attributes for the stage. */
  frame?: Record<string, string | undefined>;
  html: string;
}

const NO_SCRIPT = "<noscript>This needs script.</noscript>";

/** The page that an example has to itself. */
export const alone = (component: string, example: string): string =>
  url(`/components/${component}/${idOf(example)}/`);

/** Where an example is drawn, from its HTML, which is the contract. */
export function Stage({ component, example }: { component: string; example: Drawn }) {
  // Its outer element is hidden without script, which would leave an empty frame.
  const needsScript = /^<[^>]*\sdata-fp-script/.test(example.html);
  const own = Object.keys(example.frame ?? {}).map((name) => name.replace("data-", ""));
  return (
    <div
      className="docs-stage"
      data-docs-stage={alone(component, example.name)}
      data-docs-own={own.join(" ") || undefined}
      {...example.frame}
    >
      <div
        className="docs-drawn"
        dangerouslySetInnerHTML={{ __html: example.html + (needsScript ? NO_SCRIPT : "") }}
      />
    </div>
  );
}
