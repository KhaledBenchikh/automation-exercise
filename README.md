# Tests automatisés : automationexercise.com

[![Tests Playwright](https://github.com/khaledbenchikh/automation-exercise/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/khaledbenchikh/automation-exercise/actions/workflows/playwright.yml)
[![Rapport](https://img.shields.io/badge/rapport-GitHub%20Pages-blue)](https://khaledbenchikh.github.io/automation-exercise/)

Mini-projet Playwright Test en TypeScript : 2 tests d'interface et 3 tests d'API sur [automationexercise.com](https://automationexercise.com).

## Prérequis

Node.js (version LTS) et npm.

## Installation

```bash
npm ci
npx playwright install chromium
```

## Exécution

```bash
npx playwright test                  # tous les tests
npx playwright test --project=api    # API, sans navigateur
npx playwright test --project=ui     # interface (Chromium)
npx playwright show-report           # rapport HTML
npx tsc --noEmit                     # vérification des types
```

## Cas couverts

| Type | Cas                                                         |
| ---- | ----------------------------------------------------------- |
| API  | Recherche sans le paramètre `search_product` (erreur)       |
| API  | Liste des produits                                          |
| API  | Cycle de vie d'un compte : création, connexion, suppression |
| UI   | Inscription puis suppression du compte                      |
| UI   | Recherche d'un produit puis ajout au panier                 |

## Structure

- `tests/ui`, `tests/api` : tests
- `pages/` : Page Objects
- `fixtures/` : fixtures et données de test
- `AGENTS.md` : conventions suivies par l'agent
- `.github/skills/add-test/` : procédure pour ajouter un test
- `.github/workflows/` : intégration continue

## Ajouter un test

Dans VS Code, avec Copilot en mode Agent : `/add-test <fonctionnalité ou route>`.
L'agent analyse, propose des cas, attend votre choix, puis automatise et vérifie.

## Limites

Le site est public et partagé : une indisponibilité ou une publicité peut faire échouer un test sans régression réelle.
