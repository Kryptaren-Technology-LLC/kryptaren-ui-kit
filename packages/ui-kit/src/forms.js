export function optionValue(option) { return typeof option === 'string' ? option : String(option?.value ?? ''); }
export function optionLabel(option) { return typeof option === 'string' ? option : String(option?.label ?? option?.value ?? ''); }
export function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
