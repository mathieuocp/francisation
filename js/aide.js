/* Textes d'aide de l'espace enseignant : deux ou trois phrases courtes, sans jargon. */
const AIDE = {
  essai: ['Essayer sans code', 'Ces boutons ouvrent la plateforme avec des élèves fictifs. Vous pouvez tout essayer sans rien briser.'],
  etapes: ['Par où commencer', 'Suivez les étapes dans l’ordre la première fois. Ensuite, passez par les onglets du haut. Le bouton « i » explique chaque partie.'],
  resultats: ['Résultats par élève', '« Réussite » compte aussi les erreurs corrigées à la fin de la série. « 1er coup » compte seulement les bonnes réponses du premier essai. Pour changer le niveau d’un élève, choisissez le nouveau niveau dans la liste.'],
  chaleur: ['Réussite par savoir', 'Orange : à travailler. Vert : réussi. Le chiffre est la réussite du premier coup sur les 10 dernières réponses. « Ensemble » est la moyenne des élèves. Choisissez le titre d’une colonne pour voir les élèves et leur créer une mission.'],
  erreurs: ['Erreurs fréquentes', 'La plateforme reconnaît le type d’erreur à partir de la réponse choisie ou écrite. La phrase en gris est un rappel à donner aux élèves.'],
  mission: ['Nouvelle mission', 'Une mission est une série de questions que vous envoyez aux élèves. Elle apparaît en haut de leur accueil. Chacun reçoit les questions de son niveau. La série est plus courte s’il y a moins de questions. Seuls les élèves qui ont ce savoir au programme sont proposés.'],
  envoyees: ['Missions envoyées', 'Le signe ✓ indique que l’élève a terminé. Le chiffre donne ses bonnes réponses du premier coup. Un élève disparaît de la liste si la mission ne convient plus à son niveau.'],
  programme: ['Savoirs avec exercices', 'Une case cochée : le groupe voit ce savoir à l’accueil. Une case vide : il ne le voit pas, mais vous pouvez encore l’utiliser dans une mission.'],
  creer: ['Savoirs à créer', 'Ces savoirs sont dans le programme, mais ils n’ont pas encore d’exercices. Les élèves ne les voient pas.'],
  banque: ['Vérifier les questions', 'Vérifiez trois choses : une seule bonne réponse, des mots du niveau, une situation réaliste. Choisissez ensuite « Approuvée » ou « Retirée ». Une question à vérifier reste visible pour les élèves. Une question retirée ne l’est plus.'],
  ajout: ['Ajouter un élève', 'Choisissez un code à 4 chiffres et donnez-le à l’élève. Un numéro s’ajoute aux initiales : ML1, ML2. Donnez aussi ce numéro et le code du groupe.'],
  groupe: ['Créer un groupe', 'Les élèves écrivent le code du groupe pour se connecter. Choisissez un code court, par exemple FRAN-2.'],
  fiche: ['Savoirs de l’élève', 'Ouvrez un savoir pour voir ses points. « Réussi » : 80 % ou plus du premier coup, avec au moins 3 réponses.']
};
/* Première visite : [icône, couleur, titre, phrase, bouton, onglet]. Sans onglet : essai par niveau. */
const ETAPES = [
  ['essai', 1, 'Essayez comme un élève', 'Choisissez un niveau. Vos réponses ne sont pas enregistrées.'],
  ['banque', 4, 'Vérifiez les questions', 'Approuvez les bonnes, retirez les autres.', 'Voir les questions', 'banque'],
  ['programme', 3, 'Choisissez les savoirs', 'Cochez ce que votre groupe doit voir.', 'Choisir les savoirs', 'programme'],
  ['mission', 2, 'Envoyez une mission', 'Donnez une série de questions à vos élèves.', 'Créer une mission', 'missions'],
  ['points', 5, 'Suivez les résultats', 'Voyez ce qui est réussi et ce qui est à travailler.', 'Voir les résultats', 'points']
];
/* Modifications du projet, la plus récente en premier : [version, date, texte]. La première donne la version et la date affichées ; l'écran montre les 10 premières. */
const MODIFS = [
  ['0.24', '2026-12-21', 'Niveau 1 : cinq nouveaux thèmes et 42 questions pour se présenter.'],
  ['0.24', '2026-12-21', 'Pays d’origine : Colombie, Mexique, Guatemala, Philippines, île Maurice et Maroc.'],
  ['0.24', '2026-12-21', 'Imparfait, niveau 3 : le bouton Écouter lit aussi les réponses.'],
  ['0.24', '2026-12-21', 'Impératif, niveau 3 : questions simplifiées selon le programme.'],
  ['0.14', '2026-12-21', 'Accueil de l’élève : choix d’un thème seulement. La progression est à l’intérieur du thème.'],
  ['0.14', '2026-12-21', 'Dans un thème, deux sections séparées : pratiquer tout le thème, ou une seule partie.'],
  ['0.13', '2026-12-21', 'Questions comparées une à une avec le programme de 2015 : 35 corrigées.'],
  ['0.13', '2026-12-21', 'Onglet Programme : 25 savoirs ajoutés à la liste à créer, avec les limites du programme.'],
  ['0.13', '2026-12-21', 'Essai d’un niveau par l’enseignante : ses réponses ne comptent plus dans les résultats.'],
  ['0.13', '2026-12-21', 'Associations : on peut commencer par la gauche ou par la droite.'],
  ['0.13', '2026-12-21', 'Missions : pas d’envoi en double, confirmation avant de supprimer.'],
  ['0.13', '2026-12-21', 'Banque : l’explication vue par l’élève est affichée.'],
  ['0.12', '2026-12-21', 'Textes revus selon l’Office québécois de la langue française et le gouvernement du Québec.'],
  ['0.11', '2026-12-21', 'Numéro de version à côté du titre et liste des dernières modifications.'],
  ['0.11', '2026-12-21', 'Images et couleurs pour les savoirs, les onglets et les boutons.'],
  ['0.11', '2026-12-21', 'Boutons d’aide « i » dans l’espace enseignant.'],
  ['0.11', '2026-12-21', 'Page d’accueil de l’enseignant : les étapes pour commencer.'],
  ['0.01', '2026-12-21', 'Onglet Programme : choisir les savoirs que chaque groupe voit.'],
  ['0.01', '2026-12-21', 'Ponctuation ajoutée aux niveaux 2 et 3.'],
  ['0.01', '2026-12-21', 'Accueil de l’élève : un bloc par savoir de son niveau, avec sa progression.'],
  ['0.01', '2026-12-21', 'Premier prototype : l’impératif présent, niveaux 1 à 4.']
];
