---
name: add-test
description: Ajouter un test UI ou API à ce projet Playwright (analyse, proposition de cas, automatisation). À utiliser dès qu'on demande de tester une fonctionnalité ou une route d'automationexercise.com.
---

# Ajouter un test

Cible demandée : celle indiquée dans le message

## 1. Analyser
- Route API : lire sa description sur https://automationexercise.com/api_list, puis l'appeler avec `curl` pour observer la réponse réelle.
- Fonctionnalité UI : explorer la page réelle et relever les sélecteurs existants. Ne pas les deviner.
- Lire les tests, Page Objects et fixtures existants pour les réutiliser.
- Résumer les constats, dont les écarts entre documentation et comportement.

## 2. Proposer
Présenter 3 à 5 cas dans un tableau : titre, type (nominal/erreur), valeur, risque d'instabilité. Recommander un cas.
**S'arrêter et attendre le choix de l'utilisateur avant d'écrire du code.**

## 3. Automatiser
Implémenter uniquement le cas retenu, en suivant AGENTS.md.

Pour un test UI, dans cet ordre :
1. Lire les classes de `pages/`.
2. Créer ou compléter les Page Objects nécessaires.
3. Les exposer par une fixture dans `fixtures/`.
4. Écrire le test dans `tests/ui/`, sans aucun sélecteur.

## 4. Vérifier
- Lancer `npx tsc --noEmit`, puis le test avec `--repeat-each=3`.
- En cas d'échec, chercher la cause. Ne jamais affaiblir une assertion ni ajouter de délai fixe pour passer au vert.
- Terminer par : fichiers modifiés, résultat d'exécution, limites connues.