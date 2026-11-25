// Génère le thème Délibéra à partir de tokens/tokens.json :
//  - apps/registry/app/delibera-theme.css  (utilisé par le site de la registry)
//  - l'item "theme" de apps/registry/registry.json (cssVars installés par `add theme`)
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const tokens = JSON.parse(fs.readFileSync(path.join(root, "tokens/tokens.json"), "utf8"));
const [first, ...others] = tokens.color.themes.map((t) => t.id); // light, dark

const light = {};
const dark = {};
const theme = {};

for (const t of tokens.color.tokens) {
  const v = typeof t.value === "string" ? { [first]: t.value } : t.value;
  light[t.name] = v[first];
  if (others[0] && v[others[0]]) dark[t.name] = v[others[0]];
  theme[`color-${t.name}`] = `var(--${t.name})`; // => bg-brand-blue, text-fg-primary, border-border-subtle…
}
for (const t of tokens.shadow?.tokens ?? []) {
  const v = typeof t.value === "string" ? { [first]: t.value } : t.value;
  light[t.name] = v[first];
  if (others[0] && v[others[0]]) dark[t.name] = v[others[0]];
}
for (const fam of ["spacing", "radius"]) {
  for (const t of tokens[fam]?.tokens ?? []) light[t.name] = t.value;
}
light.radius = "0.625rem";
theme["font-sans"] = tokens.type.families.sans;
theme["tracking-display"] = "-0.02em";
theme["tracking-tight"] = "-0.01em";

const block = (sel, obj) =>
  `${sel} {\n${Object.entries(obj).map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n}\n`;

const css =
  `/* ${tokens.name} — généré par scripts/build-theme.mjs depuis tokens/tokens.json. Ne pas éditer à la main. */\n\n` +
  block(":root", light) + "\n" + block(".dark", dark) + "\n" + block("@theme inline", theme);
fs.writeFileSync(path.join(root, "apps/registry/app/delibera-theme.css"), css);

const regPath = path.join(root, "apps/registry/registry.json");
const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
const item = reg.items.find((i) => i.name === "theme");
item.cssVars = { theme, light, dark };
fs.writeFileSync(regPath, JSON.stringify(reg, null, 2) + "\n");

console.log(`Thème généré : ${tokens.color.tokens.length} couleurs, ${Object.keys(light).length} variables.`);
