# Démarche

## Préparation et outils

J'ai préparé le plan, une première version des conventions et du skill avec l'aide de Claude (chat), puis développé avec GitHub Copilot (mode Agent) dans VS Code. Les conventions sont dans `AGENTS.md`, le skill dans `.github/skills/add-test/`.

## Façon de travailler avec l'agent

- Des conventions écrites avant le code : sélecteurs, tests indépendants, pas d'attente fixe, vérification du `responseCode` en plus du statut HTTP.
- Un plan demandé avant la configuration du projet.
- Des demandes ciblées, un test à la fois.

## Skill `add-test`

Il enchaîne quatre étapes : analyser la fonctionnalité ou la route, proposer des cas, automatiser le cas retenu, vérifier. Il impose un arrêt après les propositions, pour que le choix reste le mien, et interdit d'affaiblir une assertion pour faire passer un test.

Test réalisé avec le skill : **recherche de produit, `POST /api/searchProduct`** (dossier `tests/api`).

## Choix des tests

- API : un cas d'erreur (recherche sans paramètre), un contrôle de la liste des produits, et le cycle de vie d'un compte avec nettoyage.
- UI : l'inscription et l'ajout au panier, deux parcours essentiels d'une boutique.

## Points de vigilance

Le site est public et partagé : publicités et indisponibilités peuvent rendre les tests instables. Les données de compte doivent être uniques et supprimées après chaque test.
