export type IconName = 'overview'|'queue'|'history'|'access'|'settings'|'workspace'|'menu'|'search';
export const iconPaths: Readonly<Record<IconName,string>>;
export const iconNames: readonly IconName[];
export function iconPath(name: string): string | null;
