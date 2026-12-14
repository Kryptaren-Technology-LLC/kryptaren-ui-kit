// Kryptaren Sidebar, hand-drawn paths shared across frameworks. No webfont or CDN.
export const iconPaths = Object.freeze({
  overview:"M4 6.5 6.5 4H20v7H4zM4 14h7v6H4zM14 14h6v6h-6z",
  queue:"M4 4.5h13l3 3V20H4zM8 9H6.8M8 12.5H6.8M8 16H6.8M11 9h5.5M11 12.5h5.5M11 16h4",
  history:"M5 4.5h14v15H5zM8 8.5h8M8 12h3l1.5 2 2-2h2M8 16h3",
  access:"m12 3.5-7 3v5.2c0 4.1 2.7 7.1 7 8.8 4.3-1.7 7-4.7 7-8.8V6.5zM9 12.5l2 2 4-4",
  settings:"M4.5 6h15M4.5 12h15M4.5 18h15M9 4v4M15.5 10v4M8 16v4",
  workspace:"M5 4h12l2 2v12H5zM8 7h8v3H8zM8 13h3v2H8zM13 13h3v2h-3z",
  menu:"M4.5 6.5h15M4.5 12h10M4.5 17.5h15",
  search:"M9.8 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2ZM14 14l5 5"
});
export const iconNames = Object.freeze(Object.keys(iconPaths));
export function iconPath(name) { return Object.hasOwn(iconPaths, name) ? iconPaths[name] : null; }
