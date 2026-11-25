#!/usr/bin/env bash
# Exécuté sur l'EC2 par GitHub Actions : installe /tmp/delibera-ui.tgz comme nouvelle version,
# redémarre le service, vérifie qu'il répond et revient à la version précédente sinon.
# Usage : bash remote-deploy.sh <identifiant-de-version>
set -euo pipefail

VERSION="${1:?identifiant de version manquant}"
BASE=/opt/delibera-ui
NEW="$BASE/releases/$VERSION"
ARCHIVE=/tmp/delibera-ui.tgz
KEEP=5

[ -f "$BASE/.provisioned" ] || { echo "✖ l'instance n'a pas fini sa préparation (cloud-init)"; exit 1; }

PREVIOUS="$(readlink -f "$BASE/current" || true)"

rm -rf "$NEW" && mkdir -p "$NEW"
tar -xzf "$ARCHIVE" -C "$NEW"
touch "$NEW"   # date de la version = date du déploiement (sert au tri des anciennes versions)
rm -f "$ARCHIVE"
ln -sfn "$NEW" "$BASE/current"
sudo /usr/bin/systemctl restart delibera-ui

healthy=false
for _ in $(seq 1 20); do
  if curl -fs -o /dev/null http://127.0.0.1:3001/r/registry.json; then healthy=true; break; fi
  sleep 1
done

if [ "$healthy" != true ]; then
  echo "✖ la nouvelle version ne répond pas"
  if [ -n "$PREVIOUS" ] && [ -d "$PREVIOUS" ] && [ "$PREVIOUS" != "$NEW" ]; then
    echo "↩ retour à $(basename "$PREVIOUS")"
    ln -sfn "$PREVIOUS" "$BASE/current"
    sudo /usr/bin/systemctl restart delibera-ui
  fi
  exit 1
fi

# Garde les $KEEP dernières versions
ls -1dt "$BASE"/releases/*/ | tail -n +$((KEEP + 1)) | while read -r old; do
  [ "$(readlink -f "$old")" = "$NEW" ] || rm -rf "$old"
done
echo "✔ version $VERSION en ligne"
