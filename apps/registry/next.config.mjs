import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serveur autonome (.next/standalone) : c'est ce que le pipeline déploie sur l'EC2, sans pnpm install sur la machine.
  output: "standalone",
  outputFileTracingRoot: root,
  // La documentation est servie sur /docs ; la racine y renvoie. La registry reste sur /r/*.json.
  async redirects() {
    return [{ source: "/", destination: "/docs", permanent: false }];
  },
  // Les fichiers /r/*.json doivent pouvoir être lus depuis n'importe quel projet.
  async headers() {
    return [{ source: "/r/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }];
  },
};
export default nextConfig;
