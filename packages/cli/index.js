#!/usr/bin/env node
// delibera-ui — CLI du design system Délibéra.
// Lit la registry (fichiers /r/<nom>.json au format shadcn), copie les composants dans le projet,
// fusionne le thème dans le CSS global et installe les dépendances npm.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const VERSION = "0.1.0";
const CONFIG = "components.json";
const NAMESPACE = "@delibera";
const MARK_START = "/* delibera:theme:start — généré par delibera-ui, ne pas éditer */";
const MARK_END = "/* delibera:theme:end */";

const argv = process.argv.slice(2);
const cmd = argv[0];
const flags = Object.fromEntries(argv.filter((a) => a.startsWith("--")).map((a) => { const [k, v] = a.slice(2).split("="); return [k, v ?? true]; }));
const names = argv.slice(1).filter((a) => !a.startsWith("--"));

const log = (m) => console.log(m);
const fail = (m) => { console.error(`✖ ${m}`); process.exit(1); };

// ---------- configuration ----------
function readConfig() {
  if (!fs.existsSync(CONFIG)) fail("components.json introuvable : lance d'abord `delibera-ui init`.");
  return JSON.parse(fs.readFileSync(CONFIG, "utf8"));
}

function registryUrl(cfg) {
  if (flags.registry) return String(flags.registry).replace(/\/$/, "");
  if (process.env.DELIBERA_REGISTRY_URL) return process.env.DELIBERA_REGISTRY_URL.replace(/\/$/, "");
  const tpl = cfg?.registries?.[NAMESPACE];
  if (tpl) return tpl.replace(/\/r\/\{name\}\.json$/, "");
  fail("adresse de la registry inconnue : `delibera-ui init --registry=https://ui.mon-domaine.com`.");
}

function findCss() {
  const c = ["app/globals.css", "src/app/globals.css", "src/index.css", "src/styles/globals.css", "styles/globals.css"];
  return c.find((f) => fs.existsSync(f)) ?? "app/globals.css";
}

