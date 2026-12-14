import { readFileSync as read, writeFileSync as write, readdirSync as list } from "node:fs";
const local = (path) => new URL(path, import.meta.url);
const safir = JSON.parse(read(local("../assets/safir.json"), "utf8"));
const colors = safir.ui;
const vars = (mode) => Object.entries(colors[mode]).map(([key,value])=> `  --kr-${key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase())}: ${value};`).join("\n");
write(local("../src/tokens.css"), `/* Generated from approved Safir palette. */
:where([data-kr-theme="light"], [data-kr-theme="auto"]) {
  color-scheme: light;
${vars("acik")}
}
:where([data-kr-theme="dark"]) {
  color-scheme: dark;
${vars("koyu")}
}
@media (prefers-color-scheme: dark) {
  :where([data-kr-theme="auto"]) {
    color-scheme: dark;
${vars("koyu")}
  }
}
`);
const svg = {};
for (const group of ["logos", "shields"]) {
  for (const name of list(local("../assets/"+group))) {
    if (name.endsWith(".svg")) svg[name] = "data:image/svg+xml;base64,"+read(local("../assets/"+group+"/"+name)).toString("base64");
  }
}
write(local("../src/generated.js"), "// Generated from brand assets; do not edit.\n"+
  "export const images = Object.freeze("+JSON.stringify(svg,null,2)+");\n"+
  "export const tokens = Object.freeze({light:Object.freeze("+JSON.stringify(colors.acik)+"),dark:Object.freeze("+JSON.stringify(colors.koyu)+")});\n");
