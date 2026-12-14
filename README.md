# Tests automatisés : automationexercise.com

[![Tests Playwright](https://github.com/khaledbenchikh/automation-exercise/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/khaledbenchikh/automation-exercise/actions/workflows/playwright.yml)
[![Rapport](https://img.shields.io/badge/rapport-GitHub%20Pages-blue)](https://khaledbenchikh.github.io/automation-exercise/)

Mini-projet Playwright Test en TypeScript : 2 tests d'interface et 3 tests d'API sur [automationexercise.com](https://automationexercise.com).

## Démarrage

### Option A : dev container (recommandé)

Prérequis : Docker, VS Code et l'extension **Dev Containers**.

1. Ajouter l'api key context7 comme variable d'environnement (echo 'export CONTEXT7_API_KEY="my-api-key"' >> ~/.zshrc )
2. Ouvrir le dossier du projet dans VS Code.
3. Palette de commandes (`Cmd/Ctrl+Shift+P`) : **Dev Containers: Reopen in Container**.
4. Attendre la fin de la création : `npm ci` s'exécute automatiquement. Les navigateurs sont déjà dans l'image.

Le conteneur fournit Node, Chromium, le serveur Playwright MCP, les extensions (Playwright, ESLint, Prettier) et un bureau distant.

### Option B : en local

Node.js (version LTS) et npm.

```bash
npm ci
npx playwright install chromium
```

## Exécution

```bash
npx playwright test                  # tous les tests
npx playwright test --project=api    # API, sans navigateur
npx playwright test --project=ui     # interface (Chromium)
```

Les tests peuvent aussi se lancer depuis le panneau **Testing** de VS Code (extension Playwright).

## Voir les résultats

- **Rapport local** : `npx playwright show-report`. Dans le dev container, le port 9323 est redirigé : ouvrir `http://localhost:9323`. Si la page ne s'affiche pas, ajouter `--host 0.0.0.0`.
- **Rapport en ligne** : publié sur GitHub Pages après chaque exécution sur `main` (lien ci-dessus). Il est aussi téléchargeable dans l'onglet **Actions**, artefact `playwright-report`.

## Bureau distant du conteneur

Pour regarder le navigateur pendant un test :

1. Ouvrir `http://localhost:6080` (port 6080 redirigé, interface noVNC). Le mot de passe est défini dans `.devcontainer/devcontainer.json`.
2. Dans le terminal du conteneur, lancer un test en mode visible :

```bash
npx playwright test --project=ui --headed
```

La variable `DISPLAY` est normalement déjà définie par le conteneur ; sinon, `export DISPLAY=:1`.

## Playwright MCP

Le serveur [Playwright MCP](https://github.com/microsoft/playwright-mcp) permet à l'agent (Copilot, mode Agent) de piloter un vrai navigateur : ouvrir une page, lire sa structure d'accessibilité, cliquer. Il sert à explorer le site et relever de vrais locators avant d'écrire un test.

- Déclaré dans `.devcontainer/devcontainer.json` (`customizations.vscode.mcp`) : il s'exécute **dans le conteneur**. La version est fixée.
- Vérifier qu'il tourne : palette de commandes, **MCP: List Servers**.
- Utilisation : en mode Agent, l'agent appelle les outils (`browser_navigate`, `browser_snapshot`…). Chaque appel est à valider ; ne pas activer l'auto-approbation globale, car les pages lues sont un contenu non fiable.
- Il est utilisé automatiquement par le skill `add-test` pour les tests d'interface.

## Ajouter un test

Dans VS Code, avec Copilot en mode Agent : `/add-test <fonctionnalité ou route>`.
L'agent analyse, propose des cas, **attend votre choix**, puis automatise et vérifie. Les règles du projet sont dans `AGENTS.md`.

## Qualité du code

```bash
npm run lint           # ESLint (+ eslint-plugin-playwright)
npm run lint:fix
npm run format         # Prettier
npm run format:check
npm run typecheck      # tsc --noEmit
```

Note TypeScript : `typescript` pointe vers TypeScript 6 (requis par `typescript-eslint`), `@typescript/native` vers TypeScript 7, qui fournit la commande `tsc`.

## Intégration continue

Le workflow `.github/workflows/playwright.yml` exécute les tests à chaque push de branche et **chaque jour à 8 h (Paris)**. Sur `main`, après réussite des tests, il publie le rapport sur GitHub Pages et incrémente automatiquement la version npm : `feat` entraîne un major, `fix` un minor, et tout autre préfixe un patch. Le job met à jour `package.json` et `package-lock.json`, puis crée et pousse un commit de version et un tag Git ; il ne publie pas le package sur npm.

Le push de version utilise une GitHub App dédiée, installée uniquement sur ce dépôt, avec la permission `Contents: read and write` et un bypass de la règle appliquée à `main`. Configurez la variable Actions `VERSION_APP_ID` et le secret `VERSION_APP_PRIVATE_KEY`. Les commits `chore(release)` sont exclus du versionnement pour éviter une boucle ; leurs pushes relancent les tests et la publication du rapport.

## Structure

- `tests/ui`, `tests/api` : tests
- `pages/` : Page Objects ; `fixtures/` : fixtures et données de test
- `AGENTS.md` : conventions suivies par l'agent
- `.github/skills/add-test/` : procédure pour ajouter un test
- `.devcontainer/` : environnement de développement
- `.github/workflows/` : intégration continue

## Cas couverts

| Type | Cas                                                         |
| ---- | ----------------------------------------------------------- |
| API  | Recherche sans le paramètre `search_product` (erreur)       |
| API  | Liste des produits                                          |
| API  | Cycle de vie d'un compte : création, connexion, suppression |
| UI   | Inscription puis suppression du compte                      |
| UI   | Recherche d'un produit puis ajout au panier                 |

## Branches et commits

### Branches

- `main` contient le code validé.
- Ne pas pousser directement sur `main` : passer par une pull request.
- Créer une branche par changement, à partir de `main`.
- Préfixer son nom selon le type de travail :
  - `feat/` : nouvelle fonctionnalité
  - `fix/` : correction
  - `test/` : ajout ou modification de tests
  - `docs/` : documentation
  - `chore/` : maintenance

Exemples : `feat/search-products`, `fix/login-test`, `docs/update-readme`.

### Messages de commit

Les commits suivent la convention [Conventional Commits](https://www.conventionalcommits.org/) :

`type: description courte`

Types courants : `feat`, `fix`, `test`, `docs`, `refactor`, `chore`, `ci`.

Exemples :

- `feat: add product search`
- `fix: correct account cleanup`
- `test: cover product search API`
- `docs: explain branch conventions`

Husky vérifie le message du commit avec commitlint et lance `npm run check` avant le commit.

### Pull requests et vérifications

- Ouvrir une pull request vers `main` et décrire brièvement le changement.
- Attendre la réussite des vérifications CI avant la fusion.
- Avant d’ouvrir une pull request, lancer `npm run verify`.

## Limites

Le site est public et partagé : une indisponibilité ou une publicité peut faire échouer un test sans régression réelle.
