# Suivi du projet

Mis à jour le 21 décembre 2026.

## Versions

- **0.24** (21 décembre 2026) : niveau 1, cinq savoirs et 42 questions (poser une question ; où, d'où, comment, combien ; c'est ; les nombres ; je, tu, il, elle, vous) ; pays d'origine des élèves ; impératif du niveau 3 simplifié ; écoute des réponses à l'imparfait, niveau 3.
- **0.14** (21 décembre 2026) : accueil de l'élève sans progression ; dans un thème, « Pratiquer tout le thème » et « Pratiquer une seule partie » séparés.
- **0.13** (21 décembre 2026) : programme de 2015 au dépôt ; questions comparées avec le programme (35 textes corrigés, pages, intentions et types d'erreurs) ; 25 savoirs oubliés ajoutés à la liste à créer ; défauts trouvés par le testeur corrigés (essai de l'enseignante non enregistré, envoi en double, associations, moyennes, confirmations, clavier).
- **0.12** (21 décembre 2026) : textes revus selon l'OQLF et le Système de design gouvernemental ; règles dans `docs/langue.md`.
- **0.11** (21 décembre 2026) : accueil de l'enseignant par étapes, version à côté du titre avec les 10 dernières modifications, date de mise à jour en bas, boutons d'aide « i », icônes et couleurs.
- **0.01** (21 décembre 2026) : première version numérotée. 18 savoirs, 215 questions, onglet Programme.

## État

- Prototype fonctionnel, données fictives dans le navigateur : 23 savoirs différents, 257 questions, non validées par les enseignants.
- Élève : un thème par savoir de son niveau ; dans le thème : progression, « À retenir », séries, missions.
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
- L'état d'achèvement se voit à l'intérieur du thème, jamais à l'accueil de l'élève. Les deux façons de pratiquer (tout, une partie) doivent être clairement séparées.
- À l'écran, l'élève lit « thème » et « partie » ; l'enseignante lit « savoir » et « point », comme dans le programme.
- Une interface permet de voir toute la matière et de choisir ce qui est proposé (onglet Programme).

- Numéro de version : départ à 0.01, +0.01 pour une modification mineure, +0.1 pour une majeure.
- La discussion « Projet de francisation » est la discussion principale du projet.

- Élèves faibles en lecture : interface simple, fonctions claires, icônes et couleurs partout. Ordinateur d'abord, mais tout doit marcher au téléphone.
- L'enseignante découvre la plateforme pendant qu'elle se construit : la guider (étapes, « i », dernières modifications) sans alourdir.
- Langue : s'appuyer sur les ressources officielles du Québec, dont l'OQLF (`docs/langue.md`).
- Chaque modification est mise en ligne dès qu'elle est prête, sans attendre de demande.

- Le programme de 2015 est au dépôt et se consulte à chaque demande qui touche le contenu.
- Rôles exigés : coordonnateur, programmeur, illustrateur, testeur, réviseur linguistique et pédagogique (voir `CLAUDE.md`).

## Choix de Claude, à confirmer au besoin

- Numéro ajouté aux initiales (ML1, ML2). Blocage d'une minute après 5 codes erronés.
- « Réussi » : 80 % du premier coup sur les 10 dernières réponses, 3 réponses au minimum.
- La phonétique, la présentation matérielle et les textes entiers ne sont pas dans la liste.
- Homophones : absents du programme comme savoir aux niveaux 1 à 4 ; travaillés dans les blocs (tournez, tourner ; ces, ses).

## Prochaines étapes

1. Les enseignants essaient quelques blocs et commentent le style des questions.
2. Créer les exercices des 102 savoirs restants (`js/programme.js`), par lots : niveau 1 (8), 2 (20), 3 (37), 4 (37). Après les commentaires de l'enseignante sur le lot du niveau 1 : premier lot du niveau 2 (il y a, indicatif présent, prépositions de lieu, poser une question).
3. Ajout de questions par l'enseignant et importation CSV, comme dans Plume.
4. Serveur et PostgreSQL, quand ils seront disponibles.

## Décidé le 21 décembre 2026

- Notions prescrites à l'oral seulement (imparfait, niveau 3 ; « Prenez-le pas », niveau 4) : garder les questions, avec écoute.
- Impératif, niveau 3 : s'en tenir à des phrases simples et connues (« Passe-moi… », « Donnez-moi… »).
- Niveau 1 : l'élève reconnaît l'impératif, il ne l'emploie pas.
- Pays les plus représentés chez les élèves : Colombie, Mexique, Guatemala, Philippines, île Maurice, Maroc. Les employer d'abord dans les exemples. 31 pays en tout : varier.
- Dépôt public pour l'instant ; à revoir avant de vrais élèves. Groupes et codes propres à la plateforme, sans lien avec Plume.

## Reste du rapport du testeur

- Mission arrêtée puis bloc terminé avec « Continuer » : la mission reste à faire.
- Recharger la page pendant une série : les réponses sont gardées, mais il faut se reconnecter.
- Points difficiles : 10 savoirs entrent dans la largeur à l'ordinateur. Au-delà (niveau 1 complet : 18), il faudra une autre présentation.
- Au téléphone, les longues options des listes sont coupées.
- Pas essayé : vrai téléphone ou tablette, Safari, Firefox, son réel, lecteur d'écran, collage dans Excel.

## Demandé pour plus tard : animer un petit groupe

Demande du 21 décembre 2026, **pas essentielle maintenant**, mais à garder en tête dans les choix de développement.

- En visioconférence, l'enseignante montre un exercice à l'écran comme le voit l'élève. Possible dès maintenant avec le compte d'un élève fictif (ses réponses entrent dans les résultats du groupe) ou l'essai d'une question.
- Jeu questionnaire de groupe : une question à la fois à l'écran partagé ; chaque élève répond sur son appareil ; puis le nombre de réponses à chaque choix et un résumé par question et par savoir.
- **Anonyme** : aucun nom, aucun classement, aucun chronomètre. Le but est d'informer l'enseignante, pas de cibler une personne. Petits groupes : une réponse isolée peut se deviner ; prévoir de cacher la répartition à l'écran partagé.
- Exige le serveur (réponses de plusieurs appareils en direct). À prévoir dans PostgreSQL : une séance, un code d'accès temporaire, des réponses sans lien avec l'élève.
- Réutilise la banque : choix et mots manquants à choisir conviennent sans changement.

## Questions ouvertes

- La fin des règles de gestion du propriétaire (message coupé à « Ce que je… »).
