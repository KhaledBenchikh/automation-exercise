# Démarche

## Outils

J'ai préparé le plan, une première version des conventions et du skill avec l'aide de Claude (chat), puis développé avec GitHub Copilot (mode Agent) dans VS Code, à l'intérieur d'un dev container (Playwright, Node, bureau distant). Les conventions sont dans `AGENTS.md`, le skill dans `.github/skills/add-test/`.

## Façon de travailler avec l'agent

- Des conventions écrites avant le code : sélecteurs, tests indépendants, pas d'attente fixe, vérification du `responseCode` en plus du statut HTTP.
- Un plan demandé avant chaque étape de configuration, un test à la fois, relecture du diff et commits séparés.
- Appels d'outils validés un par un pendant l'apprentissage, sans auto-approbation globale : les pages web lues par l'agent sont un contenu non fiable (risque d'injection de prompt).

## Playwright MCP

Je l'ai ajouté pour que l'agent explore le vrai site avant d'écrire un locator, au lieu de les deviner. Il est déclaré une seule fois, dans `devcontainer.json` : il tourne donc dans le conteneur et non sur ma machine, avec une version fixée plutôt que `@latest`, pour rester reproductible.

Un premier essai, sans écrire de code, a révélé la fenêtre de consentement qui bloque les clics, des locators trop larges ou dépendants de la langue, et des valeurs observées (nombre de résultats, prix) qui ne doivent pas servir d'assertions. J'en ai tiré des règles dans `AGENTS.md` et dans le skill : popup traitée dans une fixture commune, noms de locators exacts, aucune valeur observée en assertion.

## Skill `add-test`

Quatre étapes : analyser (avec le MCP pour l'interface), proposer des cas, automatiser le cas retenu, vérifier. Il impose un arrêt après les propositions, pour que le choix reste le mien, et interdit d'affaiblir une assertion ou de désactiver une règle de lint pour passer au vert.

Test réalisé avec le skill : **recherche de produit, `POST /api/searchProduct`** (dossier `tests/api`). Sur « recherche et ajout au panier », l'agent a détecté que le parcours existait déjà et proposé des extensions : j'ai choisi de le faire seulement vérifier (3 exécutions réussies) plutôt que d'ajouter un troisième test UI hors périmètre.

## Choix des tests

- API : un cas d'erreur (recherche sans paramètre), un contrôle de la liste des produits, et le cycle de vie d'un compte avec nettoyage.
- UI : l'inscription et l'ajout au panier, deux parcours essentiels d'une boutique.

## Qualité et CI

ESLint avec `eslint-plugin-playwright` (dont `no-raw-locators`, qui fait respecter le Page Object Model), Prettier et vérification des types. TypeScript 7 n'est pas encore compatible avec `typescript-eslint` : j'ai gardé son compilateur rapide pour `tsc` et TypeScript 6 pour les outils, via des alias npm.

GitHub Actions lance les tests à chaque push, chaque pull request et chaque jour à 8 h (Paris) ; le rapport HTML est publié sur GitHub Pages.

## Points de vigilance

Le site est public et partagé : publicités et indisponibilités peuvent rendre les tests instables. Les données de compte sont uniques, fictives et supprimées après chaque test, car le rapport est public.
