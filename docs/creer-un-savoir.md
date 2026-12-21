# Créer les exercices d'un savoir

1. Choisir le savoir dans `A_CREER` (`js/programme.js`). Relire la page du programme : ce qui est à reconnaître, à comprendre, à employer, et les exemples.
2. Vérifier la page des intentions de communication et du vocabulaire du niveau.
3. Ajouter le savoir à `SAVOIRS` (`js/questions.js`) : nom court, exemple, points (1 à 3) avec leur page, 1 à 3 lignes « À retenir ». Ajouter les points à `POINTS` et, au besoin, les erreurs à `ERREURS`.
4. Écrire 7 à 10 questions dans `js/questions-savoirs.js` : au moins 2 par point, au moins 3 types, et une carte pour parler si le savoir s'emploie à l'oral.
5. Vérifier la langue avec `docs/langue.md`. Relire chaque question comme un élève : une seule bonne réponse, consigne claire, situation réelle au Québec.
6. Retirer le savoir de `A_CREER`, lancer les tests, regarder les captures, mettre à jour `docs/suivi.md`.

Travailler par lots de 4 à 6 savoirs d'un même niveau. Attendre les commentaires des enseignants sur un lot avant de généraliser un nouveau type d'exercice.
Ne pas changer l'identifiant d'une question existante : les résultats y sont rattachés. Ajouter les nouvelles à la fin du bloc.

## Modifier une question existante

Si le sens ou le texte change, l’approbation de l’enseignante ne vaut plus : ajouter le numéro de la question à une nouvelle conversion dans `charger()` (`js/donnees.js`).
