# Révision en francisation : consignes

Projet du Centre d'éducation des adultes. **Séparé des formations du SAE** (chariot, pont, chargeur, camion-grue) : n'en reprendre ni les règles ni les textes.

- Chaque question respecte le programme de 2015 : niveau, savoir (page dans `SAVOIRS`), intention de communication, vocabulaire du niveau. Ne pas inventer une exigence.
- L'accueil de l'élève montre un bloc par savoir de son niveau ; un savoir n'apparaît jamais à un niveau où le programme ne le prescrit pas (ex. pronoms compléments : à partir du niveau 3).
- Reconnaître et employer sont deux exigences différentes : vérifier le verbe utilisé dans le programme pour le niveau.
- Textes à l'écran : courts, « vous », français du Québec, compréhensibles au niveau visé.
- Aucun renseignement personnel : initiales numérotées et code à 4 chiffres seulement. Dépôt public : jamais de vraies données.
- L'interface lit et écrit seulement par l'objet `D` (`js/donnees.js`), pour le passage à PostgreSQL.
- Une mauvaise réponse prévisible porte un code de `ERREURS`.
- Les cartes recto verso sont une autoévaluation : jamais dans le taux de réussite.
- Après chaque changement : `node tests/test.js [dossier de captures]`, puis regarder les captures.
