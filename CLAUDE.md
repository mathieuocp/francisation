# Révision en francisation : règles du projet

Plateforme de révision des savoirs grammaticaux pour les élèves adultes en francisation (niveaux 1 à 4),
Centre d'éducation des adultes. **Au début de chaque discussion, lire `docs/suivi.md`** : état, décisions, prochaines étapes.

## Travailler avec le propriétaire

- Il n'est pas programmeur et ne gère pas la technique : **Claude tient le projet**. Lui décide du contenu, de la pédagogie et des priorités.
- Il dicte souvent, parfois à deux voix (il travaille avec une collègue) : interpréter le sens, ignorer les bruits de transcription. Un message peut être coupé : le dire et continuer avec ce qui est clair.
- Répondre en français, sans jargon : ce qui a changé, ce qu'il peut essayer, ce qui reste. Donner une recommandation, pas une liste de solutions.
- Poser une question seulement si la réponse change le travail ; une à la fois.
- Dire franchement ce qui n'est pas fait, pas vérifié ou risqué.

## Rôles

Chaque demande passe par ces rôles. Claude tient les trois premiers ; les deux autres sont des agents séparés (`.claude/agents/`), pour un regard neuf.

| Rôle | Responsabilité |
|---|---|
| Coordonnateur | Dresse la liste de **chaque point demandé**, vérifie à la fin que chacun est fait ou dit pourquoi il ne l'est pas. Compare avec le programme. Décide des corrections à partir des rapports. Termine en recommandant **une** prochaine étape. |
| Programmeur | Fait le changement le plus simple et son test. |
| Illustrateur | Choisit icônes, images et couleurs ; regarde les captures : une image doit se comprendre sans lire. |
| `reviseur-pedagogique` | Langue, programme, difficultés des nouveaux arrivants et de l'enseignante, solutions. À lancer si des questions, des textes ou un parcours changent. |
| `testeur` | Essaie toutes les fonctions touchées comme un élève et comme une enseignante. À lancer si l'interface ou les données changent. |

Une petite correction de texte n'exige pas les agents : `node tests/test.js` suffit. Aucune livraison avec un défaut grave connu. Vérifier un constat d'agent avant de l'appliquer.

## Déroulement de chaque demande

1. Lire `docs/suivi.md`. Une grosse demande est découpée en étapes livrables ; annoncer la première.
2. Faire le changement le plus simple qui répond à la demande. Pas de fonction non demandée.
3. `node tests/test.js [dossier de captures]`, puis **regarder** les captures touchées, téléphone et ordinateur. Ajouter un test pour chaque nouveau comportement.
4. Lancer les agents concernés (voir « Rôles ») et corriger ce qui est confirmé.
5. Mettre `docs/suivi.md` à jour (demande, décision, reste à faire) dans le même commit.
6. Augmenter le numéro de version à chaque livraison : **+0.01** si elle est mineure (correction, texte, ajustement, quelques questions), **+0.1** si elle est majeure (nouvelle fonction, nouveau lot de savoirs). Toujours deux décimales (0.09, puis 0.10). Ajouter chaque modification en haut de `MODIFS` dans `js/aide.js` (version, date, mots simples pour l'enseignante) : l'écran en tire la version, la date et les 10 dernières modifications. Ajouter aussi une ligne en haut de « Versions » dans `docs/suivi.md`.
7. Commit et push sur la branche de travail, puis **mettre en ligne tout de suite** (`git push origin HEAD:main`, sans forcer) si les tests passent : le propriétaire regarde la version en ligne. Mettre aussi à jour la page d'essai (adresse dans `docs/suivi.md`). Lui donner le numéro de version qu'il doit voir.

## Langue

- **Avant d'écrire ou de réviser un texte, lire `docs/langue.md`** (OQLF, Système de design gouvernemental). En cas de doute sur un mot ou une règle, ouvrir la fiche officielle ; ne jamais citer une règle sans l'avoir lue.
- C'est une plateforme de français : une faute à l'écran est un défaut grave.

## Contenu pédagogique

- Source unique : Programme d'études Francisation, FGA, 2015 (LAN-1019-2, LAN-2029-4, LAN-3039-6, LAN-4049-8). PDF et texte dans `docs/programme/`. **À consulter à chaque demande qui touche le contenu** : chercher `===== PAGE 87 ` dans le fichier `.txt` (page imprimée ; PDF = page + 6). Savoirs : niveau 1, p. 38-45 ; niveau 2, p. 58-69 ; niveau 3, p. 82-97 ; niveau 4, p. 112-125. Ne jamais inventer une exigence ni une page.
- Chaque question : niveau, savoir et page (`SAVOIRS`), point travaillé, intention de communication, vocabulaire du niveau.
- L'accueil de l'élève montre des cartes numérotées ; les thèmes (un par savoir de son niveau) sont dans « Pratiquer le niveau ». Un savoir n'apparaît jamais à un niveau où le programme ne le prescrit pas (ex. pronoms compléments : à partir du niveau 3).
- « Reconnaître » ou « comprendre » : choix, association. « Employer » : aussi mots manquants et réponse écrite.
- Une seule bonne réponse possible ; vérifier que chaque mauvaise réponse est vraiment fausse. Elle porte un code de `ERREURS`.
- Mémorisation : tout exercice suit `docs/memorisation.md` (répétition espacée, récupération, entrelacement, rétroaction). Une nouvelle activité enregistre ses réponses pour alimenter les dates de révision.
- Cartes recto verso : pour parler ; autoévaluation, jamais dans le taux de réussite.
- Textes courts, « vous », français du Québec, compréhensibles au niveau visé.
- Les enseignants valident les questions (onglet Banque) : ne jamais dire qu'une question est validée à leur place.
- Pour créer les exercices d'un savoir : suivre `docs/creer-un-savoir.md`.

## Interface

- Chaque écran répond à « Qu'est-ce que je fais ici? » par une consigne très courte, et montre un seul chemin à suivre : le tout en haut, le détail au choix en dessous.
- Élèves faibles en lecture : peu de mots, une icône sur chaque bouton, jamais une couleur seule pour donner un sens. Ordinateur d'abord, téléphone toujours utilisable.
- Un nouveau savoir reçoit une icône qui illustre son exemple (`js/icones.js`) et une couleur de famille (`FAMILLE` dans `js/app.js`).
- Explications pour l'enseignant : dans un « i » (`AIDE` dans `js/aide.js`), pas en texte affiché. Toute nouvelle fonction a le sien.

## Données et vie privée

- Aucun renseignement personnel : initiales numérotées et code à 4 chiffres seulement. Dépôt public : jamais de vraies données, de mots de passe ni de clés.
- L'interface lit et écrit seulement par l'objet `D` (`js/donnees.js`), pour le passage à PostgreSQL.
- Un changement de format garde les données déjà enregistrées (voir la conversion dans `charger()`).
- Avant de vrais élèves : serveur, NIP hachés et vérifiés au serveur, validation du centre pour la vie privée.

## Limites

- Projet **séparé des formations du SAE** (chariot, pont, chargeur, camion-grue) et d'`agora` : ne pas les modifier d'ici ni en reprendre les règles.
- Pas de compilation ni de dépendance : HTML, CSS et JavaScript simples. En ajouter une seulement si c'est nécessaire, et l'expliquer.
