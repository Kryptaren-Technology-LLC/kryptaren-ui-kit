export const gridBreakpoints = Object.freeze({ narrow: '0px', medium: '48rem', wide: '64rem' });
export const gridColumns = Object.freeze({ narrow: 4, medium: 8, wide: 12 });
export function clampGridValue(value, max = 12) { const n = Number(value); return Number.isFinite(n) ? Math.max(1, Math.min(max, Math.round(n))) : undefined; }
