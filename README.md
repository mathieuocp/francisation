# Révision en francisation

Plateforme de révision des savoirs grammaticaux pour les élèves adultes en francisation, niveaux 1 à 4.
Prototype : 23 savoirs répartis selon le niveau, 257 questions, espace élève (révision espacée, missions, un thème par savoir) et espace enseignant (onglet Programme : 102 savoirs restent à créer).

**Essayer** : ouvrir `index.html` dans un navigateur. Rien à installer.
Élève : groupe `FRAN-1`, initiales `AB1` (niv. 1), `ML1` (2), `ML2` (3) ou `YT1` (4), code `1234`. Enseignant : code `0000`.

## Limites du prototype

- Les données restent dans le navigateur d'un seul appareil : les résultats d'un élève n'arrivent pas sur l'ordinateur de l'enseignant.
- Les codes ne protègent rien : tout est lisible dans le navigateur. **N'y inscrire aucun vrai élève.**
- Les questions sont à vérifier par les enseignants (onglet Banque).

## Fichiers

- `js/questions.js` : savoirs par niveau (`SAVOIRS`, avec les pages du programme), points travaillés, types d'erreurs, questions sur l'impératif.
- `js/questions-savoirs.js` : questions des autres savoirs.
- `js/programme.js` : savoirs du programme sans exercices, avec la page.
- `js/calcul.js` : correction, choix des questions, réussite (fonctions pures).
- `js/donnees.js` : seul accès aux données (objet `D`). C'est le fichier à remplacer pour PostgreSQL.
- `js/aide.js` : aide « i », étapes, version et dernières modifications. `js/icones.js` : icônes (Lucide, licence ISC).
- `js/app.js` : interface. `css/style.css` : style.
- `docs/programme/` : programme de 2015 (© Gouvernement du Québec), PDF et texte.
- `tests/test.js` : `node tests/test.js` (Playwright requis).

Source du contenu : Programme d'études Francisation, FGA, ministère de l'Éducation, du Loisir et du Sport, 2015.

Règles du projet : `CLAUDE.md`. État et prochaines étapes : `docs/suivi.md`.
