/* Banque de questions. Source : Programme d'études Francisation, FGA, MELS, 2015 (LAN-1019-2 à LAN-4049-8).
   Chaque question est rattachée à un niveau (n), un point travaillé (s) et une intention de communication (i).
   Types : choix, trou (avec m : mots proposés ; sans m : réponse écrite, r = réponses acceptées), assoc, carte.
   Une mauvaise réponse porte un code d'erreur (voir ERREURS) : il alimente les « erreurs fréquentes ». */
const NOTION = { id: 'imperatif', nom: 'Impératif présent' };

const NIVEAUX = {
  1: 'Des mots pour se présenter',
  2: 'Des mots de tous les jours',
  3: 'Des propos au quotidien',
  4: 'Des propos sur des thèmes familiers'
};

const POINTS = {
  sens: { nom: 'Comprendre la consigne', court: 'Comprendre' },
  phrase: { nom: 'Reconnaître une consigne', court: 'Reconnaître' },
  tuvous: { nom: 'Choisir « tu » ou « vous »', court: 'Tu ou vous' },
  forme: { nom: 'Écrire le verbe', court: 'Verbe' },
  pronom: { nom: 'Placer le pronom', court: 'Pronom' },
  neg: { nom: 'Dire de ne pas faire', court: 'Ne… pas' }
};

/* Page imprimée du programme où se trouve le savoir, par niveau et par point. */
const PAGES = {
  1: { sens: 42, phrase: 40, tuvous: 42, neg: 40 },
  2: { sens: 64, phrase: 61, tuvous: 64, forme: 64 },
  3: { sens: 91, tuvous: 88, forme: 91, pronom: 89 },
  4: { sens: 116, phrase: 116, tuvous: 120, forme: 120, pronom: 118, neg: 116 }
};

const ERREURS = {
  sens: { nom: 'Sens de la consigne', regle: 'Revoir le sens du verbe avec un geste ou une image.' },
  tuvous: { nom: 'Mélange de « tu » et de « vous »', regle: 'Un ami : écoute. Un client ou un groupe : écoutez.' },
  stu: { nom: '« s » de trop avec « tu »', regle: 'Verbe en -er : tu parles, mais parle!' },
  infinitif: { nom: 'Infinitif à la place de l’impératif', regle: 'Parler, c’est le nom du verbe. À « vous », la consigne finit en -ez : parlez.' },
  participe: { nom: 'Participe passé à la place de l’impératif', regle: 'Tourné et tournez ont le même son. La consigne à « vous » finit en -ez.' },
  sujet: { nom: 'Phrase avec un sujet', regle: 'La consigne n’a pas de sujet : « Répétez », sans « vous » devant.' },
  irregulier: { nom: 'Verbe irrégulier', regle: 'Être : sois, soyez.' },
  pronom: { nom: 'Pronom mal choisi ou mal placé', regle: 'Après le verbe : donnez-moi, prends-le, reposez-vous.' },
  trait: { nom: 'Trait d’union oublié', regle: 'Verbe + trait d’union + pronom : lave-toi.' },
  negation: { nom: 'Négation', regle: 'Ne + verbe + pas : ne touchez pas.' }
};

