# Délibéra UI

Design system de la plateforme de délibération : une **registry** de composants (format shadcn) servie par un petit site Next.js, et une **CLI** `delibera-ui` pour installer ces composants dans n'importe quel projet React + Tailwind.

```
delibera-ui/
├─ tokens/tokens.json              ← la source des couleurs, ombres, espacements, arrondis
├─ scripts/build-theme.mjs         ← tokens.json → thème CSS + item "theme" de la registry
├─ scripts/sync-registry.mjs       ← components/ui/*.tsx → registry.json
├─ apps/registry/                  ← site Next.js qui sert la registry (/r/*.json) et la documentation (/docs)
│  ├─ registry.json                ← la liste des composants publiés
│  ├─ components/ui/*.tsx          ← le code des 80 composants
│  ├─ app/_demos/                  ← la page de démonstration (maquettes et exemples)
│  └─ public/r/                    ← généré par `pnpm registry:build`
├─ packages/cli/                   ← la CLI delibera-ui
├─ scripts/package-release.mjs     ← assemble la version à déployer (release/ et delibera-ui.tgz)
├─ .github/workflows/ci-cd.yml     ← pipeline GitHub Actions (build, tests, déploiement)
└─ deploy/                         ← script de déploiement sur l'EC2, config pm2 et Nginx (VPS)
```

## Composants (80)

| Groupe | Composants (`delibera-ui add <nom>`) |
| --- | --- |
| Métier (cahier de conception) | `decision-radio-group`, `stat-card`, `credit-gauge`, `confirm-button`, `data-grid`, `app-shell`, `page-header`, `filter`, `badge` (`DecisionBadge`) |
| Actions | `button`, `confirm-button`, `copy-button`, `toggle`, `toggle-group` |
| Formulaires | `input`, `input-field`, `textarea`, `label`, `field`, `form`, `select`, `select-field`, `native-select`, `combobox`, `multiselect`, `country-select`, `checkbox`, `checkbox-tree`, `radio-group`, `switch`, `slider`, `input-otp`, `calendar`, `date-picker`, `date-field`, `file-field` |
| Données | `data-grid`, `table`, `badge`, `stat-card`, `credit-gauge`, `chart`, `card`, `item`, `list-item`, `timeline`, `tree`, `chip`, `avatar`, `search-highlight` |
| Navigation | `app-shell`, `sidebar`, `nav-user`, `navigation-menu`, `tabs`, `breadcrumb`, `pagination`, `stepper`, `select-menu`, `filter` |
| Structure | `page-header`, `settings-panel`, `accordion`, `collapsible`, `separator`, `scroll-area`, `resizable`, `aspect-ratio`, `bento-grid`, `carousel`, `cropper`, `brand-logo`, `marquee`, `linear-background` |
| Retours | `alert`, `toast`, `progress`, `skeleton`, `empty-state` |
| Superpositions | `dialog`, `alert-dialog`, `sheet`, `drawer`, `dropdown-menu`, `popover`, `hover-card`, `tooltip`, `command` |

Ils appliquent la charte du cahier de conception (§6.3) hors couleurs : boutons 36 px / coins 6 px, cases et radios 18 px, recherche intégrée dès 10 options (`combobox`), tableaux à lignes alternées, en-têtes fixes, tri, filtre et pagination par 50 (`data-grid`), pastilles d'état en majuscules (les 6 états `EtatDecision`), confirmation avant toute action danger (`confirm-button`). La documentation (`/docs`) reconstruit les maquettes 1 et 2 (§6.4).

Les libellés suivent le vocabulaire du cahier v1.2 : **seuil** (45), **marge** fixée par le président, **seuil limite** = seuil − marge (42), dossier **dans la marge** proposé À DÉLIBÉRER, **EC non validés**, **options de relèvement** (A6), **UE prioritaires** pour le rattrapage (A7), **UE exigées** d'une décision SOUS CONDITION et **motif** obligatoire. Filtres par filière, état et matricule ; fil d'Ariane école › année › délibération.

**Compatibilité : React 18 (version du cahier) et React 19**, Tailwind v4, alias `@/*`. Le petit utilitaire `lib/with-ref.ts` (installé automatiquement) transmet les `ref` en React 18. Les dépendances npm (Radix, cmdk, recharts, react-day-picker, vaul, embla, react-hook-form…) sont installées par la CLI, à leur version majeure testée.

