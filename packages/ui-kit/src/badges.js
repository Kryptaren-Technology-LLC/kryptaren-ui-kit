import { contrastRatio } from './theme.js';
const hex = /^#[0-9a-f]{6}$/i;
export function validateBadgeColor(value) {
  if (!value || typeof value !== 'object') throw new TypeError('Badge color requires light and dark settings');
  for (const mode of ['light', 'dark']) {
    const item = value[mode];
    if (!item || !hex.test(item.background) || !hex.test(item.foreground)) throw new TypeError('Badge colors must be #RRGGBB');
    if (contrastRatio(item.background, item.foreground) < 4.5) throw new RangeError(`Badge text contrast is too low in ${mode}`);
    if (item.border !== undefined && !hex.test(item.border)) throw new TypeError('Badge border must be #RRGGBB');
  }
  return value;
}
export function badgeStyle(value) {
  const safe = validateBadgeColor(value);
  return {'--kr-badge-light-bg': safe.light.background, '--kr-badge-light-fg': safe.light.foreground, '--kr-badge-light-border': safe.light.border ?? safe.light.background, '--kr-badge-dark-bg': safe.dark.background, '--kr-badge-dark-fg': safe.dark.foreground, '--kr-badge-dark-border': safe.dark.border ?? safe.dark.background};
}