const QUESTIONS = [
  /* ───────── Niveau 1 ───────── */
  { id: 'n1-01', n: 1, s: 'sens', t: 'assoc', i: 'Comprendre une consigne', c: 'Associez le mot et l’image.', p: [['Écoutez', '👂'], ['Regardez', '👀'], ['Écrivez', '✍️'], ['Répétez', '🗣️']], x: 'En classe, l’enseignant dit souvent ces mots.' },
  { id: 'n1-02', n: 1, s: 'sens', t: 'choix', i: 'Comprendre une consigne', c: 'Que faites-vous?', q: '« Écrivez votre nom. »', b: 'J’écris mon nom.', m: [['J’écoute mon nom.', 'sens'], ['Je répète mon nom.', 'sens']], x: 'Écrivez : j’écris.' },
  { id: 'n1-03', n: 1, s: 'sens', t: 'choix', i: 'Comprendre une consigne', c: 'Choisissez l’image.', q: '« Prenez votre crayon. »', b: '✏️', m: [['📖', 'sens'], ['🪑', 'sens']], x: '✏️ C’est un crayon.' },
  { id: 'n1-04', n: 1, s: 'sens', t: 'trou', i: 'Comprendre une demande de renseignements personnels et y répondre', c: 'Choisissez le mot.', q: 'Votre nom, lettre par lettre : ___, s’il vous plaît.', b: 'épelez', m: [['venez', 'sens'], ['regardez', 'sens']], x: 'Épelez : A, B, C… une lettre à la fois.' },
  { id: 'n1-05', n: 1, s: 'sens', t: 'trou', i: 'Comprendre une consigne', c: 'Choisissez le mot.', q: '🪑 ___ sur la chaise.', b: 'Assoyez-vous', m: [['Épelez', 'sens'], ['Répétez', 'sens']], x: 'Assoyez-vous 🪑 est le contraire de levez-vous 🧍.' },
  { id: 'n1-06', n: 1, s: 'tuvous', t: 'choix', i: 'Comprendre une consigne', c: 'Que dit l’enseignante?', q: '👩‍🏫 L’enseignante parle à toute la classe.', b: 'Écoutez.', m: [['Écoute.', 'tuvous']], x: 'Beaucoup de personnes : vous. Écoutez.' },
  { id: 'n1-07', n: 1, s: 'tuvous', t: 'choix', i: 'Comprendre une consigne', c: 'Que dites-vous?', q: '🧑‍🤝‍🧑 Vous parlez à votre ami Carlos.', b: 'Regarde.', m: [['Regardez.', 'tuvous']], x: 'Un ami : tu. Regarde.' },
  { id: 'n1-08', n: 1, s: 'tuvous', t: 'assoc', i: 'Comprendre une consigne', c: 'Associez « tu » et « vous ».', p: [['Écoute', 'Écoutez'], ['Prends', 'Prenez'], ['Viens', 'Venez'], ['Va', 'Allez']], x: 'Avec « vous », la consigne finit souvent par -ez.' },
  { id: 'n1-09', n: 1, s: 'phrase', t: 'choix', i: 'Comprendre une consigne', c: 'Quelle phrase est une consigne?', b: 'Répétez le mot.', m: [['Vous répétez le mot.', 'sujet'], ['Je répète le mot.', 'sujet']], x: 'La consigne commence par le verbe : répétez.' },
  { id: 'n1-10', n: 1, s: 'phrase', t: 'choix', i: 'Comprendre une consigne', c: 'Quelle phrase est une consigne?', b: 'Regarde le livre.', m: [['Tu regardes le livre.', 'sujet'], ['Elle regarde le livre.', 'sujet']], x: 'La consigne commence par le verbe : regarde.' },
  { id: 'n1-11', n: 1, s: 'neg', t: 'choix', i: 'Comprendre de l’information sur le fonctionnement de la classe', c: 'Manger dans la classe, c’est…', q: '« Ne mangez pas dans la classe. »', b: '❌ interdit', m: [['✅ permis', 'negation']], x: 'Ne… pas : c’est non.' },
  { id: 'n1-12', n: 1, s: 'neg', t: 'choix', i: 'Comprendre de l’information sur le fonctionnement de la classe', c: 'Quelle phrase dit « non »?', q: '❌ ✍️', b: 'N’écrivez pas ici.', m: [['Écrivez ici.', 'negation']], x: 'N’… pas : c’est non.' },
  { id: 'n1-13', n: 1, s: 'sens', t: 'carte', i: 'Comprendre une consigne', q: 'Vous ne comprenez pas. Que dites-vous?', a: 'Répétez, s’il…', b: 'Répétez, s’il vous plaît. Je ne comprends pas.' },
  { id: 'n1-14', n: 1, s: 'tuvous', t: 'carte', i: 'Saluer et remercier quelqu’un', q: 'Votre ami est à la porte. Dites bonjour, puis invitez-le à venir ici.', a: 'Bonjour! Viens…', b: 'Bonjour! Viens ici!' },

  /* ───────── Niveau 2 ───────── */
  { id: 'n2-01', n: 2, s: 'sens', t: 'assoc', i: 'Comprendre une directive', c: 'Associez les contraires.', p: [['Ouvrez', 'Fermez'], ['Montez', 'Descendez'], ['Avancez', 'Reculez'], ['Arrêtez', 'Continuez']], x: 'Un contraire dit l’action opposée.' },
  { id: 'n2-02', n: 2, s: 'sens', t: 'assoc', i: 'Comprendre une directive', c: 'Complétez les directives.', p: [['Ouvrez', 'la porte.'], ['Enlevez', 'votre manteau.'], ['Lisez', 'la page 12.'], ['Soyez', 'à l’heure.']], x: 'Soyez vient du verbe être.' },
  { id: 'n2-03', n: 2, s: 'sens', t: 'choix', i: 'Lire un avis simple de l’établissement de formation', c: 'Que faites-vous?', q: '« Enlevez vos bottes à l’entrée. »', b: 'Je retire mes bottes.', m: [['Je mets mes bottes.', 'sens'], ['Je lave mes bottes.', 'sens']], x: 'Enlever est le contraire de mettre.' },
  { id: 'n2-04', n: 2, s: 'sens', t: 'trou', i: 'Comprendre une demande d’aide', c: 'Choisissez le mot.', q: 'Il fait froid. ___ la fenêtre, s’il vous plaît.', b: 'Fermez', m: [['Ouvrez', 'sens'], ['Lisez', 'sens']], x: 'La fenêtre fermée garde la chaleur.' },
  { id: 'n2-05', n: 2, s: 'forme', t: 'trou', i: 'Se renseigner sur le fonctionnement de la classe', c: 'Choisissez le mot.', q: 'Le cours commence à 8 h. ___ à l’heure.', b: 'Soyez', m: [['Êtes', 'irregulier'], ['Être', 'infinitif']], x: 'Être est irrégulier : soyez.' },
  { id: 'n2-06', n: 2, s: 'tuvous', t: 'choix', i: 'Demander et comprendre de l’information sur la localisation', c: 'Que dites-vous?', q: 'Dans la rue, vous parlez à une dame que vous ne connaissez pas.', b: 'Excusez-moi, madame.', m: [['Excuse-moi, madame.', 'tuvous']], x: 'Une personne inconnue : vous. C’est poli.' },
  { id: 'n2-07', n: 2, s: 'tuvous', t: 'choix', i: 'Donner des renseignements sur la localisation', c: 'Que dites-vous?', q: 'Votre ami va à l’école en autobus.', b: 'Prends l’autobus 12.', m: [['Prenez l’autobus 12.', 'tuvous']], x: 'Un ami : tu. Prends.' },
  { id: 'n2-08', n: 2, s: 'phrase', t: 'choix', i: 'Comprendre une demande d’aide', c: 'Quelle phrase est une demande?', b: 'Donne-moi le crayon.', m: [['Tu me donnes le crayon.', 'sujet'], ['Il me donne le crayon.', 'sujet']], x: 'Pas de sujet devant le verbe : donne-moi.' },
  { id: 'n2-09', n: 2, s: 'phrase', t: 'choix', i: 'Donner des renseignements sur la localisation', c: 'Quelle phrase est une directive?', b: 'Tournez à gauche.', m: [['Vous tournez à gauche.', 'sujet'], ['Ils tournent à gauche.', 'sujet']], x: 'Pas de sujet devant le verbe : tournez.' },
  { id: 'n2-10', n: 2, s: 'forme', t: 'trou', i: 'Donner des renseignements sur la localisation', c: 'Choisissez le mot.', q: 'Madame, pour aller à la banque, ___ à droite.', b: 'tournez', m: [['tourner', 'infinitif'], ['tourné', 'participe']], x: 'Ces mots ont le même son. Avec « vous » : -ez.' },
  { id: 'n2-11', n: 2, s: 'forme', t: 'trou', i: 'Comprendre une demande d’aide', c: 'Choisissez le mot.', q: '___ plus lentement, s’il vous plaît.', b: 'Parlez', m: [['Parler', 'infinitif'], ['Parlé', 'participe']], x: 'Ces mots ont le même son. Avec « vous » : -ez.' },
  { id: 'n2-12', n: 2, s: 'forme', t: 'trou', i: 'Comprendre une directive', c: 'Choisissez le mot.', q: 'Après le cours, ___ les chaises sur les tables, s’il vous plaît.', b: 'mettez', m: [['mettre', 'infinitif'], ['mis', 'participe']], x: 'Mettre, avec « vous » : mettez.' },
  { id: 'n2-13', n: 2, s: 'forme', t: 'carte', i: 'Donner des renseignements sur la localisation', q: 'Un monsieur cherche la pharmacie. Expliquez-lui le chemin.', a: 'Continuez… Tournez à…', b: 'Continuez tout droit. Tournez à gauche. La pharmacie est à côté de la banque.' },
  { id: 'n2-14', n: 2, s: 'tuvous', t: 'carte', i: 'Comprendre une demande d’aide', q: 'Une employée parle trop vite. Que lui dites-vous?', a: 'Excusez-moi. Parlez plus…', b: 'Excusez-moi. Parlez plus lentement, s’il vous plaît.' },

  /* ───────── Niveau 3 ───────── */
  { id: 'n3-01', n: 3, s: 'sens', t: 'assoc', i: 'Comprendre le contenu et les consignes d’une recette', c: 'Complétez les étapes de la recette.', p: [['Allumez', 'le four.'], ['Coupez', 'les carottes en morceaux.'], ['Versez', 'le lait dans la tasse.'], ['Cassez', 'deux œufs.']], x: 'Une recette donne des consignes à « vous ».' },
  { id: 'n3-02', n: 3, s: 'sens', t: 'choix', i: 'Comprendre une consigne (emploi)', c: 'Que faites-vous?', q: '« Éteignez l’ordinateur avant de partir. »', b: 'J’éteins l’ordinateur, puis je pars.', m: [['Je pars, puis j’éteins l’ordinateur.', 'sens'], ['Je laisse l’ordinateur allumé.', 'sens']], x: 'Avant de partir : d’abord l’ordinateur, ensuite le départ.' },
  { id: 'n3-03', n: 3, s: 'sens', t: 'choix', i: 'Demander et comprendre des renseignements à propos d’un médicament', c: 'Quand prenez-vous le médicament?', q: '« Prenez ce médicament en mangeant. »', b: 'Pendant le repas', m: [['Avant de dormir', 'sens'], ['Deux heures après le repas', 'sens']], x: 'En mangeant : pendant que vous mangez.' },
  { id: 'n3-04', n: 3, s: 'forme', t: 'trou', i: 'Demander de l’aide ou un service', c: 'Écrivez le verbe passer.', q: '___-moi ton crayon, s’il te plaît.', r: ['passe'], er: { passes: 'stu', passer: 'infinitif', passez: 'tuvous', 'passé': 'participe' }, x: 'S’il te plaît : tu. Verbe en -er, sans « s » : passe.' },
  { id: 'n3-05', n: 3, s: 'forme', t: 'trou', i: 'S’informer sur un produit', c: 'Écrivez le verbe donner.', q: 'Bonjour, madame. ___-moi deux kilos de pommes, s’il vous plaît.', r: ['donnez'], er: { donner: 'infinitif', donne: 'tuvous', donnes: 'stu', 'donné': 'participe' }, x: 'S’il vous plaît : vous. Donnez.' },
  { id: 'n3-06', n: 3, s: 'forme', t: 'trou', i: 'Lire une recette', c: 'Écrivez le verbe ajouter avec « vous ».', q: '___ une tasse de lait et mélangez.', r: ['ajoutez'], er: { ajouter: 'infinitif', ajoute: 'tuvous', ajoutes: 'stu', 'ajouté': 'participe' }, x: 'Comme mélangez : ajoutez.' },
  { id: 'n3-07', n: 3, s: 'forme', t: 'choix', i: 'Répondre à une demande de service', c: 'Quelle phrase est bien écrite?', q: 'Vous parlez à votre collègue Ana. Vous lui dites « tu ».', b: 'Apporte la boîte.', m: [['Apportes la boîte.', 'stu'], ['Apporter la boîte.', 'infinitif']], x: 'Verbe en -er avec « tu » : pas de « s ».' },
  { id: 'n3-08', n: 3, s: 'forme', t: 'choix', i: 'Lire et remplir un formulaire simple de demande d’emploi', c: 'Quelle phrase est bien écrite?', q: 'Vous dites « tu » à votre ami.', b: 'Remplis le formulaire.', m: [['Remplir le formulaire.', 'infinitif'], ['Rempli le formulaire.', 'participe']], x: 'Remplir n’est pas un verbe en -er : le « s » reste. Remplis.' },
  { id: 'n3-09', n: 3, s: 'pronom', t: 'choix', i: 'Demander et comprendre des renseignements à propos d’un médicament', c: 'Que remplace « le »?', q: '« Prenez-le avec de l’eau. »', b: 'le comprimé', m: [['la pilule', 'pronom'], ['les gélules', 'pronom']], x: 'Le remplace un nom masculin singulier : le comprimé.' },
  { id: 'n3-10', n: 3, s: 'pronom', t: 'choix', i: 'Commander au comptoir', c: 'Que dites-vous?', q: '☕ Vous voulez un café.', b: 'Donnez-moi un café, s’il vous plaît.', m: [['Donnez-me un café, s’il vous plaît.', 'pronom'], ['Me donnez un café, s’il vous plaît.', 'pronom']], x: 'Après le verbe, « me » devient « moi » : donnez-moi.' },
  { id: 'n3-11', n: 3, s: 'tuvous', t: 'trou', i: 'Demander de l’aide ou un service', c: 'Choisissez le mot.', q: 'Monsieur, ___-moi l’adresse, s’il vous plaît.', b: 'écrivez', m: [['écris', 'tuvous'], ['écrire', 'infinitif']], x: 'Monsieur, s’il vous plaît : vous. Écrivez.' },
  { id: 'n3-12', n: 3, s: 'tuvous', t: 'assoc', i: 'Comprendre une consigne (emploi)', c: 'Associez « tu » et « vous ».', p: [['Passe', 'Passez'], ['Attends', 'Attendez'], ['Choisis', 'Choisissez'], ['Écris', 'Écrivez']], x: 'Choisir et finir prennent -issez avec « vous ».' },
  { id: 'n3-13', n: 3, s: 'pronom', t: 'carte', i: 'Demander de l’aide ou un service', q: 'Au travail, une boîte est trop lourde. Demandez de l’aide à votre collègue.', a: 'Aide-moi à…', b: 'Aide-moi à porter la boîte, s’il te plaît.' },
  { id: 'n3-14', n: 3, s: 'forme', t: 'carte', i: 'Comprendre le contenu et les consignes d’une recette', q: 'Expliquez une recette facile en trois étapes.', a: 'D’abord, coupez… Ensuite, ajoutez… Puis, mélangez…', b: 'D’abord, coupez les tomates. Ensuite, ajoutez du sel. Puis, mélangez.' },

  /* ───────── Niveau 4 ───────── */
  { id: 'n4-01', n: 4, s: 'forme', t: 'trou', i: 'Expliquer un itinéraire', c: 'Écrivez le verbe tourner avec « tu ».', q: 'À la lumière, ___ à gauche.', r: ['tourne'], er: { tournes: 'stu', tourner: 'infinitif', tournez: 'tuvous', 'tourné': 'participe' }, x: 'Verbe en -er avec « tu » : pas de « s ». Tourne.' },
  { id: 'n4-02', n: 4, s: 'forme', t: 'trou', i: 'Comprendre les recommandations d’un professionnel de la santé', c: 'Écrivez le verbe se reposer avec « vous ».', q: 'Vous avez une bronchite. ___ pendant deux jours.', r: ['reposez-vous'], er: { 'vous reposez': 'pronom', reposez: 'pronom', 'se reposer': 'infinitif', 'reposer-vous': 'infinitif', 'repose-toi': 'tuvous', 'reposez vous': 'trait' }, x: 'Le pronom va après le verbe, avec un trait d’union.' },
  { id: 'n4-03', n: 4, s: 'forme', t: 'trou', i: 'Donner des directives simples pendant une activité', c: 'Écrivez le verbe se laver avec « tu ».', q: '___ les mains avant de cuisiner.', r: ['lave-toi'], er: { 'laves-toi': 'stu', 'lave-te': 'pronom', lave: 'pronom', 'te lave': 'pronom', 'se laver': 'infinitif', 'lavez-vous': 'tuvous', 'lave toi': 'trait' }, x: 'Te devient toi après le verbe : lave-toi.' },
  { id: 'n4-04', n: 4, s: 'forme', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase est bien écrite?', q: 'Le plancher est mouillé. Vous parlez à votre collègue Marc.', b: 'Sois prudent.', m: [['Es prudent.', 'irregulier'], ['Être prudent.', 'infinitif']], x: 'Être est irrégulier : sois, soyez.' },
  { id: 'n4-05', n: 4, s: 'neg', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase est bien écrite?', q: 'Il est interdit de dépasser la ligne.', b: 'Ne dépassez pas la ligne.', m: [['Ne dépasser pas la ligne.', 'infinitif'], ['Dépassez ne pas la ligne.', 'negation']], x: 'Ne + verbe + pas.' },
  { id: 'n4-06', n: 4, s: 'neg', t: 'trou', i: 'Donner des directives (emploi)', c: 'Dites le contraire. Écrivez toute la phrase.', q: '« Touchez la machine. » → ___', r: ['ne touchez pas la machine', 'ne touchez pas à la machine'], er: { 'touchez pas la machine': 'negation', 'touchez pas à la machine': 'negation', 'ne touchez la machine': 'negation', 'ne toucher pas la machine': 'infinitif', 'ne pas toucher la machine': 'infinitif', 'ne touche pas la machine': 'tuvous' }, x: 'À l’écrit, il faut les deux mots : ne touchez pas.' },
  { id: 'n4-07', n: 4, s: 'neg', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase est bien écrite?', q: 'Vous dites « tu » à une nouvelle collègue.', b: 'Ne range pas la facture ici.', m: [['Ne ranges pas la facture ici.', 'stu'], ['Ne ranger pas la facture ici.', 'infinitif']], x: 'Avec la négation aussi : pas de « s ».' },
  { id: 'n4-08', n: 4, s: 'neg', t: 'choix', i: 'Comprendre les recommandations d’un professionnel de la santé', c: 'Que veut dire la pharmacienne?', q: '🗣️ « Prenez-le pas avec de l’alcool. »', b: 'L’alcool est interdit avec ce médicament.', m: [['Il faut boire de l’alcool avec ce médicament.', 'negation'], ['Il ne faut plus prendre ce médicament.', 'sens']], x: 'À l’oral, on entend souvent : prenez-le pas. À l’écrit : ne le prenez pas.' },
  { id: 'n4-09', n: 4, s: 'pronom', t: 'choix', i: 'Donner des directives (emploi)', c: 'Remplacez « à la cliente ».', q: '« Envoyez le courriel à la cliente. »', b: 'Envoyez-lui le courriel.', m: [['Envoyez-la le courriel.', 'pronom'], ['Envoyez-leur le courriel.', 'pronom']], x: 'À une personne : lui. À plusieurs : leur.' },
  { id: 'n4-10', n: 4, s: 'pronom', t: 'choix', i: 'Donner des directives (emploi)', c: 'Remplacez « le casque ».', q: '« Prends le casque. »', b: 'Prends-le.', m: [['Prends-lui.', 'pronom'], ['Le prends.', 'pronom']], x: 'Le pronom va après le verbe, avec un trait d’union.' },
  { id: 'n4-11', n: 4, s: 'sens', t: 'choix', i: 'Comprendre des directives (emploi)', c: 'Que faites-vous en premier?', q: '« Avant de réparer la lampe, coupez le courant. »', b: 'Je coupe le courant.', m: [['Je répare la lampe.', 'sens'], ['J’allume la lampe.', 'sens']], x: 'Avant de réparer : le courant d’abord.' },
  { id: 'n4-12', n: 4, s: 'sens', t: 'choix', i: 'Lire le mode d’emploi d’un appareil', c: 'À quoi sert le bouton rouge?', q: '« Appuyez sur le bouton rouge pour arrêter l’appareil. »', b: 'À arrêter l’appareil', m: [['À démarrer l’appareil', 'sens'], ['À nettoyer l’appareil', 'sens']], x: 'Pour arrêter : le bouton arrête l’appareil.' },
  { id: 'n4-13', n: 4, s: 'tuvous', t: 'assoc', i: 'Donner des directives simples pendant une activité', c: 'Associez « tu » et « vous ».', p: [['Lève-toi', 'Levez-vous'], ['Repose-toi', 'Reposez-vous'], ['Habille-toi', 'Habillez-vous'], ['Lave-toi', 'Lavez-vous']], x: 'Toi avec « tu », vous avec « vous ».' },
  { id: 'n4-14', n: 4, s: 'phrase', t: 'choix', i: 'Donner des directives (emploi)', c: 'Donnez une directive.', q: '« Vous devez ranger les outils. »', b: 'Rangez les outils.', m: [['Vous rangez les outils.', 'sujet'], ['Rangé les outils.', 'participe']], x: 'Pas de sujet, et le verbe finit en -ez.' },
  { id: 'n4-15', n: 4, s: 'neg', t: 'carte', i: 'Donner des directives (emploi)', q: 'Un nouvel employé commence aujourd’hui. Donnez-lui trois directives.', a: 'Mets… Ne touche pas… Appelle-moi si…', b: 'Mets tes gants. Ne touche pas le bouton rouge. Appelle-moi si tu as une question.' },
  { id: 'n4-16', n: 4, s: 'forme', t: 'carte', i: 'Expliquer un itinéraire', q: 'Une amie va de l’école à votre maison. Expliquez-lui le chemin.', a: 'Sors de l’école. Tourne… Continue jusqu’à…', b: 'Sors de l’école. Tourne à droite. Continue jusqu’à la pharmacie. Ma maison est en face.' }
];
if (typeof module !== 'undefined') module.exports = { NOTION, NIVEAUX, POINTS, PAGES, ERREURS, QUESTIONS };
