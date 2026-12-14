---
name: add-test
description: Ajouter un test UI ou API à ce projet Playwright (analyse, proposition de cas, automatisation). À utiliser dès qu'on demande de tester une fonctionnalité ou une route d'automationexercise.com.
---

# Ajouter un test

Cible demandée : celle indiquée dans le message

## 1. Analyser

- Route API : lire sa description sur https://automationexercise.com/api_list, puis l'appeler avec `curl` pour observer la réponse réelle.
- Toujours explorer Context7 MCP pour avoir la documentation à jour des outils utilisés.
- Fonctionnalité UI : explorer la page réelle avec les outils Playwright MCP (`browser_navigate`, `browser_snapshot`). Si ces outils sont indisponibles, le dire et s'arrêter : ne pas deviner les sélecteurs.
  - Relever rôles et noms accessibles. Vérifier qu'un attribut `data-qa` existe avant de l'utiliser.
  - Signaler tout obstacle (fenêtre de consentement, publicité) et sa gestion actuelle dans `fixtures/`.
  - Les valeurs observées (nombre de résultats, prix, libellés) décrivent l'état du site à cet instant : elles ne servent jamais d'assertions.
- Lire les tests, Page Objects et fixtures existants pour les réutiliser.
- Résumer les constats, dont les écarts entre documentation et comportement.

## 2. Proposer

Présenter 3 à 5 cas dans un tableau : titre, type (nominal/erreur), valeur, risque d'instabilité. Recommander un cas.
**S'arrêter et attendre le choix de l'utilisateur avant d'écrire du code.**

## 3. Automatiser

Implémenter uniquement le cas retenu, en suivant AGENTS.md.

Pour un test UI, dans cet ordre :

1. Lire les classes de `pages/`.
2. Créer ou compléter les Page Objects nécessaires. Locators : rôle et nom exact, puis `data-qa`, puis CSS en dernier recours. Pas de regex large, pas de libellé dépendant de la langue.
3. Les exposer par une fixture dans `fixtures/`.
4. Écrire le test dans `tests/ui/`, sans aucun sélecteur.
5. Les obstacles récurrents (fenêtre de consentement) se traitent dans une fixture commune, avec `page.addLocatorHandler()`, jamais par un clic dans chaque test.

## 4. Vérifier

- Lancer `npm run lint`, `npm run format:check` et `npm run typecheck`, puis le test avec `--repeat-each=3`. Corriger avec `npm run format` et `npm run lint:fix`, jamais avec `eslint-disable`.
- Un locator trouvé par exploration n'est valide que s'il a passé le test.
- En cas d'échec, chercher la cause. Ne jamais affaiblir une assertion ni ajouter de délai fixe pour passer au vert.
- Terminer par : fichiers modifiés, résultat d'exécution, limites connues.