**Langue des textes intégrés** (pagination, tableau, champ de fichier, pastilles de décision, menus…) : français par défaut, anglais fourni. Place `<TextesUiProvider langue="en">` (`lib/textes-ui.tsx`, installé automatiquement) autour de l'application, ou branche ta bibliothèque de traduction avec `<TextesUiProvider traduire={(cle, valeurs) => t(`ui.${cle}`, valeurs)}>` (renvoyer `undefined` garde le texte fourni). Les props de texte d'un composant (`placeholder`, `emptyText`, `confirmLabel`…) priment toujours.

Pour les toasts, place `<Toaster />` une fois dans ton layout puis appelle `toast.success("Notes enregistrées")`.

## 1. En local

Prérequis : Node 20+ et pnpm (`npm i -g pnpm`).

```bash
pnpm install
pnpm registry:build      # génère le thème puis apps/registry/public/r/*.json
pnpm dev                 # http://localhost:3001
```

La documentation (`http://localhost:3001/docs`) montre les 80 composants, les deux maquettes du cahier reconstruites (tableau de bord et dossier étudiant, cliquer sur « Statuer ») et une bascule clair/sombre ; `http://localhost:3001/r/button.json` est ce que la CLI télécharge.

## 2. Modifier le design system

- **Couleurs, ombres, espacements** : édite `tokens/tokens.json` puis `pnpm registry:build`.
- **Un composant** : édite `apps/registry/components/ui/<nom>.tsx` puis `pnpm registry:build`.
- **Nouveau composant** : crée `apps/registry/components/ui/<nom>.tsx` en commençant par un commentaire `/** Description… */`, puis `pnpm registry:build`. Le script `scripts/sync-registry.mjs` ajoute l'item dans `registry.json` (description, dépendances npm et composants importés) ; tu n'édites plus ce fichier à la main.
- **Compatibilité React 18** : enveloppe chaque composant qui rend un élément DOM avec `withRef(function Nom(props) { … })` (voir les fichiers existants).

Les composants utilisent les classes générées depuis les jetons : `bg-brand-blue`, `text-fg-primary`, `bg-bg-surface`, `border-border-subtle`, `shadow-(--shadow-card)`, `rounded-(--radius-card)`…

## 3. Déployer sur AWS EC2 (Terraform + GitHub Actions)

Terraform crée l'instance (Ubuntu 24.04, Node.js 22, Nginx, service systemd, IP élastique fixe) ; ses fichiers sont dans le dossier `infra/`, à côté de `delibera-ui/`. GitHub Actions construit le site, le teste et le déploie à chaque push sur `main`. Le site est servi en HTTP sur l'IP, en attendant un nom de domaine.

### 3.1 Créer l'instance (une seule fois, depuis ton PC)

