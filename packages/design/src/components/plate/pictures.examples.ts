/** Small drawings that stand for the pictures in the examples. */
const draw = (width: number, height: number, shapes: string): string =>
  `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'>${shapes}</svg>`.replaceAll(
    "#",
    "%23",
  );
const shape = (fill: string, d: string): string => `<path fill='${fill}' d='${d}'/>`;

export const fog = draw(
  96,
  64,
  shape("#c3cbc9", "M0 0h96v64H0z") +
    shape("#9fb0b2", "M0 30l18-13 14 10 20-16 22 18 22-11v46H0z") +
    shape("#b4c0bf", "M0 35h96v5H0z") +
    shape("#5d777b", "M0 45l26-11 20 9 28-13 22 10v24H0z") +
    shape("#33494f", "M0 53h96v11H0z") +
    shape("#7f969a", "M8 57h30v1H8zM50 60h36v1H50z"),
);
export const roofs = draw(
  96,
  64,
  shape("#8d98a0", "M0 0h96v64H0z") +
    shape("#74574c", "M0 34l16-14 16 14v30H0z") +
    shape("#a65a3f", "M24 42l20-17 20 17v22H24z") +
    shape("#5a4640", "M58 36l19-15 19 15v28H58z") +
    shape("#e0b55a", "M40 46h8v9h-8zM72 42h6v8h-6zM13 40h6v8h-6z") +
    shape("#6b767e", "M8 4h1v10H8zM30 9h1v10h-1zM52 3h1v10h-1zM74 7h1v10h-1zM90 2h1v10h-1z"),
);
export const harbor = draw(
  96,
  64,
  shape("#1d2a44", "M0 0h96v64H0z") +
    shape("#0f1728", "M0 26h14v-6h10v6h16v-9h7v9h18v-5h12v5h19v14H0z") +
    shape("#27395c", "M0 40h96v24H0z") +
    shape("#e2b04a", "M17 23h2v2h-2zM42 20h2v2h-2zM68 24h2v2h-2zM84 30h2v2h-2z") +
    shape("#a9803a", "M17 43h2v9h-2zM42 43h2v13h-2zM68 43h2v8h-2zM84 43h2v6h-2z"),
);
export const dunes = draw(
  96,
  64,
  shape("#a9c4cf", "M0 0h96v64H0z") +
    shape("#e4c98d", "M0 34q22-14 44-3t52-9v42H0z") +
    shape("#cfa95f", "M0 46q30-12 54-1t42-7v26H0z") +
    shape("#a97f43", "M0 58q26-9 50-3t46-5v14H0z"),
);

const COMB =
  "h10l11 16v4a6 6 0 1 0 6 0v-4l11-16h10l11 16v4a6 6 0 1 0 6 0v-4l11-16h10l11 16v4a6 6 0 1 0 6 0v-4l11-16h10v40H";
/** The comb without a background. */
export const combDrawing = draw(140, 60, shape("#b8860b", `M8 10${COMB}8z`));
export const combFront = draw(
  180,
  120,
  shape("#4a4d50", "M0 0h180v120H0z") + shape("#d0a215", `M28 40${COMB}28z`),
);
export const combSide = draw(
  180,
  120,
  shape("#4a4d50", "M0 0h180v120H0z") +
    shape("#d0a215", "M78 40h10v40H78z") +
    shape("#ad8301", "M88 46h22v5H88zM88 69h22v5H88z"),
);
export const combBags = draw(
  180,
  120,
  shape("#4a4d50", "M0 0h180v120H0z") +
    shape("#d0a215", `M28 22${COMB}28z`) +
    shape("#8fb3b8", "M40 58h34v50H40zM78 58h34v44H78z") +
    shape("#b98a7a", "M116 58h34v54h-34z"),
);

/** The same comb from 3 sides, each without a background and with room around it, as a renderer would draw it. */
const part = (shapes: string): string =>
  draw(180, 150, `<g transform='translate(0 15)'>${shapes}</g>`);
const SHADE = "#a9760a";
export const partFront = part(shape("#c9920e", `M28 40${COMB}28z`));
export const partSide = part(
  shape("#c9920e", "M78 40h10v40H78z") + shape(SHADE, "M88 46h22v5H88zM88 69h22v5H88z"),
);
export const partBags = part(
  shape("#c9920e", `M28 22${COMB}28z`) +
    shape("#7d9fa4", "M40 58h34v50H40zM78 58h34v44H78z") +
    shape("#a87a6b", "M116 58h34v54h-34z"),
);
