# Suivi du projet

Mis à jour le 21 décembre 2026.

## Versions

- **0.12** (21 décembre 2026) : textes revus selon l'OQLF et le Système de design gouvernemental ; règles dans `docs/langue.md`.
- **0.11** (21 décembre 2026) : accueil de l'enseignant par étapes, version à côté du titre avec les 10 dernières modifications, date de mise à jour en bas, boutons d'aide « i », icônes et couleurs.
- **0.01** (21 décembre 2026) : première version numérotée. 18 savoirs, 215 questions, onglet Programme.

## État

- Prototype fonctionnel, données fictives dans le navigateur : 18 savoirs différents, 215 questions, non validées par les enseignants.
- Élève : un bloc par savoir de son niveau, progression, « À retenir », séries, missions.
- Enseignant : élèves, points difficiles (réussite par savoir, erreurs), missions, programme, banque, groupes.
- Page d'essai privée du propriétaire : https://claude.ai/artifact/WBTqseKwMfvpa5qF98CbCF
- `main` est la version en ligne : elle est mise à jour à chaque livraison. Branche de travail : `claude/festive-planck-wsn08i`.
- Version en ligne (GitHub Pages, branche `main`) : https://mathieuocp.github.io/francisation/

## Décisions du propriétaire

- Niveaux 1 à 4 ; une même classe réunit plusieurs niveaux, et l'élève change de niveau en cours d'année.
- Types : association, mots manquants, choix de réponse, cartes recto verso avec une amorce au verso.
- Portrait global et portrait par élève ; filtre par notion ; réussite par savoir.
- Connexion par initiales et code à 4 chiffres ; aucune donnée personnelle.
- PostgreSQL et serveur officiel plus tard ; méthode de remplacement d'ici là.
- Interface inspirée de Wooflash et de Plume (espace enseignant).
- À la connexion, l'élève voit les blocs de ses savoirs, entre dans un bloc, voit sa progression, puis s'exerce.
- Une interface permet de voir toute la matière et de choisir ce qui est proposé (onglet Programme).

- Numéro de version : départ à 0.01, +0.01 pour une modification mineure, +0.1 pour une majeure.
- La discussion « Projet de francisation » est la discussion principale du projet.

- Élèves faibles en lecture : interface simple, fonctions claires, icônes et couleurs partout. Ordinateur d'abord, mais tout doit marcher au téléphone.
- L'enseignante découvre la plateforme pendant qu'elle se construit : la guider (étapes, « i », dernières modifications) sans alourdir.
- Langue : s'appuyer sur les ressources officielles du Québec, dont l'OQLF (`docs/langue.md`).
- Chaque modification est mise en ligne dès qu'elle est prête, sans attendre de demande.

## Choix de Claude, à confirmer au besoin

- Numéro ajouté aux initiales (ML1, ML2). Blocage d'une minute après 5 codes erronés.
- « Réussi » : 80 % du premier coup sur les 10 dernières réponses, 3 réponses au minimum.
- La phonétique, la présentation matérielle et les textes entiers ne sont pas dans la liste.
- Homophones : absents du programme comme savoir aux niveaux 1 à 4 ; travaillés dans les blocs (tournez, tourner ; ces, ses).

## Prochaines étapes

1. Les enseignants essaient quelques blocs et commentent le style des questions.
2. Créer les exercices des 82 savoirs restants (`js/programme.js`), par lots : niveau 1 (10), 2 (16), 3 (28), 4 (28).
3. Ajout de questions par l'enseignant et importation CSV, comme dans Plume.
4. Serveur et PostgreSQL, quand ils seront disponibles.

## Questions ouvertes

- Rattacher les groupes et les NIP au « hub » de Plume, ou rester autonome?
- « FMT », entendu dans la première demande : autre clientèle à inclure?
- Garder le dépôt public?
