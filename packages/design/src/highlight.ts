/** Some words of a line that look the same. */
export interface CodeToken {
  content: string;
  /** Any CSS color. A token such as `var(--fp-code-keyword)` is right in both themes. */
  color?: string | undefined;
  bold?: boolean | undefined;
  italic?: boolean | undefined;
}
/** Finds the colors: a list of tokens for each line, or nothing for a language it doesn't know. */
export type Highlight = (
  code: string,
  lang: string,
) => readonly (readonly CodeToken[])[] | undefined;
