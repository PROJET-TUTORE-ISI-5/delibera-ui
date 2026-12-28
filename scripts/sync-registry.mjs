// Régénère apps/registry/registry.json à partir de apps/registry/components/ui/*.tsx :
//  - description = premier commentaire /** … */ du fichier
//  - dependencies = paquets npm importés
//  - registryDependencies = autres composants (@/components/ui/x), lib/with-ref et lib/textes-ui importés
// Les items "theme", "utils", "with-ref" et "textes-ui" sont conservés ; les dépendances sont figées à leur version majeure. Lancé par `pnpm registry:build`.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "apps/registry");
const uiDir = path.join(app, "components/ui");
const regPath = path.join(app, "registry.json");
const reg = JSON.parse(fs.readFileSync(regPath, "utf8"));
// Versions majeures figées d'après apps/registry/package.json (ex. "react-resizable-panels@^3.0.6").
const pkg = JSON.parse(fs.readFileSync(path.join(app, "package.json"), "utf8"));
const versions = { ...pkg.devDependencies, ...pkg.dependencies };
const pin = (dep) => (versions[dep] ? `${dep}@^${versions[dep].replace(/^[~^]/, "")}` : dep);

const keep = reg.items.filter((i) => ["theme", "utils", "with-ref", "textes-ui"].includes(i.name));
if (!keep.find((i) => i.name === "with-ref")) {
  keep.push({
    name: "with-ref",
    type: "registry:lib",
    title: "withRef()",
    description: "Compatibilité React 18 : transmet la ref aux composants écrits « ref en prop ».",
    files: [{ path: "lib/with-ref.ts", type: "registry:lib" }],
  });
}

if (!keep.find((i) => i.name === "textes-ui")) {
  keep.push({
    name: "textes-ui",
    type: "registry:lib",
    title: "Textes des composants",
    description: "Textes des composants en français et en anglais : <TextesUiProvider langue> ou `traduire` pour brancher sa bibliothèque.",
    files: [{ path: "lib/textes-ui.tsx", type: "registry:lib" }],
  });
}

const title = (name) => name.split("-").map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
const items = fs
  .readdirSync(uiDir)
  .filter((f) => f.endsWith(".tsx"))
  .sort()
  .map((file) => {
    const name = file.replace(/\.tsx$/, "");
    const src = fs.readFileSync(path.join(uiDir, file), "utf8");
    const doc = /\/\*\*([\s\S]*?)\*\//.exec(src)?.[1].replace(/^\s*\*\s?/gm, " ").replace(/\s+/g, " ").trim() ?? "";
    const imports = [...src.matchAll(/from "([^"]+)"/g)].map((m) => m[1]);
    const deps = [...new Set(imports.filter((i) => !i.startsWith("@/") && !i.startsWith(".") && i !== "react").map((i) => (i.startsWith("@") ? i.split("/").slice(0, 2).join("/") : i.split("/")[0])))].sort();
    const rdeps = [
      ...new Set([
        ...imports.filter((i) => i.startsWith("@/components/ui/")).map((i) => `@delibera/${i.split("/").pop()}`),
        ...(imports.includes("@/lib/with-ref") ? ["@delibera/with-ref"] : []),
        ...(imports.includes("@/lib/textes-ui") ? ["@delibera/textes-ui"] : []),
      ]),
    ].sort();
    const item = { name, type: "registry:ui", title: title(name), description: doc, dependencies: deps.map(pin) };
    if (rdeps.length) item.registryDependencies = rdeps;
    item.files = [{ path: `components/ui/${file}`, type: "registry:ui" }];
    return item;
  });

reg.items = [...keep, ...items];
fs.writeFileSync(regPath, JSON.stringify(reg, null, 2) + "\n");
console.log(`registry.json : ${items.length} composants.`);
