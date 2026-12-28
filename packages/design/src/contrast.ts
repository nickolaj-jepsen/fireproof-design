const channel = (color: string, at: number): number => {
  const c = Number.parseInt(color.slice(at, at + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
/** How bright a `#RRGGBB` color is, as WCAG 2 counts it: 0 for black, 1 for white. */
export const luminance = (color: string): number =>
  0.2126 * channel(color, 1) + 0.7152 * channel(color, 3) + 0.0722 * channel(color, 5);

/** WCAG 2 contrast ratio of two `#RRGGBB` colors. */
export const contrast = (a: string, b: string): number => {
  const [x, y] = [luminance(a), luminance(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
