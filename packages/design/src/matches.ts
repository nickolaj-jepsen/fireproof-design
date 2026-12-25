/** Letters that do not come apart into a plain letter and an accent. */
const LETTERS: Record<string, string> = { æ: "ae", ø: "o", œ: "oe", ß: "ss" };

const fold = (text: string): string =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[æøœß]/g, (letter) => LETTERS[letter] ?? letter);

/** Whether a text has every word of a search in it, in any order, whatever the case and the accents. */
export function matches(search: string, ...texts: (string | undefined)[]): boolean {
  const text = fold(texts.join(" "));
  return fold(search)
    .split(/\s+/)
    .every((word) => text.includes(word));
}
