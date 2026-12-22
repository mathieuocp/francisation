# Suivi du projet

Mis à jour le 22 décembre 2026.

## Versions

- **0.87** (22 décembre 2026) : savoirs offerts à un seul élève, à la demande du propriétaire. Le choix du groupe (Programme) reste la base ; la fiche de l'élève permet des exceptions (`exceptions` dans `js/donnees.js`). L'onglet Programme montre les élèves qui ont une exception. Une exception est gardée même si le choix du groupe change. Retour au choix du groupe en un bouton ; aucun résultat effacé. Programme : une case en haut choisit ou retire tous les savoirs du niveau pour le groupe.
- **0.77** (22 décembre 2026) : progression pour encourager l'élève, à la demande du propriétaire : questions réussies sur le total, à l'accueil (tout le niveau) et à la fin d'une série (thème ou niveau, avec le gain). Quantité plutôt que pourcentage, plus facile à comprendre. Une question réussie du premier coup une fois reste comptée : la barre ne recule jamais. Remplace la décision de la version 0.14 pour l'accueil ; la liste des thèmes reste sans progression.
- **0.67** (22 décembre 2026) : « À propos » : raison d'être formulée de manière positive, à la demande du propriétaire : pratiquer, se rappeler, s'améliorer (plutôt qu'oublier).
- **0.66** (22 décembre 2026) : pratique du jour terminée : thème gris « Révisé aujourd'hui », puis « Thème suivant » ou « Pratiquer de nouveau » (accueil, liste des thèmes, thème, fin de série).
- **0.56** (22 décembre 2026) : « À propos » : raison d'être réécrite sur un ton plus chaleureux, à la demande du propriétaire.
- **0.55** (22 décembre 2026) : page « Guide » en bas de chaque écran : quatre étapes pour l'élève, une phrase par onglet pour l'enseignante, imprimable.
- **0.45** (22 décembre 2026) : niveau 1 complet (sauf la phonétique), huit savoirs et 68 questions (alphabet et chiffres ; féminin des professions ; féminin des nationalités ; quoi, qu'est-ce que ; heure, date, abréviations ; moi, toi ; et ; ordre des mots) ; lexique du projet ; « Points difficiles » : un savoir par ligne.
- **0.35** (22 décembre 2026) : associations : la réponse n'est jamais en face de son mot (signalé par le propriétaire sur iPhone, Safari).
- **0.34** (21 décembre 2026) : répétition espacée : date de retour de chaque question, « À réviser aujourd'hui », « Mes dates », prochaine date à la fin de chaque série, retards visibles pour l'enseignante ; page « À propos » ; accueil de l'élève en cartes numérotées, thèmes et parties à l'intérieur, consigne courte dans chaque section.
- **0.24** (21 décembre 2026) : niveau 1, cinq savoirs et 42 questions (poser une question ; où, d'où, comment, combien ; c'est ; les nombres ; je, tu, il, elle, vous) ; pays d'origine des élèves ; impératif du niveau 3 simplifié ; écoute des réponses à l'imparfait, niveau 3.
- **0.14** (21 décembre 2026) : accueil de l'élève sans progression ; dans un thème, « Pratiquer tout le thème » et « Pratiquer une seule partie » séparés.
- **0.13** (21 décembre 2026) : programme de 2015 au dépôt ; questions comparées avec le programme (35 textes corrigés, pages, intentions et types d'erreurs) ; 25 savoirs oubliés ajoutés à la liste à créer ; défauts trouvés par le testeur corrigés (essai de l'enseignante non enregistré, envoi en double, associations, moyennes, confirmations, clavier).
- **0.12** (21 décembre 2026) : textes revus selon l'OQLF et le Système de design gouvernemental ; règles dans `docs/langue.md`.
- **0.11** (21 décembre 2026) : accueil de l'enseignant par étapes, version à côté du titre avec les 10 dernières modifications, date de mise à jour en bas, boutons d'aide « i », icônes et couleurs.
- **0.01** (21 décembre 2026) : première version numérotée. 18 savoirs, 215 questions, onglet Programme.

## État

- Prototype fonctionnel, données fictives dans le navigateur : 31 savoirs différents, 325 questions, non validées par les enseignants.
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
- **Un seul chemin à l'accueil de l'élève** : trois catégories (« À réviser », « Nouveau », « Au choix ») et des cartes numérotées. Nouveau : missions à faire et prochain thème jamais pratiqué, calculés à partir des réponses. Jamais des missions et une liste de thèmes côte à côte. En entrant : faire le tout en haut ; en bas, choisir un seul thème ou une seule partie.
- **Dire quoi faire** : chaque écran et chaque section porte une consigne en peu de mots. Une icône ou une couleur ne remplace pas la consigne.
- **Pratique du jour terminée** (22 décembre 2026) : le dire en gris avec un crochet et des mots, puis proposer deux choix : passer à un autre thème ou pratiquer de nouveau. Rien n'est bloqué. Règle : aucune question à revoir, et toutes les parties terminées aujourd'hui ou les questions dues révisées (`revu` dans `js/app.js`) ; remis à zéro chaque jour. La suite proposée suit l'ordre de l'accueil : à revoir, mission, nouveau thème.
- L'état d'achèvement se voit à l'intérieur du thème, jamais à l'accueil de l'élève. Les deux façons de pratiquer (tout, une partie) doivent être clairement séparées.
- À l'écran, l'élève lit « thème » et « partie » ; l'enseignante lit « savoir » et « point », comme dans le programme.
- Une interface permet de voir toute la matière et de choisir ce qui est proposé (onglet Programme).

- Numéro de version : départ à 0.01, +0.01 pour une modification mineure, +0.1 pour une majeure.
- **Lexique** (22 décembre 2026) : les mots sont fixés dans `LEXIQUE` (`js/aide.js`), affichés à l'accueil enseignant. Parcours = suite de missions dans un ordre choisi ; pas encore créé.
- **Mode construction** (22 décembre 2026) : bâtir d'abord la matière (savoirs, points, questions). Ne pas développer les missions ni les parcours pour l'instant.
- La discussion « Projet de francisation » est la discussion principale du projet.

- Élèves faibles en lecture : interface simple, fonctions claires, icônes et couleurs partout. Ordinateur d'abord, mais tout doit marcher au téléphone.
- L'enseignante découvre la plateforme pendant qu'elle se construit : la guider (étapes, « i », dernières modifications) sans alourdir.
- Langue : s'appuyer sur les ressources officielles du Québec, dont l'OQLF (`docs/langue.md`).
- Chaque modification est mise en ligne dès qu'elle est prête, sans attendre de demande.

- **Mémorisation : demande centrale.** Répétition espacée comme Wooflash, principes de Steve Masson. L'élève sait ce qu'il a fait, quand, et quand revenir ; un message lui donne la date après chaque série. Voir `docs/memorisation.md`.
- Le programme de 2015 est au dépôt et se consulte à chaque demande qui touche le contenu.
- Rôles exigés : coordonnateur, programmeur, illustrateur, testeur, réviseur linguistique et pédagogique (voir `CLAUDE.md`).

- Page « Guide » (`GUIDE` dans `js/aide.js`) : courte, sans visite animée. À mettre à jour quand un onglet ou le trajet de l'élève change.
- Page « À propos » (`js/apropos.js`) : raison d'être, programme et version, principes, vérification humaine, usage de l'IA et limites, références. À tenir à jour quand une règle, une source ou un mécanisme change. Ne jamais y dire qu'une question est vérifiée si elle ne l'est pas.

## Choix de Claude, à confirmer au besoin

- Délais de révision : 1, 3, 7, 14, 30 et 60 jours (`DELAIS` dans `js/calcul.js`). Une erreur ramène au lendemain. Les jours sans cours ne sont pas pris en compte.
- Numéro ajouté aux initiales (ML1, ML2). Blocage d'une minute après 5 codes erronés.
- « Réussi » : 80 % du premier coup sur les 10 dernières réponses, 3 réponses au minimum.
- La phonétique, la présentation matérielle et les textes entiers ne sont pas dans la liste.
- Homophones : absents du programme comme savoir aux niveaux 1 à 4 ; travaillés dans les blocs (tournez, tourner ; ces, ses).

## Prochaines étapes

1. Les enseignants essaient quelques blocs et commentent le style des questions.
2. Créer les exercices des 94 savoirs restants (`js/programme.js`), par lots : niveau 2 (20), 3 (37), 4 (37). Le niveau 1 est complet, sauf la phonétique. Prochain lot, niveau 2 : il y a, indicatif présent, prépositions de lieu, poser une question.
3. Mission réunissant plusieurs savoirs (une mission porte sur un seul savoir pour l'instant).
4. Ajout de questions par l'enseignant et importation CSV, comme dans Plume.
5. Serveur et PostgreSQL, quand ils seront disponibles. Un rappel envoyé à l'élève (courriel, téléphone) exigerait un renseignement personnel : à décider avec le centre.

## Décidé le 21 décembre 2026

- Notions prescrites à l'oral seulement (imparfait, niveau 3 ; « Prenez-le pas », niveau 4) : garder les questions, avec écoute.
- Impératif, niveau 3 : s'en tenir à des phrases simples et connues (« Passe-moi… », « Donnez-moi… »).
- Niveau 1 : l'élève reconnaît l'impératif, il ne l'emploie pas.
- Pays les plus représentés chez les élèves : Colombie, Mexique, Guatemala, Philippines, île Maurice, Maroc. Les employer d'abord dans les exemples. 31 pays en tout : varier.
- Dépôt public pour l'instant ; à revoir avant de vrais élèves. Groupes et codes propres à la plateforme, sans lien avec Plume.

## Reste du rapport du testeur

- Mission arrêtée puis bloc terminé avec « Continuer » : la mission reste à faire.
- Recharger la page pendant une série : les réponses sont gardées, mais il faut se reconnecter.
- Points difficiles : un élève par colonne. Au-delà d'environ 10 élèves du même niveau, le tableau défile vers le côté ; le nom du savoir reste visible.
- Le bouton Retour du navigateur quitte le site.
- Mission refaite : l'enseignante voit le premier résultat seulement.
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

- Les approbations restent dans le navigateur de l'enseignante, sans date ni initiales. Pour prouver la vérification, il faudra le serveur.
- La fin des règles de gestion du propriétaire (message coupé à « Ce que je… »).
