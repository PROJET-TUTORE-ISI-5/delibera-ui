// Assemble la version à déployer (après `pnpm build`) :
//   release/                  serveur Next autonome + fichiers statiques + registry /r/*.json
//   delibera-ui.tgz           la même chose en archive, envoyée sur l'EC2 par GitHub Actions
import { cpSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const app = "apps/registry";
const out = "release";
const standalone = path.join(app, ".next/standalone");

if (!existsSync(path.join(standalone, app, "server.js"))) {
  console.error("✖ .next/standalone introuvable : lance d'abord `pnpm build` (output: \"standalone\" dans next.config.mjs).");
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
rmSync("delibera-ui.tgz", { force: true });
cpSync(standalone, out, { recursive: true, verbatimSymlinks: true });
cpSync(path.join(app, ".next/static"), path.join(out, app, ".next/static"), { recursive: true });
cpSync(path.join(app, "public"), path.join(out, app, "public"), { recursive: true });
execFileSync("tar", ["-czf", "delibera-ui.tgz", "-C", out, "."], { stdio: "inherit" });
console.log("✔ release/ et delibera-ui.tgz prêts (serveur : release/apps/registry/server.js)");