Prérequis : un compte AWS, [Terraform](https://developer.hashicorp.com/terraform/install) ≥ 1.6 et l'[AWS CLI](https://aws.amazon.com/cli/) configurée (`aws configure` avec la clé d'un utilisateur IAM, pas du compte root).

```bash
# clé SSH de déploiement (sans phrase de passe : GitHub Actions doit pouvoir l'utiliser)
ssh-keygen -t ed25519 -N "" -C delibera-deploy -f ~/.ssh/delibera_ec2

cd ../infra/terraform
cp terraform.tfvars.example terraform.tfvars
# colle le contenu de ~/.ssh/delibera_ec2.pub dans ssh_public_key

terraform init
terraform plan
terraform apply          # répond « yes » ; affiche public_ip, site_url et ssh_command
```

L'instance se prépare toute seule pendant 3 à 5 minutes (journal : `ssh -i ~/.ssh/delibera_ec2 ubuntu@<ip>` puis `tail -f /var/log/cloud-init-output.log`).

`terraform.tfvars` et `terraform.tfstate` restent sur ton PC (ignorés par git) : garde-les, ils servent à modifier ou supprimer l'instance (`terraform destroy`).

### 3.2 Brancher GitHub Actions (une seule fois)

Dans le dépôt GitHub, **Settings › Secrets and variables › Actions** :

| Où | Nom | Valeur |
| --- | --- | --- |
| onglet Variables | `EC2_HOST` | l'IP affichée par `terraform output public_ip` |
| onglet Secrets | `EC2_SSH_KEY` | le contenu de `~/.ssh/delibera_ec2` (clé **privée**, en entier) |

Puis pousse sur `main` : le pipeline `CI/CD` s'exécute.

| Job | Quand | Ce qu'il fait |
| --- | --- | --- |
| Build et tests | push et pull request | `pnpm install`, contrôle de la CLI, `pnpm build` (registry + site + types), `pnpm release`, démarrage du serveur et test de `/r/registry.json` (80 éléments) |
| Déploiement sur EC2 | push sur `main` (ou lancement manuel) | envoie `delibera-ui.tgz` en SSH, l'installe dans `/opt/delibera-ui/releases/<commit>`, redémarre le service, vérifie qu'il répond, sinon **revient à la version précédente** ; garde les 5 dernières versions |

Documentation : `http://<ip>/docs` (la racine `http://<ip>` y renvoie) · registry : `http://<ip>/r/registry.json`.

### 3.3 Coûts et sécurité

- `t3.micro` (1 Go de mémoire) suffit : le build se fait sur GitHub, l'instance ne fait que servir. Une IP publique IPv4 est facturée par AWS ; l'IP élastique reste la même tant que tu ne détruis pas l'infrastructure.
- Le port 22 est ouvert à tous parce que les runners GitHub n'ont pas d'IP fixe ; la connexion se fait uniquement par clé (mot de passe désactivé). Le compte `ubuntu` garde le sudo complet d'Ubuntu : la clé privée ne doit exister que sur ton PC et dans les secrets GitHub. Le site, lui, tourne sous un utilisateur système sans droits (`delibera`).
- Le jour où tu as un domaine : enregistrement DNS A vers l'IP, `server_name` dans `/etc/nginx/sites-available/delibera-ui`, puis `sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx -d ton-domaine`, et ouvre le port 443 dans le groupe de sécurité (`main.tf`).

### 3 bis. Déploiement manuel sur un VPS (sans AWS)

```bash
sudo apt install -y nginx
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs
sudo npm i -g pnpm pm2

cd delibera-ui
pnpm install
pnpm build && pnpm release
pm2 start deploy/ecosystem.config.cjs
pm2 save && pm2 startup

sudo rm -f /etc/nginx/sites-enabled/default
sudo cp deploy/nginx-ip.conf /etc/nginx/sites-available/delibera-ui      # nginx.conf si tu as un domaine
sudo ln -s /etc/nginx/sites-available/delibera-ui /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

Mise à jour : `pnpm install && pnpm build && pnpm release && pm2 restart delibera-ui`.

## 4. Utiliser la CLI dans un projet

Dans un projet Next.js (ou Vite) avec Tailwind v4 et l'alias `@/*` dans `tsconfig.json` :

```bash
npx delibera-ui init --registry=https://ui.ton-domaine.com   # crée components.json, lib/utils.ts, fusionne le thème dans globals.css
npx delibera-ui add button badge input card                    # copie dans components/ui/ et installe les dépendances
npx delibera-ui list                                           # liste les composants disponibles
```

```tsx
import { Button } from "@/components/ui/button";
import { DecisionBadge } from "@/components/ui/badge";

<Button variant="primary">Lancer la pré-délibération</Button>
<DecisionBadge etat="A_DELIBERER" />
```

La registry reste compatible avec le CLI officiel : `npx shadcn@latest add https://ui.ton-domaine.com/r/button.json`.

## 5. Publier la CLI

Teste-la d'abord sans publier :

```bash
cd packages/cli && npm link
cd ../../../mon-projet && delibera-ui init --registry=http://localhost:3001
```

Puis publie, au choix :

- **npm public** : le scope `@delibera` doit t'appartenir ; sinon renomme le paquet (`"name": "delibera-ui"` ou `@<ton-pseudo-npm>/delibera-ui`) dans `packages/cli/package.json`, puis `npm login && npm publish --access public`.
- **GitHub Packages (privé, comme Adxens)** : renomme en `@<ton-pseudo-github>/delibera-ui`, ajoute `"publishConfig": { "registry": "https://npm.pkg.github.com" }`, connecte-toi avec un token GitHub (`npm login --registry=https://npm.pkg.github.com`) puis `npm publish`.

Pour ne plus passer `--registry`, remplace l'adresse par défaut : elle est lue dans `components.json` après `init`, ou dans la variable `DELIBERA_REGISTRY_URL`.
