# Projet : tests automatisés d'automationexercise.com

Playwright Test + TypeScript. 2 tests UI et 3 tests API ; le projet reste petit.

## Structure

- `tests/ui/*.spec.ts` : projet Playwright `ui` (Chromium)
- `tests/api/*.spec.ts` : projet `api`, fixture `request` uniquement, sans navigateur
- `pages/` : Page Objects ; `fixtures/` : fixtures et données de test
- `baseURL` = https://automationexercise.com, `testIdAttribute` = `data-qa`

## Conventions

- Sélecteurs : `getByRole`, `getByTestId`, puis `getByText`. CSS en dernier recours, jamais de XPath.
- Assertions web-first (`await expect(...)`), jamais de `waitForTimeout`.
- Tests indépendants : données uniques, nettoyage même en cas d'échec (fixture).
- API : vérifier le statut HTTP ET le `responseCode` du corps JSON.
- Bloquer les domaines publicitaires dans une fixture UI.

## Page Object Model (obligatoire pour les tests UI)

- Une classe par page dans `pages/`, nommée `nom.page.ts` (ex. `cart.page.ts`).
- La classe reçoit `page` au constructeur, déclare les locators en `readonly` et expose des actions métier (`searchProduct(name)`).
- Aucun sélecteur dans `tests/ui/` : les tests passent par les Page Objects.
- Les assertions restent dans les tests ; les Page Objects exposent les locators à vérifier.
- Injecter les Page Objects par des fixtures (`fixtures/`), sans `new` dans les tests.
- Réutiliser ou compléter une classe existante avant d'en créer une. Pas de méthode inutilisée.
- Les tests API n'utilisent pas de Page Object.

## Commandes

- `npx playwright test --project=api`
- `npx playwright test --project=ui`
- `npx tsc --noEmit`
