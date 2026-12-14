export type Theme = "light" | "dark";
export type LogoKind = "wordmark" | "symbol";
export type ShieldKind = "green" | "warning" | "critical";
export type ShieldMotion = "none" | "spin" | "trace" | "glint";
export interface LogoOptions { kind?: LogoKind; theme?: Theme }
export interface ShieldOptions {
  kind?: ShieldKind;
  theme?: Theme;
  motion?: ShieldMotion;
  /** Seconds per loop. Clamped to 0.3–12. Default 1. */
  duration?: number;
  /** Empty string makes the shield decorative, e.g. next to a text label. */
  label?: string;
  paused?: boolean;
  className?: string;
}
export const tokens: Readonly<Record<Theme, Readonly<Record<string, string>>>>;
export function logoSrc(options?: LogoOptions): string;
export function shieldSrc(options?: Pick<ShieldOptions, "kind" | "theme">): string;
export function observeShield(element: HTMLElement, options?: Pick<ShieldOptions,"paused">): () => void;
export function mountShield(host: HTMLElement, options?: ShieldOptions): {element: HTMLElement; destroy():void};
export interface ShieldNode { tag: string; props: Record<string, unknown>; children: ShieldNode[] }
export function shieldTree(options?: ShieldOptions): ShieldNode;
