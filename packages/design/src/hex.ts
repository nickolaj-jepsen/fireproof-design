/** What counts as a hex code, for `pattern`: 3 or 6 digits. A pasted one can lack the # or have space around it. */
export const HEX = String.raw`\s*#?(?:[\da-fA-F]{3}){1,2}\s*`;
const WHOLE = new RegExp(`^${HEX}$`);

/** The code as `#RRGGBB` in capitals, or nothing when it isn't one. */
export function hexOf(code: string | undefined): string | undefined {
  if (!code || !WHOLE.test(code)) return undefined;
  const digits = code.trim().replace("#", "");
  return `#${digits.length === 3 ? digits.replaceAll(/./g, "$&$&") : digits}`.toUpperCase();
}
