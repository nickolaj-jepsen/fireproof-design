/** Joins class names and leaves out what is not set. */
export const cx = (...names: (string | false | null | undefined)[]): string =>
  names.filter(Boolean).join(" ");

/** An attribute's value, or nothing when it is the default, so the markup stays as short as the HTML docs. */
export const unless = <T>(fallback: T, value: T | undefined): T | undefined =>
  value === fallback ? undefined : value;