function aliasToDir(alias) {
  // "@/components/ui" -> "components/ui" (ou "src/components/ui" si le projet a un dossier src/)
  const rel = alias.replace(/^@\//, "");
  return fs.existsSync("src") && !fs.existsSync("app") && !fs.existsSync("components") ? path.join("src", rel) : rel;
}

// ---------- registry ----------
async function fetchItem(base, name) {
  const short = name.replace(`${NAMESPACE}/`, "");
  const url = /^https?:\/\//.test(short) ? short : `${base}/r/${short}.json`;
  let res;
  try { res = await fetch(url); } catch (e) { fail(`registry injoignable (${url}) : ${e.message}`); }
  if (!res.ok) fail(`« ${short} » introuvable dans la registry (${res.status} sur ${url}).`);
  return res.json();
}

async function resolve(base, list, seen = new Map()) {
  for (const n of list) {
    const key = n.replace(`${NAMESPACE}/`, "");
    if (seen.has(key)) continue;
    const item = await fetchItem(base, key);
    seen.set(key, item);
    const deps = (item.registryDependencies ?? []).filter((d) => !d.includes("/") || d.startsWith(NAMESPACE) || /^https?:/.test(d));
    await resolve(base, deps, seen);
  }
  return [...seen.values()];
}

// ---------- écriture ----------
function targetFor(file, cfg) {
  if (file.target) return file.target.replace(/^~\//, "");
  const base = path.basename(file.path);
  const a = cfg.aliases ?? {};
  switch (file.type) {
    case "registry:lib": return path.join(aliasToDir(a.lib ?? "@/lib"), base);
    case "registry:hook": return path.join(aliasToDir(a.hooks ?? "@/hooks"), base);
    case "registry:ui": return path.join(aliasToDir(a.ui ?? "@/components/ui"), base);
    default: return path.join(aliasToDir(a.components ?? "@/components"), base);
  }
}

function rewriteImports(code, cfg) {
  const a = cfg.aliases ?? {};
  return code
    .replaceAll("@/registry/delibera/", `${a.ui ?? "@/components/ui"}/`)
    .replaceAll('"@/lib/utils"', `"${a.utils ?? "@/lib/utils"}"`);
}

function writeFiles(item, cfg) {
  for (const file of item.files ?? []) {
    if (!file.content) continue;
    const dest = targetFor(file, cfg);
    if (fs.existsSync(dest) && !flags.overwrite) { log(`  • ${dest} existe déjà (ignoré, --overwrite pour remplacer)`); continue; }
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, rewriteImports(file.content, cfg));
    log(`  ✔ ${dest}`);
  }
}

function writeTheme(item, cfg) {
  const vars = item.cssVars;
  if (!vars || !Object.keys(vars).length) return;
  const cssFile = cfg.tailwind?.css ?? findCss();
  let css = fs.existsSync(cssFile) ? fs.readFileSync(cssFile, "utf8") : '@import "tailwindcss";\n';
  const block = (sel, obj = {}) => Object.keys(obj).length ? `${sel} {\n${Object.entries(obj).map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n}\n` : "";
  const theme = `${MARK_START}\n@custom-variant dark (&:is(.dark *));\n\n${block(":root", vars.light)}\n${block(".dark", vars.dark)}\n${block("@theme inline", vars.theme)}${MARK_END}`;
  const re = new RegExp(`${escape(MARK_START)}[\\s\\S]*?${escape(MARK_END)}`);
  if (re.test(css)) css = css.replace(re, theme);
  else {
    const imports = [...css.matchAll(/^@import[^\n]*\n/gm)];
    const at = imports.length ? imports.at(-1).index + imports.at(-1)[0].length : 0;
    css = `${css.slice(0, at)}\n${theme}\n${css.slice(at)}`;
  }
  fs.mkdirSync(path.dirname(cssFile), { recursive: true });
  fs.writeFileSync(cssFile, css);
  log(`  ✔ thème fusionné dans ${cssFile}`);
}
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function installDeps(deps) {
  const pkg = fs.existsSync("package.json") ? JSON.parse(fs.readFileSync("package.json", "utf8")) : {};
  const have = { ...pkg.dependencies, ...pkg.devDependencies };
  const missing = [...new Set(deps)].filter((d) => !have[d.replace(/(?<=.)@.*$/, "")]);
  if (!missing.length) return;
  const pm = fs.existsSync("pnpm-lock.yaml") ? "pnpm" : fs.existsSync("yarn.lock") ? "yarn" : fs.existsSync("bun.lock") || fs.existsSync("bun.lockb") ? "bun" : "npm";
  const args = pm === "npm" ? ["install", ...missing] : ["add", ...missing];
  log(`  … ${pm} ${args.join(" ")}`);
  const r = spawnSync(pm, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) fail(`installation des dépendances échouée (${pm}).`);
}

// ---------- commandes ----------
async function init() {
  let cfg;
  if (fs.existsSync(CONFIG)) cfg = JSON.parse(fs.readFileSync(CONFIG, "utf8"));
  else {
    cfg = {
      $schema: "https://ui.shadcn.com/schema.json",
      style: "new-york",
      rsc: fs.existsSync("app") || fs.existsSync("src/app"),
      tsx: fs.existsSync("tsconfig.json"),
      tailwind: { config: "", css: findCss(), baseColor: "neutral", cssVariables: true },
      aliases: { components: "@/components", utils: "@/lib/utils", ui: "@/components/ui", lib: "@/lib", hooks: "@/hooks" },
      iconLibrary: "lucide",
    };
    log(`✔ components.json créé (CSS : ${cfg.tailwind.css})`);
  }
  if (!flags.registry && !process.env.DELIBERA_REGISTRY_URL && !cfg.registries?.[NAMESPACE]) fail("précise la registry : `delibera-ui init --registry=https://ui.mon-domaine.com`");
  cfg.registries = { ...(cfg.registries ?? {}), [NAMESPACE]: `${registryUrl(cfg)}/r/{name}.json` };
  fs.writeFileSync(CONFIG, JSON.stringify(cfg, null, 2) + "\n");
  log(`✔ registry ${NAMESPACE} → ${registryUrl(cfg)}`);
  await add(["utils", "theme"]);
  log("\nPrêt. Exemple : delibera-ui add button badge input card");
}

async function add(list) {
  if (!list.length) return help(1);
  const cfg = readConfig();
  const base = registryUrl(cfg);
  const items = await resolve(base, list);
  const deps = [];
  for (const item of items) {
    log(`→ ${item.name}`);
    writeFiles(item, cfg);
    writeTheme(item, cfg);
    deps.push(...(item.dependencies ?? []));
  }
  installDeps(deps);
}

async function list() {
  const cfg = fs.existsSync(CONFIG) ? JSON.parse(fs.readFileSync(CONFIG, "utf8")) : undefined;
  const reg = await fetchItem(registryUrl(cfg), "registry");
  for (const item of reg.items) log(`  ${item.name.padEnd(12)} ${item.description ?? ""}`);
}

function help(code = 0) {
  log(`delibera-ui ${VERSION} — design system Délibéra

Commandes :
  delibera-ui init --registry=<url>     configure le projet, installe cn() et le thème
  delibera-ui add <composant...>        copie les composants dans components/ui
  delibera-ui list                      liste les composants de la registry

Options :
  --registry=<url>    adresse de la registry (sinon DELIBERA_REGISTRY_URL ou components.json)
  --overwrite         remplace les fichiers existants

Exemple :
  delibera-ui init --registry=https://ui.mon-domaine.com
  delibera-ui add button badge input card`);
  process.exit(code);
}

switch (cmd) {
  case "init": await init(); break;
  case "add": await add(names); break;
  case "list": await list(); break;
  case "-v": case "--version": log(VERSION); break;
  default: help(cmd ? 1 : 0);
}
