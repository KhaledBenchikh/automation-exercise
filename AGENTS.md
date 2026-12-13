# Projet : tests automatisés d'automationexercise.com

Playwright Test + TypeScript. Périmètre figé par l'exercice : **2 tests UI et 3 tests API**.
Ne jamais ajouter de test au-delà sans demande explicite.

## Structure

- `tests/ui/*.spec.ts` : projet Playwright `ui` (Chromium)
- `tests/api/*.spec.ts` : projet `api`, fixture `request` uniquement, sans navigateur
- `pages/` : Page Objects ; `fixtures/` : fixtures et données de test
- `baseURL` = https://automationexercise.com, `testIdAttribute` = `data-qa`

## Méthode

- Pour ajouter un test, suivre le skill `add-test` : analyser, proposer, **attendre le choix**, automatiser, vérifier.
- Avant d'écrire un locator UI, explorer la vraie page avec Playwright MCP. Ne jamais deviner un sélecteur.
- Playwright MCP tourne dans le dev container.
- Un test n'est terminé que lorsqu'il passe `npm run lint`, `npm run format:check`, `npm run typecheck` et 3 exécutions consécutives (`--repeat-each=3`).

## Conventions de test

- Locators : `getByRole` avec nom **exact**, puis `getByTestId` (`data-qa`), puis `getByText`. CSS en dernier recours, jamais de XPath.
- Pas de regex large dans un nom de locator, pas de libellé dépendant de la langue.
- Assertions web-first (`await expect(...)`), jamais de `waitForTimeout`.
- Ne jamais utiliser comme assertion une valeur observée sur le site (nombre de résultats, prix) : seulement des propriétés stables.
- Ne jamais affaiblir une assertion pour faire passer un test.
- Ne jamais désactiver une règle ESLint (`eslint-disable`) pour faire passer le lint.
- Tests indépendants : données uniques, nettoyage même en cas d'échec (fixture).
- Données fictives uniquement : le rapport est publié publiquement. Aucun secret ni donnée personnelle dans le dépôt.

## Spécificités du site

- La fenêtre de consentement et les publicités gênent les clics : les traiter dans une fixture commune (`page.addLocatorHandler()`, blocage des domaines publicitaires), jamais dans un test.
- API : le statut HTTP ne reflète pas toujours l'erreur. Vérifier le statut ET le `responseCode` du corps JSON.

## Page Object Model (obligatoire pour les tests UI)

- Une classe par page dans `pages/`, nommée `nom.page.ts` (ex. `cart.page.ts`).
- La classe reçoit `page` au constructeur, déclare les locators en `readonly` et expose des actions métier (`searchProduct(name)`).
- Aucun sélecteur dans `tests/ui/` : les tests passent par les Page Objects.
- Les assertions restent dans les tests ; les Page Objects exposent les locators à vérifier.
- Injecter les Page Objects par des fixtures (`fixtures/`), sans `new` dans les tests.
- Réutiliser ou compléter une classe existante avant d'en créer une. Pas de méthode inutilisée.
- Les tests API n'utilisent pas de Page Object.

## Commandes

- `npx playwright test` : tous les tests
- `npx playwright test --project=api` / `--project=ui`
- `npx playwright test <fichier> --repeat-each=3` : contrôle de stabilité
- `npm run lint` / `npm run lint:fix`
- `npm run format` / `npm run format:check`
- `npm run typecheck`
