import type { Theme } from "./index.js";
export type ThemeMode = Theme | "auto";
export interface AccentColors { accent:string; onAccent:string; hover?:string; pressed?:string }
export interface ProjectAccent { light:AccentColors; dark:AccentColors }
export interface ThemeOptions { mode?:ThemeMode; accent?:ProjectAccent }
export const safirTheme: Readonly<Record<Theme,Readonly<Record<string,string>>>>;
export function contrastRatio(a:string,b:string):number;
export function themeAttrs(options?:ThemeOptions):{
  "data-kr-theme":ThemeMode;
  "data-kr-project-accent"?:"true";
  style?:Record<string,string>;
};
export function applyTheme(element:HTMLElement,options?:ThemeOptions):()=>void;
