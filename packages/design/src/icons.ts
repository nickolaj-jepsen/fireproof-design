/**
 * The icon set: a 16px grid, a 1.4px stroke, square ends. The inside of an <svg>, stroked unless a shape
 * says otherwise. Each name says what the icon shows or does, and the build writes a CSS rule and an .svg
 * file for each. The marks at the end stand for a state.
 */
const filled = 'fill="#000" stroke="none"';

export const icons = {
  // Actions
  close: '<path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/>',
  copy: '<path d="M5.5 5.5h8v8h-8z"/><path d="M10.5 5.5v-3h-8v8h3"/>',
  download: '<path d="M8 2.25v8.25M4.75 7.5 8 10.75 11.25 7.5M2.5 11.5v2.25h11V11.5"/>',
  edit: '<path d="M10.75 2.75l2.5 2.5-7.5 7.5H3.25v-2.5zM9 4.5 11.5 7"/>',
  expand: '<path d="M9.5 2.5h4v4M13 3 9.75 6.25M6.5 13.5h-4v-4M3 13l3.25-3.25"/>',
  external: '<path d="M6.5 3.5h-4v10h10v-4M9.5 2.5h4v4M13 3 7.75 8.25"/>',
  filter: '<path d="M2.5 4.25h11M4.75 8h6.5M6.75 11.75h2.5"/>',
  link: '<path d="M6.75 4.75 8.5 3a3.18 3.18 0 0 1 4.5 4.5l-1.75 1.75M9.25 11.25 7.5 13A3.18 3.18 0 0 1 3 8.5l1.75-1.75M6 10l4-4"/>',
  more: `<path ${filled} d="M2.25 7h2v2h-2zM7 7h2v2H7zM11.75 7h2v2h-2z"/>`,
  pause: '<path d="M5.5 3v10M10.5 3v10"/>',
  play: '<path d="M4.5 2.75 13 8l-8.5 5.25z"/>',
  plus: '<path d="M8 2.75v10.5M2.75 8h10.5"/>',
  reset: '<path d="M3.25 6.5a5 5 0 1 1 .85 4.6M3 2.75v3.75h3.75"/>',
  search: '<circle cx="6.75" cy="6.75" r="4.25"/><path d="M10 10l3.5 3.5"/>',
  settings:
    '<path d="M2.5 5h6M12 5h1.5M2.5 11H4M7.5 11h6M8.5 3.25H12v3.5H8.5zM4 9.25h3.5v3.5H4z"/>',
  trash:
    '<path d="M2.5 4.25h11M6 4.25V2.5h4v1.75M4 4.25l.6 9.25h6.8l.6-9.25M6.75 7v3.75M9.25 7v3.75"/>',
  // Directions
  zoom: '<circle cx="6.75" cy="6.75" r="4.25"/><path d="M10 10l3.5 3.5M6.75 4.75v4M4.75 6.75h4"/>',
  "arrow-left": '<path d="M13.25 8H3M6.75 4 2.75 8l4 4"/>',
  "arrow-right": '<path d="M2.75 8H13M9.25 4l4 4-4 4"/>',
  "chevron-down": '<path d="M4.5 6.25 8 9.75l3.5-3.5"/>',
  "chevron-right": '<path d="M6.25 4.5 9.75 8l-3.5 3.5"/>',
  // Things
  cube: '<path d="M8 1.75l5.5 3.1v6.3L8 14.25l-5.5-3.1v-6.3z"/><path stroke-linecap="butt" d="M2.5 4.85 8 8l5.5-3.15M8 8v6.25"/>',
  file: '<path d="M3.5 2h5.75l3.25 3.25V14h-9zM9 2.25V5.5h3.25"/>',
  folder: '<path d="M2.25 3.25H6.5l1.5 2h5.75v7.5H2.25z"/>',
  github:
    '<path fill="#000" stroke="none" d="M8 1.2a6.8 6.8 0 0 0-2.15 13.25c.34.06.46-.15.46-.33v-1.2c-1.89.41-2.29-.8-2.29-.8-.31-.79-.76-1-.76-1-.62-.42.05-.41.05-.41.68.05 1.04.7 1.04.7.61 1.04 1.6.74 1.98.57.06-.44.24-.74.43-.91-1.51-.17-3.1-.75-3.1-3.36 0-.74.27-1.35.7-1.82-.07-.17-.3-.87.07-1.8 0 0 .57-.19 1.87.69a6.5 6.5 0 0 1 3.4 0c1.3-.88 1.87-.7 1.87-.7.37.94.14 1.64.07 1.81.44.47.7 1.08.7 1.82 0 2.62-1.6 3.19-3.11 3.36.25.21.46.62.46 1.26v1.87c0 .18.12.39.47.33A6.8 6.8 0 0 0 8 1.2z"/>',
  terminal: '<path d="M2 2.75h12v10.5H2zM4.75 6 7 8.25 4.75 10.5M8.25 10.5h3"/>',
  // States
  "mark-done": '<path stroke-width="2" d="M2.75 8.5 6.25 12l7-8"/>',
  "mark-failed": '<path stroke-width="2" d="M3.75 3.75l8.5 8.5M12.25 3.75l-8.5 8.5"/>',
  "mark-running": `<path stroke-width="1.8" d="M3 3h10v10H3z"/><path ${filled} d="M3 3h5v10H3z"/>`,
  "mark-waiting": `<path ${filled} d="M2.25 2.25h11.5v11.5H2.25z"/>`,
  "mark-warning": `<path ${filled} d="M8 1.75 14.75 14H1.25z"/>`,
  "mark-queued": '<circle cx="8" cy="8" r="4.25" stroke-width="1.8"/>',
  "mark-on": `<circle ${filled} cx="8" cy="8" r="4.75"/>`,
  "mark-off": '<circle cx="8" cy="8" r="4.25" stroke-width="1.8"/>',
} as const;

export type IconName = keyof typeof icons;

export const iconSvg = (name: IconName): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="1.4" stroke-linecap="square">${icons[name]}</svg>`;

/** The icon as a CSS url(), for a mask. */
export const iconUrl = (name: IconName): string =>
  `url("data:image/svg+xml,${iconSvg(name).replaceAll('"', "'").replaceAll("#", "%23").replaceAll("<", "%3C").replaceAll(">", "%3E")}")`;
