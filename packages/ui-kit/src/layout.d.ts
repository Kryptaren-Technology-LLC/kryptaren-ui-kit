export const gridBreakpoints: Readonly<{narrow: string; medium: string; wide: string}>;
export const gridColumns: Readonly<{narrow: number; medium: number; wide: number}>;
export function clampGridValue(value: unknown, max?: number): number | undefined;
