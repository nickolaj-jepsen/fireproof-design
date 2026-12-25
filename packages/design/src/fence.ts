/** What a block of code in a text becomes. Shared by the React components for Markdown and the rehype plugin. */
export interface MarkdownWords {
  /** On the button of a block of code, with the name of the block after it for a screen reader. */
  copy: string;
  /** What that button says after. */
  copied: string;
  /** What a screen reader calls code without a name. */
  code: string;
  /** What a screen reader calls a table. */
  table: string;
  /** What a screen reader says after a link to another site. */
  external: string;
}
export const WORDS: MarkdownWords = {
  copy: "Copy",
  copied: "Copied",
  code: "Code",
  table: "Table",
  external: "external site",
};

const SHELL = new Set(["bash", "console", "sh", "shell", "shellsession", "zsh"]);
/** Languages that only say that there is none. */
const PLAIN = new Set(["output", "plain", "plaintext", "text", "txt"]);

export type Fence =
  | { command: string; code?: undefined }
  | { command?: undefined; code: string; lang?: string; name?: string };

/** One line for a shell is a command. The rest is code, with a head when it has a name or a language. */
export function fence(text: string, language = "", meta = ""): Fence {
  const code = text.replace(/\n$/, "");
  const lang = PLAIN.has(language) ? undefined : language || undefined;
  const command = lang && SHELL.has(lang) && !code.includes("\n") && code.replace(/^\$ /, "");
  const name = /\btitle="([^"]+)"/.exec(meta)?.[1] ?? lang;
  return command ? { command } : { code, lang, name };
}

/** Whether a link leaves the site, as far as its address can say. */
export const leaves = (href: string): boolean => /^https?:/.test(href);
