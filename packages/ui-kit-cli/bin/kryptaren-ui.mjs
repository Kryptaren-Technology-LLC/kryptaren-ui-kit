#!/usr/bin/env node
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

const version = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version;
const registry = {
  shell: { description: "Nuxt/Vue uygulama kabuğu için KryptarenAppShell sarmalayıcısı", file: "KryptarenShell.vue", content: `<script setup lang="ts">\nimport { KryptarenAppShell } from '@kryptaren/ui-kit/vue'\n\ndefineProps<{ theme?: 'light' | 'dark' | 'auto' }>()\n</script>\n\n<template>\n  <KryptarenAppShell :theme="theme ?? 'dark'">\n    <template #navigation><slot name="navigation" /></template>\n    <template #header><slot name="header" /></template>\n    <slot />\n  </KryptarenAppShell>\n</template>\n` },
  sidebar: { description: "Ortak mobil gezinme ve beş sidebar varyantı için örnek bileşen", file: "KryptarenSidebar.vue", content: `<script setup lang="ts">\nimport { KryptarenSidebar } from '@kryptaren/ui-kit/vue'\nimport type { SidebarGroup } from '@kryptaren/ui-kit/vue'\n\ndefineProps<{ groups: SidebarGroup[]; activePath?: string }>()\n</script>\n\n<template>\n  <KryptarenSidebar :groups="groups" :active-path="activePath ?? ''" variant="headings" />\n</template>\n` },
  theme: { description: "Safir tema ve proje accent sözleşmesi için TypeScript yardımcı dosyası", file: "kryptaren-theme.ts", content: `import { safirTheme, themeAttrs } from '@kryptaren/ui-kit/theme'\n\nexport const kryptarenSafir = safirTheme\nexport const kryptarenTheme = (mode: 'light' | 'dark' | 'auto' = 'auto') =>\n  themeAttrs({ mode })\n` },
  icons: { description: "Yerel KryptarenIcon girişini kullanan Vue bileşeni", file: "KryptarenIcon.vue", content: `<script setup lang="ts">\nimport { KryptarenIcon } from '@kryptaren/ui-kit/vue'\n\ndefineProps<{ name: string; size?: number; label?: string }>()\n</script>\n\n<template>\n  <KryptarenIcon v-bind="$props" />\n</template>\n` },
  shields: { description: "KryptarenShield için erişilebilir Vue bileşeni", file: "KryptarenShield.vue", content: `<script setup lang="ts">\nimport { KryptarenShield } from '@kryptaren/ui-kit/vue'\n</script>\n\n<template>\n  <KryptarenShield v-bind="$attrs" />\n</template>\n` },
  nuxt: { description: "Nuxt 3 global CSS ve uygulama kabuğu yönergesi", file: "KRYPTAREN-NUXT.md", content: "# Kryptaren + Nuxt 3\n\nAdd `css: ['@kryptaren/ui-kit/styles.css']` to `nuxt.config.ts` and import Vue components from `@kryptaren/ui-kit/vue`.\n" },
  vue: { description: "Vue 3 / Vite global CSS ve uygulama kabuğu yönergesi", file: "KRYPTAREN-VUE.md", content: "# Kryptaren + Vue 3\n\nImport `@kryptaren/ui-kit/styles.css` once from `main.ts`, then use `@kryptaren/ui-kit/vue`.\n" },
  next: { description: "Next.js App Router ve Pages Router yönergesi", file: "KRYPTAREN-NEXT.md", content: "# Kryptaren + Next.js\n\nImport `@kryptaren/ui-kit/styles.css` from `app/layout.tsx` or `pages/_app.tsx`; use `@kryptaren/ui-kit/react`.\n" }
};

