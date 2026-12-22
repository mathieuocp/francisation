/* Textes d'aide de l'espace enseignant : deux ou trois phrases courtes, sans jargon. */
const AIDE = {
  essai: ['Essayer sans code', 'Ces boutons ouvrent la plateforme avec des élèves fictifs. Vous pouvez tout essayer sans rien briser.'],
  etapes: ['Par où commencer', 'Suivez les étapes dans l’ordre la première fois. Ensuite, passez par les onglets du haut. Le bouton « i » explique chaque partie.'],
  resultats: ['Résultats par élève', '« Réussite » compte aussi les erreurs corrigées à la fin de la série. « 1er coup » compte seulement les bonnes réponses du premier essai. Pour changer le niveau d’un élève, choisissez le nouveau niveau dans la liste. « À réviser depuis » : la date prévue est passée.'],
  chaleur: ['Réussite par savoir', 'Orange : à travailler. Vert : réussi. Le chiffre est la réussite du premier coup sur les 10 dernières réponses. « Ensemble » est la moyenne des élèves. Choisissez le nom d’un savoir pour voir les élèves et leur créer une mission.'],
  erreurs: ['Erreurs fréquentes', 'La plateforme reconnaît le type d’erreur à partir de la réponse choisie ou écrite. La phrase en gris est un rappel à donner aux élèves.'],
  lexique: ['Lexique', 'La plateforme emploie toujours le même mot pour la même chose. Ouvrez la liste au besoin.'],
  mission: ['Nouvelle mission', 'Une mission est une série de questions que vous envoyez aux élèves. Elle apparaît à leur accueil. L’élève peut faire toute la mission, ou pratiquer une seule partie. Chacun reçoit les questions de son niveau. La série est plus courte s’il y a moins de questions. Seuls les élèves qui ont ce savoir au programme sont proposés.'],
  envoyees: ['Missions envoyées', 'Le signe ✓ indique que l’élève a terminé. Le chiffre donne ses bonnes réponses du premier coup. Un élève disparaît de la liste si la mission ne convient plus à son niveau.'],
  programme: ['Savoirs avec exercices', 'La case du haut choisit ou retire tous les savoirs du niveau. Une case cochée : le groupe voit ce savoir dans la liste des thèmes. Une case vide : il ne le voit pas, mais vous pouvez encore l’utiliser dans une mission. Pour un seul élève, ouvrez sa fiche dans l’onglet Élèves.'],
  creer: ['Savoirs à créer', 'Ces savoirs sont dans le programme, mais ils n’ont pas encore d’exercices. Les élèves ne les voient pas.'],
  banque: ['Vérifier les questions', 'Vérifiez trois choses : une seule bonne réponse, des mots du niveau, une situation réaliste. Choisissez ensuite « Approuvée » ou « Retirée ». Une question à vérifier reste visible pour les élèves. Une question retirée ne l’est plus.'],
  ajout: ['Ajouter un élève', 'Choisissez un code à 4 chiffres et donnez-le à l’élève. Un numéro s’ajoute aux initiales : ML1, ML2. Donnez aussi ce numéro et le code du groupe.'],
  groupe: ['Créer un groupe', 'Les élèves écrivent le code du groupe pour se connecter. Choisissez un code court, par exemple FRAN-2.'],
  fiche: ['Savoirs de l’élève', 'Ouvrez un savoir pour voir ses points. « Réussi » : 80 % ou plus du premier coup, avec au moins 3 réponses.'],
  choix: ['Savoirs de cet élève', 'L’élève voit les savoirs choisis pour son groupe dans l’onglet Programme. Ici, cochez ou décochez un savoir pour cet élève seulement. Ce choix reste même si vous changez ceux du groupe. Ses résultats sont conservés. Une mission sur un savoir retiré reste possible. Le choix vaut pour son niveau actuel.'],
  revision: ['Dates de révision', 'Une question réussie revient après 1 jour, puis 3, 7, 14, 30 et 60 jours. Une question ratée revient le lendemain. Une réussite avant la date prévue ne change pas la date. Le savoir porte la date de sa première question à revoir. L’élève voit cette date à la fin de chaque série. Un thème terminé est gris pour la journée. L’élève peut encore le pratiquer. Sa progression compte les questions réussies du premier coup au moins une fois, sans les cartes. Elle ne recule jamais : une erreur revient plutôt dans « À réviser ».']
};
/* Lexique du projet, source unique : [groupe, [[mot, sens, exemple]]]. Employer ces mots partout, à l'écran comme dans les échanges. */
const LEXIQUE = [
  ['La matière', [
    ['Niveau', 'Un des quatre cours du programme de 2015.', 'niveau 1.'],
    ['Savoir', 'Une notion du programme. L’élève lit « thème ».', 'les nombres.'],
    ['Point', 'Une habileté dans un savoir. L’élève lit « partie ».', 'reconnaître un nombre.'],
    ['Question', 'Un seul exercice : association, mots manquants, choix de réponse ou carte.', 'associez le mot et le chiffre.']]],
  ['Les personnes', [
    ['Groupe', 'Une classe. Elle peut réunir plusieurs niveaux.'],
    ['Élève', 'Une personne d’un groupe. Chaque élève a son niveau.']]],
  ['Le travail de l’élève', [
    ['Série', 'Les questions faites en une seule fois.'],
    ['Révision', 'Une série de questions déjà vues, quand leur date de retour est arrivée.'],
    ['Mission', 'Une série que vous envoyez à un groupe ou à des élèves. Elle porte sur un seul savoir.'],
    ['Parcours', 'Une suite de missions dans un ordre choisi. Cette fonction n’existe pas encore.']]],
  ['Vos outils', [
    ['Programme', 'Les savoirs que votre groupe voit.'],
    ['Banque', 'Toutes les questions, à approuver ou à retirer.']]]
];
/* Page « Guide » : le trajet de l'élève [icône, couleur, titre, phrase], puis une phrase par onglet de l'espace enseignant. À tenir à jour avec l'écran. */
const GUIDE = {
  eleve: [
    ['code', 1, 'Entrez', 'Écrivez votre groupe, vos initiales et votre code.'],
    ['nouveau', 2, 'Choisissez', 'À l’accueil, commencez par la carte numéro 1.'],
    ['choix', 3, 'Répondez', 'Lisez la question. Choisissez, associez, écrivez ou parlez.'],
    ['agenda', 4, 'Revenez', 'Regardez « Mes dates » à l’accueil. Revenez à la date écrite.']
  ],
  prof: {
    accueil: 'Commencez ici. Suivez les cinq étapes. Le lexique est en bas.',
    eleves: 'Voyez les résultats et la prochaine révision. Choisissez un élève pour ouvrir sa fiche.',
    points: 'Voyez les savoirs à travailler et les erreurs fréquentes.',
    missions: 'Envoyez une série de questions à un groupe ou à des élèves.',
    programme: 'Cochez les savoirs que votre groupe voit.',
    banque: 'Lisez les questions. Approuvez-les ou retirez-les.',
    groupes: 'Créez un groupe. Ajoutez un élève et donnez-lui un code.'
  }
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
  ['0.87', '2026-12-22', 'Fiche de l’élève : choisir les savoirs que cet élève voit, différents de ceux du groupe au besoin.'],
  ['0.87', '2026-12-22', 'Programme : une case en haut pour choisir ou retirer tous les savoirs du niveau.'],
  ['0.77', '2026-12-22', 'Élève : progression à l’accueil et à la fin de chaque série : questions réussies sur le total, avec ce que la série vient d’ajouter.'],
  ['0.67', '2026-12-22', 'Page « À propos » : raison d’être formulée de manière positive. Accueil de l’élève : même ton.'],
  ['0.66', '2026-12-22', 'Élève : un thème terminé devient gris avec « Révisé aujourd’hui ». L’élève passe au thème suivant ou pratique de nouveau.'],
  ['0.56', '2026-12-22', 'Page « À propos » : raison d’être réécrite sur un ton plus chaleureux.'],
  ['0.55', '2026-12-22', 'Page « Guide », en bas de chaque écran : le trajet de l’élève en quatre étapes et le rôle de chaque onglet. Elle peut s’imprimer.'],
  ['0.45', '2026-12-22', 'Niveau 1 : huit nouveaux savoirs, dont l’alphabet, l’heure et la date, les professions et les nationalités.'],
  ['0.45', '2026-12-22', 'Lexique, en bas de l’accueil enseignant : le sens de chaque mot de la plateforme.'],
  ['0.45', '2026-12-22', 'Points difficiles : un savoir par ligne, un élève par colonne. Le nom du savoir reste visible quand le tableau défile.'],
  ['0.35', '2026-12-22', 'Associations : la bonne réponse n’est plus jamais placée en face du mot.'],
  ['0.34', '2026-12-21', 'Accueil de l’élève refait : « À réviser », « Nouveau » et « Au choix », avec des cartes numérotées à faire dans l’ordre.'],
  ['0.34', '2026-12-21', 'Mission : toute la mission en haut, ses parties en dessous. Une courte consigne dans chaque section.'],
  ['0.34', '2026-12-21', 'Page « À propos », en bas de l’écran : raison d’être, programme, principes, vérification humaine, limites et références.'],
  ['0.34', '2026-12-21', 'Répétition espacée : chaque question revient à une date calculée selon les réponses de l’élève.'],
  ['0.34', '2026-12-21', 'Élève : « À réviser aujourd’hui » à l’accueil, « Mes dates » et prochaine date après chaque série.'],
  ['0.34', '2026-12-21', 'Enseignant : prochaine révision de chaque élève, dans la liste des élèves et dans chaque fiche.'],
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
