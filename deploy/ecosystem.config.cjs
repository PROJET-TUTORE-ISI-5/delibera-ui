// Déploiement manuel sur un VPS (sans GitHub Actions) :
//   pnpm build && pnpm release && pm2 start deploy/ecosystem.config.cjs
// Sert la version assemblée dans release/ (serveur Next autonome).
module.exports = {
  apps: [
    {
      name: "delibera-ui",
      cwd: "./release/apps/registry",
      script: "server.js",
      env: { NODE_ENV: "production", PORT: "3001", HOSTNAME: "127.0.0.1", NEXT_TELEMETRY_DISABLED: "1" },
    },
  ],
};