function fail(message) { console.error(`kryptaren-ui: ${message}`); process.exitCode = 1; }
function arg(name, fallback) { const i = process.argv.indexOf(name); if (i < 0) return fallback; const value = process.argv[i + 1]; if (!value || value.startsWith('-')) { fail(`${name} bir değer gerektirir`); return undefined; } return value; }
function has(name) { return process.argv.includes(name); }
function positionals(args) { const skip = new Set(["--dir", "--path"]); const out=[]; for(let i=0;i<args.length;i++){ if(skip.has(args[i])){i++;continue;} if(!args[i].startsWith("-")) out.push(args[i]); } return out; }
function writeSafe(file, content, overwrite) {
  mkdirSync(dirname(file), { recursive: true });
  if (existsSync(file) && !overwrite) return false;
  writeFileSync(file, content, "utf8");
  return true;
}
function usage() {
  console.log(`Kryptaren UI CLI v${version}\n\nKomutlar:\n  init       Nuxt/Vue veya React/Next projesine Kryptaren sözleşmesi ekle\n  add        shell, sidebar, theme, icons veya shields adapter'ı ekle\n  search     Yerel adapter kataloğunda ara\n  doctor     Proje ve paket girişlerini doğrula\n\nSeçenekler:\n  --dir <path>       Proje dizini (varsayılan: .)\n  --path <path>      Adapter hedef dizini (varsayılan: components/kryptaren)\n  --overwrite        Var olan dosyaları açıkça değiştir`);
}
function init(dir) {
  if (!dir) return;
  const root = resolve(dir);
  if (!existsSync(root) || !statSync(root).isDirectory()) { fail(`proje dizini bulunamadı: ${root}`); return; }
  const nuxt = existsSync(join(root, "nuxt.config.ts")) || existsSync(join(root, "nuxt.config.js")) || existsSync(join(root, "nuxt.config.mjs"));
  const next = existsSync(join(root, "next.config.js")) || existsSync(join(root, "next.config.mjs")) || existsSync(join(root, "next.config.ts"));
  const vite = existsSync(join(root, "vite.config.ts")) || existsSync(join(root, "vite.config.js"));
  const framework = nuxt ? "nuxt" : next ? "next" : vite ? "vite" : "unknown";
  const config = { version: 1, framework, package: "@kryptaren/ui-kit", style: "@kryptaren/ui-kit/styles.css", adapterPath: "components/kryptaren" };
  const configFile = join(root, "kryptaren.config.json");
  if (!writeSafe(configFile, JSON.stringify(config, null, 2) + "\n", has("--overwrite"))) { fail(`${configFile} zaten var; değiştirmek için --overwrite kullanın`); return; }
  console.log(`Hazırlandı: ${configFile}\nFramework: ${framework}\nSonraki adım: kryptaren-ui add shell sidebar theme --dir ${dir}`);
}
function add(names, dir) {
  if (!dir) return;
  const root = resolve(dir), configFile = join(root, "kryptaren.config.json");
  if (!existsSync(configFile)) { fail("kryptaren.config.json bulunamadı; önce init çalıştırın"); return; }
  let config; try { config = JSON.parse(readFileSync(configFile, "utf8")); } catch { fail("kryptaren.config.json geçersiz"); return; }
  const invalid = names.filter(name => !registry[name]);
  if (invalid.length) { fail(`bilinmeyen adapter: ${invalid.join(", ")}`); return; }
  const framework = config.framework === "next" ? "next" : "vue";
  const out = resolve(dir, arg("--path", config.adapterPath || "components/kryptaren"));
  const items = names.map(name => framework === "next" ? nextAdapter(name) : registry[name]);
  const targets = items.map(item => join(out, item.file));
  if (!has("--overwrite")) {
    const existing = targets.filter(existsSync);
    if (existing.length) { existing.forEach(file => console.log(`Atlandı: ${file} (zaten var)`)); }
  }
  for (const [index, item] of items.entries()) {
    const file = targets[index];
    console.log(writeSafe(file, item.content, has("--overwrite")) ? `Eklendi: ${file}` : `Atlandı: ${file} (zaten var)`);
  }
}
function nextAdapter(name) {
  const base = registry[name];
  if (!base) return base;
  if (!["shell", "sidebar", "icons", "shields"].includes(name)) return base;
  const file = name === "shell" ? "KryptarenShell.tsx" : name === "sidebar" ? "KryptarenSidebar.tsx" : name === "icons" ? "KryptarenIcon.tsx" : "KryptarenShield.tsx";
  const content = name === "shell" ? `import type { ReactNode } from 'react'\nimport { DataViewShell } from '@kryptaren/ui-kit/react'\n\nexport function KryptarenShell({ children, title = 'Kryptaren' }: { children: ReactNode; title?: string }) {\n  return <DataViewShell title={title} state="ready">{children}</DataViewShell>\n}\n` : name === "sidebar" ? `import { GlobalSearch } from '@kryptaren/ui-kit/react'\n\nexport function KryptarenSidebarAdapter({ items = [] }: { items?: Array<{ label: string; href: string }> }) {\n  return <aside aria-label="Kryptaren navigation"><GlobalSearch providers={[{ id: 'navigation', label: 'Navigation', items }]} /></aside>\n}\n` : name === "icons" ? `import { Icon } from '@kryptaren/ui-kit/react'\n\nexport function KryptarenIcon(props: Record<string, unknown>) {\n  return <Icon {...props} />\n}\n` : `import { Shield } from '@kryptaren/ui-kit/react'\n\nexport function KryptarenShield(props: Record<string, unknown>) {\n  return <Shield {...props} />\n}\n`;
  return { ...base, file, content };
}
function search(query) {
  const q = query.toLowerCase();
  Object.entries(registry).filter(([name, item]) => `${name} ${item.description}`.toLowerCase().includes(q)).forEach(([name, item]) => console.log(`${name}\n  ${item.description}`));
}
function doctor(dir) {
  const root = resolve(dir), config = join(root, "kryptaren.config.json");
  if (!existsSync(config)) { fail("kryptaren.config.json bulunamadı; önce init çalıştırın"); return; }
  const data = JSON.parse(readFileSync(config, "utf8"));
  console.log(`Kryptaren yapılandırması geçerli: ${data.framework}\nStil girişi: ${data.style}\nAdapter yolu: ${data.adapterPath}`);
}

const [command, ...rest] = process.argv.slice(2);
if (!command || command === "--help" || command === "-h") usage();
else if (command === "--version") console.log(version);
else if (command === "init") init(arg("--dir", "."));
else if (command === "add") add(positionals(rest), arg("--dir", "."));
else if (command === "search") search(positionals(rest)[0] ?? "");
else if (command === "doctor") doctor(arg("--dir", "."));
else { fail(`bilinmeyen komut: ${command}`); usage(); }
