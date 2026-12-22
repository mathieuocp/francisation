/* Banque de questions. Source : Programme d'études Francisation, FGA, MELS, 2015 (LAN-1019-2 à LAN-4049-8).
   Chaque question est rattachée à un niveau (n), un savoir (v), un point travaillé (s) et une intention de communication (i).
   Types : choix, trou (avec m : mots proposés ; sans m : réponse écrite, r = réponses acceptées), assoc, carte.
   Une mauvaise réponse porte un code d'erreur (voir ERREURS) : il alimente les « erreurs fréquentes ». */
const NIVEAUX = {
  1: 'Des mots pour se présenter',
  2: 'Des mots de tous les jours',
  3: 'Des propos au quotidien',
  4: 'Des propos sur des thèmes familiers'
};

/* Savoirs (un bloc chacun à l'accueil de l'élève). Pour chaque niveau où le programme le prescrit :
   p = points travaillés et page imprimée du programme (ou liste de pages) ; r = à retenir. Un savoir absent d'un niveau n'y est jamais proposé. */
const SAVOIRS = {
  alpha: { nom: 'L’alphabet et les chiffres', ex: 'A, a. B, b. 1, 2, 3.', n: {
    1: { p: { alphmaj: 45, alphordre: 45, alphchif: 45 }, r: ['Grande lettre : **A** est une **majuscule**. Petite lettre : **a** est une **minuscule**.', 'Un prénom commence par une majuscule : **A**na.', 'Les lettres : A, B, C. Les chiffres : 1, 2, 3.'] } } },
  imp: { nom: 'Impératif présent', ex: 'Écoutez. Tourne à gauche.', n: {
    1: { p: { sens: 42, phrase: 40, tuvous: 42, neg: 40 }, r: ['Un ami : **écoute**.', 'Un groupe ou une personne inconnue : **écoutez**.'] },
    2: { p: { sens: 64, phrase: 61, tuvous: 64, forme: 64 }, r: ['La consigne commence par le verbe : **tournez** à gauche.', 'Avec « vous », le verbe finit souvent par **-ez**.'] },
    3: { p: { sens: 91, tuvous: 88, forme: 91, pronom: [89, 91] }, r: ['Verbe en -er avec « tu » : pas de « s ». **Passe**-moi ton crayon.', 'Après le verbe, on dit **moi** : donnez-**moi**.'] },
    4: { p: { sens: 116, phrase: 116, tuvous: 120, forme: 120, pronom: 118, neg: 116 }, r: ['Le pronom va après le verbe : repose-**toi**, reposez-**vous**.', 'Pour interdire : **ne** touchez **pas**.'] } } },
  etre: { nom: 'Être et avoir', ex: 'Je suis mexicain. J’ai deux enfants.', n: {
    1: { p: { etreavoir: 42, conjea: 42 }, r: ['**Être** : je suis, tu es, il est, elle est, vous êtes.', '**Avoir** : j’ai, tu as, il a, elle a, vous avez.'] } } },
  fprof: { nom: 'Professions : homme, femme', ex: 'Je suis enseignante.', n: {
    1: { p: { profsens: 40, profemp: 40 }, r: ['Un homme : enseignant. Une femme : enseignant**e**.', 'cuisinier, cuisini**ère**; vendeur, vend**euse**', 'directeur, direc**trice**; mécanicien, mécanici**enne**'] } } },
  fnat: { nom: 'Nationalités : homme, femme', ex: 'Je suis mexicaine.', n: {
    1: { p: { natsens: 41, natemp: 41 }, r: ['Un homme : mexicain. Une femme : mexicain**e**.', 'colombien, colombi**enne**; mauricien, maurici**enne**', 'Un homme ou une femme : guatémaltèque, russe.'] } } },
  poss: { nom: 'Mon, ma, ton, ta', ex: 'Mon nom, c’est Luis.', n: {
    1: { p: { possgenre: 40, posspers: 40 }, r: ['Masculin : **mon** fils, **ton** fils.', 'Féminin : **ma** fille, **ta** fille.', 'Devant une voyelle : **mon** adresse, **ton** adresse.', 'Carlos : **son** fils, **sa** fille. Une personne inconnue : **votre** adresse.'] } } },
  lieu: { nom: 'J’habite à…, je viens de…', ex: 'J’habite à Québec. Je viens du Mexique.', n: {
    1: { p: { ville: 42, pays: 42 }, r: ['Ville : j’habite **à** Québec.', 'Pays : le Mexique, **du** Mexique. La Colombie, **de** Colombie. Les Philippines, **des** Philippines.', 'Devant une voyelle : l’Algérie, **d’**Algérie. Attention : l’île Maurice, **de l’**île Maurice.'] } } },
  negp: { nom: 'Dire non : ne… pas', ex: 'Je ne parle pas français.', n: {
    1: { p: { nepas1: 40, nepas2: 40 }, r: ['**Ne** + verbe + **pas** : je **ne** parle **pas**.', 'Devant une voyelle : je **n’**ai **pas**.'] } } },
  quest: { nom: 'Poser une question', ex: 'Est-ce que tu as des enfants?', n: {
    1: { p: { questsens: 39, questemp: 39 }, r: ['**Est-ce que** + la phrase : **est-ce que** tu as des enfants?', 'Le verbe devant « vous » ou « tu » : **avez-vous** des enfants? **As-tu** des enfants?', 'Une question finit par **?**'] } } },
  quoi: { nom: 'Quoi, qu’est-ce que', ex: 'C’est quoi, ton nom?', n: {
    1: { p: { quoisens: 41, quoiemp: 41 }, r: ['Un objet : **qu’est-ce que** c’est? C’est un livre.', 'À un ami, à l’oral : c’est **quoi**, ton nom?', 'À une personne inconnue : quel est votre nom?'] } } },
  inter: { nom: 'Où, d’où, comment, combien', ex: 'D’où venez-vous?', n: {
    1: { p: { intlieu: 42, intautre: 42 }, r: ['**Où** habitez-vous? À Québec.', '**D’où** venez-vous? Du Guatemala.', '**Comment** vous appelez-vous? Luis.', '**Combien** d’enfants avez-vous? Deux.'] } } },
  cest: { nom: 'C’est', ex: 'C’est mon frère.', n: {
    1: { p: { cestsens: 40, cestemp: 40 }, r: ['Une personne : **c’est** mon frère.', 'Un objet : **c’est** un livre.', 'Une réponse : mon nom, **c’est** Ana.'] } } },
  nb: { nom: 'Les nombres', ex: 'J’ai deux enfants.', n: {
    1: { p: { nbsens: [40, 44, 45], nbemp: [40, 44, 45] }, r: ['0 **zéro**, 1 **un**, 2 **deux**, 3 **trois**, 4 **quatre**', '5 **cinq**, 6 **six**, 7 **sept**, 8 **huit**, 9 **neuf**'] } } },
  hda: { nom: 'L’heure, la date, les abréviations', ex: '13 h 30, 2026-12-21, app.', n: {
    1: { p: { hheure: 45, hdate: 45, habrev: 45 }, r: ['**13 h** : 1 h de l’après-midi. **0 h** : minuit.', 'La date en chiffres : année, mois, jour. **2026-03-05** : 5 mars 2026.', '**app.** : appartement. **tél.** : téléphone.'] } } },
  pers: { nom: 'Je, tu, il, elle, vous', ex: 'Je suis mexicain.', n: {
    1: { p: { perssens: 41, persemp: 41 }, r: ['Moi : **je** parle. Devant une voyelle : **j’**habite.', 'Toi : **tu** parles. Un homme : **il** parle. Une femme : **elle** parle.', 'Un groupe ou une personne inconnue : **vous** parlez.', 'Toute la classe : **on** parle français.'] } } },
  moitoi: { nom: 'Moi, toi', ex: 'Moi, c’est Jacques. Et toi?', n: {
    1: { p: { moitoisens: 41, moitoiemp: 41 }, r: ['Je parle de moi : **moi**, je parle espagnol.', 'À un ami : et **toi**?', 'À une personne inconnue ou à un groupe : et **vous**?'] } } },
  et: { nom: 'Et', ex: 'J’ai une fille et un garçon.', n: {
    1: { p: { etemp: 42, etoral: 42 }, r: ['**Et** ajoute un mot : une fille **et** un garçon.', '**Est** : le verbe être. Il **est** mexicain.', 'À l’oral, on entend souvent **pis** : un gars **pis** une fille.'] } } },
  ordre: { nom: 'L’ordre des mots', ex: 'Je suis mexicain. J’ai des enfants.', n: {
    1: { p: { ordresuj: 39, ordrecomp: [39, 41] }, r: ['D’abord la personne, puis le verbe : **Ana** parle.', 'Après le verbe, la suite : Ana parle **espagnol**.', 'Une consigne commence par le verbe : **fermez** la fenêtre.'] } } },
  def: { nom: 'Le, la, l’, les', ex: 'La feuille, les feuilles.', n: {
    2: { p: { defgenre: 62, defl: 62, defnb: 62 }, r: ['Masculin : **le** livre. Féminin : **la** feuille.', 'Devant une voyelle ou un « h » muet : **l’**autobus, **l’**hiver.', 'Plusieurs : **les** livres.'] } } },
  indef: { nom: 'Un, une, des, pas de', ex: 'Je cherche une banque.', n: {
    2: { p: { indgenre: 62, indneg: 63 }, r: ['Masculin : **un** crayon. Féminin : **une** banque. Plusieurs : **des** crayons.', 'Avec « pas » : je n’ai **pas de** crayon, **pas d’**ordinateur.'] } } },
  contr: { nom: 'Au, à la, du, de la', ex: 'C’est à gauche du bureau de poste.', n: {
    2: { p: { ala: 65, dela: 65 }, r: ['à + le = **au** : au bureau. à + les = **aux** : aux toilettes.', 'de + le = **du** : à côté du bureau.', 'Pas de changement : à **la** banque, à **l’**école, de **la** banque, de **l’**école.'] } } },
  mod: { nom: 'Pouvoir et devoir', ex: 'Est-ce que je peux sortir?', n: {
    2: { p: { modsens: 64, modforme: 64 }, r: ['**Devoir** : c’est obligatoire. **Pouvoir** : c’est possible ou permis.', 'Je peux, tu peux, on peut, vous pouvez.', 'Le verbe qui suit reste à l’infinitif : je peux **sortir**.'] } } },
  dem: { nom: 'Ce, cet, cette, ces', ex: 'Je vais prendre cet habit de neige.', n: {
    3: { p: { demgenre: 87, demnb: 87, cila: 87 }, r: ['Masculin : **ce** manteau. Devant une voyelle ou un « h » muet : **cet** habit.', 'Féminin : **cette** robe.', 'Plusieurs : **ces** bottes.', 'Pour montrer : ce manteau**-là**.'] },
    4: { ex: 'Cet hiver, j’ai fait du ski de fond.', p: { demgenre: 118 }, r: ['Féminin : **cette** semaine, **cette** année.', 'Masculin devant une voyelle ou un « h » muet : **cet** hiver, **cet** automne.'] } } },
  cod: { nom: 'Le, la, les, en (pronoms)', ex: 'Je voudrais les essayer. Je vais en prendre deux.', n: {
    3: { p: { codchoix: 89, en: 89, codplace: 89 }, r: ['La robe : je **la** prends. Le chandail : je **le** prends. Les bottes : je **les** prends.', 'Une quantité : j’**en** voudrais deux.', 'Avec deux verbes : je vais **le** prendre.'] } } },
  part: { nom: 'Du, de la, un peu de', ex: 'Je voudrais de la farine.', n: {
    3: { p: { partgenre: 88, partqte: 88 }, r: ['**du** lait, **de la** farine, **de l’**eau.', 'Après une quantité ou « pas » : un peu **de** lait, beaucoup **de** cousins, pas **de** soleil.'] } } },
  futur: { nom: 'Futur proche', ex: 'Il va pleuvoir demain.', n: {
    3: { p: { futsens: 92, futforme: 92, futneg: 85 }, r: ['**Aller** au présent + infinitif : je **vais** travailler.', 'Avec la négation : je **ne** vais **pas** venir.'] } } },
  ci: { nom: 'Lui, leur, y (pronoms)', ex: 'Vous lui envoyez un message. J’y vais tous les jours.', n: {
    4: { p: { luileur: 118, y: 118, ciplace: 118 }, r: ['Je parle **à Marie** : je **lui** parle. Je parle **à mes amis** : je **leur** parle.', 'Sans « à » : j’invite **Marie**, je **l’**invite.', 'Un lieu : j’**y** vais.', 'Avec deux verbes : tu dois **leur** envoyer un courriel.'] } } },
  pc: { nom: 'Passé composé', ex: 'Ma femme est allée à l’hôpital.', n: {
    4: { p: { pcaux: 120, pcpp: [119, 120], pcacc: 120, pcneg: 116 }, r: ['**Avoir** ou **être** au présent + participe passé : on **a pris**, il **est tombé**.', 'Avec « être », le participe s’accorde : elle est allé**e**.', 'Négation : je **n’**ai **pas** aimé.'] } } },
  impf: { nom: 'Imparfait', ex: 'Dans mon pays, j’étais ingénieur.', n: {
    3: { ex: 'Il travaillait comme mécanicien.', p: { impfsens: 91 }, r: ['Présent : il travaill**e**. Imparfait : il travaill**ait**.', 'L’imparfait parle du passé.'] },
    4: { p: { impfetre: 120 }, r: ['J’**étais**, il **était**, elle **était**.'] } } },
  ponct: { nom: 'Ponctuation', ex: 'Où est la banque?', n: {
    2: { p: { ponfin: 65, majus: 65, virg: 65 }, r: ['Une question finit par **?**', 'Une phrase commence par une **majuscule** et finit par un **point**.', 'Un souhait finit par **!** Bonne fête!'] },
    3: { ex: 'J’achète du lait, du pain et des œufs.', p: { ponfin: 93, virg: 93, deuxpts: 93 }, r: ['La virgule sépare les mots d’une liste : du lait**,** du pain et des œufs.', 'Après le moment, au début de la phrase : Demain**,** je travaille.', 'Les deux-points annoncent une liste ou une information : Heures d’ouverture **:** 9 h à 17 h.'] } } },
  comp: { nom: 'Comparer : plus, moins', ex: 'Les bananes sont moins chères que les fraises.', n: {
    4: { p: { compforme: 117, compsens: 121 }, r: ['**plus** + adjectif + **que**, **moins** + adjectif + **que**.', 'L’adjectif s’accorde : les bananes sont moins ch**ères**.', '**La plus** économique : plus économique que toutes les autres.'] } } }
};

const POINTS = {
  alphmaj: { nom: 'Majuscule et minuscule' }, alphordre: { nom: 'Suivre l’alphabet' }, alphchif: { nom: 'Lettres ou chiffres' },
  profsens: { nom: 'Comprendre : homme ou femme' }, profemp: { nom: 'Dire la profession d’une femme' },
  natsens: { nom: 'Comprendre la nationalité' }, natemp: { nom: 'Dire la nationalité d’une femme' },
  quoisens: { nom: 'Comprendre « quoi » et « qu’est-ce que »' }, quoiemp: { nom: 'Employer « quoi » à l’oral' },
  hheure: { nom: 'Lire l’heure' }, hdate: { nom: 'Lire la date' }, habrev: { nom: 'Lire les abréviations' },
  moitoisens: { nom: 'Comprendre « moi », « toi », « vous »' }, moitoiemp: { nom: 'Employer « moi » et « toi »' },
  etemp: { nom: 'Employer « et »' }, etoral: { nom: 'Comprendre « pis » à l’oral' },
  ordresuj: { nom: 'La personne avant le verbe' }, ordrecomp: { nom: 'La suite après le verbe' },
  sens: { nom: 'Comprendre la consigne' }, phrase: { nom: 'Reconnaître une consigne' }, tuvous: { nom: 'Choisir « tu » ou « vous »' },
  forme: { nom: 'Écrire le verbe' }, pronom: { nom: 'Placer le pronom' }, neg: { nom: 'Dire de ne pas faire' },
  etreavoir: { nom: 'Choisir être ou avoir' }, conjea: { nom: 'Accorder avec je, tu, il, vous' },
  possgenre: { nom: 'Choisir mon ou ma' }, posspers: { nom: 'Trouver la bonne personne' },
  ville: { nom: 'À + ville' }, pays: { nom: 'De, du, des + pays' },
  nepas1: { nom: 'Reconnaître « non »' }, nepas2: { nom: 'Placer ne… pas' },
  questsens: { nom: 'Reconnaître une question' }, questemp: { nom: 'Employer est-ce que' },
  intlieu: { nom: 'Choisir où ou d’où' }, intautre: { nom: 'Choisir comment ou combien' },
  cestsens: { nom: 'Comprendre c’est' }, cestemp: { nom: 'Employer c’est' },
  nbsens: { nom: 'Reconnaître un nombre' }, nbemp: { nom: 'Dire un nombre' },
  perssens: { nom: 'Trouver qui parle' }, persemp: { nom: 'Choisir je, j’ ou tu' },
  defgenre: { nom: 'Choisir le ou la' }, defl: { nom: 'L’ devant une voyelle' }, defnb: { nom: 'Un ou plusieurs' },
  indgenre: { nom: 'Choisir un, une ou des' }, indneg: { nom: 'Employer pas de' },
  ala: { nom: 'Au, à la, à l’' }, dela: { nom: 'Du, de la, de l’' },
  modsens: { nom: 'Comprendre pouvoir et devoir' }, modforme: { nom: 'Employer pouvoir' },
  demgenre: { nom: 'Choisir ce, cet ou cette' }, demnb: { nom: 'Employer ces' }, cila: { nom: 'Ajouter -là' },
  codchoix: { nom: 'Choisir le, la ou les' }, en: { nom: 'Employer en' }, codplace: { nom: 'Placer le pronom devant le verbe' },
  partgenre: { nom: 'Choisir du, de la ou de l’' }, partqte: { nom: 'Un peu de, beaucoup de, pas de' },
  futsens: { nom: 'Reconnaître le futur proche' }, futforme: { nom: 'Former le futur proche' }, futneg: { nom: 'Futur proche avec ne… pas' },
  luileur: { nom: 'Choisir lui ou leur' }, y: { nom: 'Employer y' }, ciplace: { nom: 'Placer lui et leur' },
  pcaux: { nom: 'Choisir avoir ou être' }, pcpp: { nom: 'Écrire le participe passé' }, pcacc: { nom: 'Accorder avec être' }, pcneg: { nom: 'Passé composé avec ne… pas' },
  impfsens: { nom: 'Reconnaître l’imparfait' }, impfetre: { nom: 'Employer être à l’imparfait' },
  ponfin: { nom: 'Finir la phrase : . ? !' }, majus: { nom: 'Majuscule et point' }, virg: { nom: 'La virgule' }, deuxpts: { nom: 'Les deux-points' },
  compforme: { nom: 'Écrire une comparaison' }, compsens: { nom: 'Comprendre une comparaison' }
};

const ERREURS = {
  lettre: { nom: 'Lettres ou chiffres confondus', regle: 'Montrer la majuscule et la minuscule ensemble : A, a. Dire l’alphabet dans l’ordre.' },
  heure: { nom: 'Heure mal lue', regle: 'Après midi, on continue de compter : 13 h, c’est 1 h de l’après-midi.' },
  date: { nom: 'Date mal lue', regle: 'En chiffres : année, mois, jour. 2026-03-05, c’est le 5 mars 2026.' },
  abrev: { nom: 'Abréviation non reconnue', regle: 'app. : appartement. boul. : boulevard. av. : avenue. tél. : téléphone.' },
  moitoi: { nom: 'Moi, toi, je, tu confondus', regle: 'Moi, je parle français. Toi, tu parles français. Et toi?' },
  feminin: { nom: 'Féminin oublié ou non reconnu', regle: 'Un homme : enseignant, mexicain. Une femme : enseignante, mexicaine.' },
  etest: { nom: 'Et, est, ai confondus', regle: 'Et ajoute : une fille et un garçon. Est : il est mexicain. Ai : j’ai deux enfants.' },
  ordre: { nom: 'Ordre des mots', regle: 'La personne, le verbe, puis la suite : Ana parle espagnol.' },
  sens: { nom: 'Sens mal compris', regle: 'Revoir le sens avec un geste, une image ou un exemple.' },
  futurproche: { nom: 'Futur proche non reconnu', regle: 'Aller + infinitif : il va pleuvoir.' },
  senscomp: { nom: 'Sens de la comparaison', regle: 'Plus cher : le prix est plus haut. Moins cher : le prix est plus bas.' },
  choixpron: { nom: 'Le, la, les, lui, leur, y confondus', regle: 'Je parle à Marie : je lui parle. J’invite Marie : je l’invite. Un lieu : j’y vais.' },
  tuvous: { nom: 'Mélange de « tu » et de « vous »', regle: 'Un ami : écoute. Un client ou un groupe : écoutez.' },
  stu: { nom: '« s » de trop avec « tu »', regle: 'Verbe en -er : tu parles, mais parle!' },
  infinitif: { nom: 'Infinitif à la place de l’impératif', regle: 'Parler, c’est le nom du verbe. À « vous », la consigne finit en -ez : parlez.' },
  participe: { nom: 'Participe passé à la place de l’impératif', regle: 'Tourné et tournez ont le même son. La consigne à « vous » finit en -ez.' },
  sujet: { nom: 'Phrase avec un sujet', regle: 'La consigne n’a pas de sujet : « Répétez », sans « vous » devant.' },
  irregulier: { nom: 'Verbe irrégulier', regle: 'Être : sois, soyez.' },
  pronom: { nom: 'Pronom mal choisi ou mal placé', regle: 'Après le verbe : donnez-moi, prends-le, reposez-vous.' },
  trait: { nom: 'Trait d’union oublié', regle: 'Verbe + trait d’union + pronom : lave-toi.' },
  negation: { nom: 'Négation', regle: 'Ne + verbe + pas : je ne parle pas, ne touchez pas.' },
  etreavoir: { nom: 'Être et avoir confondus', regle: 'Être : qui je suis. Avoir : ce que j’ai.' },
  personne: { nom: 'Verbe mal accordé avec le sujet', regle: 'Trouver le sujet, puis choisir la forme du verbe.' },
  genre: { nom: 'Masculin et féminin confondus', regle: 'Apprendre le nom avec son déterminant : une banque, un bureau.' },
  nombre: { nom: 'Singulier et pluriel confondus', regle: 'Une personne ou une chose, ou plusieurs?' },
  elision: { nom: 'Forme devant une voyelle ou un « h » muet', regle: 'L’école, cet hiver, mon adresse, je n’ai pas.' },
  contraction: { nom: 'Contraction oubliée ou fautive', regle: 'à + le = au; à + les = aux; de + le = du; de + les = des.' },
  poss: { nom: 'Possessif : mauvaise personne', regle: 'Je : mon. Tu : ton. Il ou elle : son.' },
  prep: { nom: 'Mauvaise préposition', regle: 'Habiter à + ville : j’habite à Québec. Venir de + pays : je viens du Japon.' },
  pasde: { nom: '« De » oublié après « pas » ou une quantité', regle: 'Pas de crayon, un peu de lait, beaucoup de cousins.' },
  apres: { nom: 'Infinitif oublié après aller ou pouvoir', regle: 'Je vais travailler. Vous pouvez prendre le cahier.' },
  conj: { nom: 'Verbe à l’infinitif au lieu de la bonne forme', regle: 'Tu vas inviter. On a pris.' },
  question: { nom: 'Question mal formée ou non reconnue', regle: 'Est-ce que + la phrase : est-ce que tu as des enfants?' },
  motint: { nom: 'Mot de question confondu', regle: 'Où : un lieu. D’où : l’origine. Comment : le nom. Combien : un nombre. Quoi : une chose.' },
  cest: { nom: '« C’est » oublié ou remplacé', regle: 'Pour présenter : c’est mon frère, c’est un livre.' },
  nb: { nom: 'Nombres confondus', regle: 'Dire le nombre et le montrer avec les doigts ou en chiffres.' },
  homophone: { nom: 'Homophones', regle: 'Ces bottes (je les montre). Ses bottes (à lui, à elle). C’est ma botte (je présente).' },
  place: { nom: 'Mot mal placé', regle: 'Le pronom va devant le verbe : je vais le prendre.' },
  en: { nom: '« En » oublié', regle: 'Avec une quantité : j’en voudrais deux.' },
  auxiliaire: { nom: 'Avoir et être confondus au passé composé', regle: 'Aller, arriver, tomber et les verbes pronominaux : être.' },
  pp: { nom: 'Forme du participe passé', regle: 'Prendre : pris. Recevoir : reçu. Voir : vu.' },
  signe: { nom: 'Signe de ponctuation mal choisi', regle: 'Question : ? Souhait : ! Liste : virgule. Annonce : deux-points.' },
  majus: { nom: 'Majuscule ou point oublié', regle: 'Majuscule au début de la phrase, point à la fin.' },
  temps: { nom: 'Présent et imparfait confondus', regle: 'Aujourd’hui : il travaille. Avant : il travaillait.' },
  accord: { nom: 'Accord oublié', regle: 'Elle est allée. Elles sont moins chères.' },
  comparaison: { nom: '« Que » oublié dans la comparaison', regle: 'Plus petit que, moins cher que.' }
};

const QUESTIONS = [
  /* ───────── Niveau 1 ───────── */
  { v: 'imp', id: 'n1-01', n: 1, s: 'sens', t: 'assoc', i: 'Comprendre une consigne', c: 'Associez le mot et l’image.', p: [['Écoutez', '👂'], ['Regardez', '👀'], ['Écrivez', '✍️'], ['Répétez', '🗣️']], x: 'On entend souvent ces mots en classe.' },
  { v: 'imp', id: 'n1-02', n: 1, s: 'sens', t: 'choix', i: 'Comprendre une consigne', c: 'Que faites-vous?', q: '« Écrivez votre nom. »', b: 'J’écris mon nom.', m: [['J’écoute mon nom.', 'sens'], ['Je répète mon nom.', 'sens']], x: 'Écrivez : j’écris.' },
  { v: 'imp', id: 'n1-03', n: 1, s: 'sens', t: 'choix', i: 'Comprendre une consigne', c: 'Choisissez l’image.', q: '« Prenez votre crayon. »', b: '✏️', m: [['📖', 'sens'], ['🪑', 'sens']], x: '✏️ C’est un crayon.' },
  { v: 'imp', id: 'n1-04', n: 1, s: 'sens', t: 'trou', i: 'Comprendre une demande de renseignements personnels et y répondre', c: 'Choisissez le mot.', q: 'Votre nom, lettre par lettre : ___, s’il vous plaît.', b: 'épelez', m: [['venez', 'sens'], ['regardez', 'sens']], x: 'Épelez : A, B, C… une lettre à la fois.' },
  { v: 'imp', id: 'n1-05', n: 1, s: 'sens', t: 'trou', i: 'Comprendre une consigne', c: 'Choisissez le mot.', q: '🪑 ___ sur la chaise.', b: 'Assoyez-vous', m: [['Épelez', 'sens'], ['Répétez', 'sens']], x: 'Assoyez-vous 🪑 est le contraire de levez-vous 🧍.' },
  { v: 'imp', id: 'n1-06', n: 1, s: 'tuvous', t: 'choix', i: 'Comprendre une consigne', c: 'Que dit l’enseignante?', q: '👩‍🏫 L’enseignante parle à toute la classe.', b: 'Écoutez.', m: [['Écoute.', 'tuvous']], x: 'Beaucoup de personnes : vous. Écoutez.' },
  { v: 'imp', id: 'n1-07', n: 1, s: 'tuvous', t: 'choix', i: 'Comprendre une consigne', c: 'Que dites-vous?', q: '🧑‍🤝‍🧑 Vous parlez à votre ami Carlos.', b: 'Regarde.', m: [['Regardez.', 'tuvous']], x: 'Un ami : tu. Regarde.' },
  { v: 'imp', id: 'n1-08', n: 1, s: 'tuvous', t: 'assoc', i: 'Comprendre une consigne', c: 'Associez « tu » et « vous ».', p: [['Écoute', 'Écoutez'], ['Prends', 'Prenez'], ['Viens', 'Venez'], ['Va', 'Allez']], x: 'Avec « vous », la consigne finit souvent par -ez.' },
  { v: 'imp', id: 'n1-09', n: 1, s: 'phrase', t: 'choix', i: 'Comprendre une consigne', c: 'Quelle phrase est une consigne?', b: 'Répétez le mot.', m: [['Il répète le mot.', 'sujet'], ['Je répète le mot.', 'sujet']], x: 'La consigne commence par le verbe : répétez.' },
  { v: 'imp', id: 'n1-10', n: 1, s: 'phrase', t: 'choix', i: 'Comprendre une consigne', c: 'Quelle phrase est une consigne?', b: 'Regarde le livre.', m: [['Tu regardes le livre.', 'sujet'], ['Elle regarde le livre.', 'sujet']], x: 'La consigne commence par le verbe : regarde.' },
  { v: 'imp', id: 'n1-11', n: 1, s: 'neg', t: 'choix', i: 'Comprendre de l’information sur le fonctionnement de la classe', c: 'Manger dans la classe, c’est…', q: '« Ne mangez pas dans la classe. »', b: '❌ interdit', m: [['✅ permis', 'negation']], x: 'Ne… pas : c’est non.' },
  { v: 'imp', id: 'n1-12', n: 1, s: 'neg', t: 'choix', i: 'Comprendre de l’information sur le fonctionnement de la classe', c: 'Quelle phrase dit « non »?', q: '❌ ✍️', b: 'N’écrivez pas ici.', m: [['Écrivez ici.', 'negation']], x: 'N’… pas : c’est non.' },
  { v: 'imp', id: 'n1-13', n: 1, s: 'sens', t: 'carte', i: 'Comprendre une consigne', q: 'Vous ne comprenez pas. Que dites-vous?', a: 'Répétez, s’il…', b: 'Répétez, s’il vous plaît. Je ne comprends pas.' },
  { v: 'pers', id: 'n1-14', n: 1, s: 'persemp', t: 'carte', i: 'Saluer et remercier quelqu’un', q: 'Votre ami Carlos arrive avec un café pour vous. Dites bonjour et merci.', a: 'Bonjour… Merci…', b: 'Bonjour, Carlos! Merci pour le café. Tu es gentil.' },

  /* ───────── Niveau 2 ───────── */
  { v: 'imp', id: 'n2-01', n: 2, s: 'sens', t: 'assoc', i: 'Comprendre une directive', c: 'Associez les contraires.', p: [['Ouvrez', 'Fermez'], ['Montez', 'Descendez'], ['Avancez', 'Reculez'], ['Arrêtez', 'Continuez']], x: 'Un contraire dit l’action opposée.' },
  { v: 'imp', id: 'n2-02', n: 2, s: 'sens', t: 'assoc', i: 'Comprendre une directive', c: 'Complétez les directives.', p: [['Ouvrez', 'la porte.'], ['Enlevez', 'votre manteau.'], ['Lisez', 'la page 12.'], ['Soyez', 'à l’heure.']], x: 'Soyez vient du verbe être.' },
  { v: 'imp', id: 'n2-03', n: 2, s: 'sens', t: 'choix', i: 'Lire un avis simple de l’établissement de formation', c: 'Que faites-vous?', q: '« Enlevez vos bottes à l’entrée. »', b: 'Je retire mes bottes.', m: [['Je mets mes bottes.', 'sens'], ['Je lave mes bottes.', 'sens']], x: 'Enlever est le contraire de mettre.' },
  { v: 'imp', id: 'n2-04', n: 2, s: 'sens', t: 'trou', i: 'Comprendre une demande d’aide', c: 'Choisissez le mot.', q: 'Il fait froid. ___ la fenêtre, s’il vous plaît.', b: 'Fermez', m: [['Ouvrez', 'sens'], ['Lisez', 'sens']], x: 'La fenêtre fermée garde la chaleur.' },
  { v: 'imp', id: 'n2-05', n: 2, s: 'forme', t: 'trou', i: 'Se renseigner sur le fonctionnement de la classe', c: 'Choisissez le mot.', q: 'Madame, le cours commence à 8 h. ___ à l’heure, s’il vous plaît.', b: 'Soyez', m: [['Êtes', 'irregulier'], ['Être', 'infinitif']], x: 'Être est irrégulier : soyez.' },
  { v: 'imp', id: 'n2-06', n: 2, s: 'tuvous', t: 'choix', i: 'Demander et comprendre de l’information sur la localisation', c: 'Que dites-vous?', q: 'Dans la rue, vous parlez à une dame que vous ne connaissez pas.', b: 'Excusez-moi, madame.', m: [['Excuse-moi, madame.', 'tuvous']], x: 'Une personne inconnue : vous. C’est poli.' },
  { v: 'imp', id: 'n2-07', n: 2, s: 'tuvous', t: 'choix', i: 'Donner des renseignements sur la localisation', c: 'Que dites-vous?', q: 'Votre ami va à l’école en autobus.', b: 'Prends l’autobus 12.', m: [['Prenez l’autobus 12.', 'tuvous']], x: 'Un ami : tu. Prends.' },
  { v: 'imp', id: 'n2-08', n: 2, s: 'phrase', t: 'choix', i: 'Comprendre une demande d’aide', c: 'Quelle phrase est une demande?', b: 'Donne-moi le crayon.', m: [['Je te donne le crayon.', 'sujet'], ['Il me donne le crayon.', 'sujet']], x: 'Pas de sujet devant le verbe : donne-moi.' },
  { v: 'imp', id: 'n2-09', n: 2, s: 'phrase', t: 'choix', i: 'Donner des renseignements sur la localisation', c: 'Quelle phrase est une directive?', b: 'Tournez à gauche.', m: [['Je tourne à gauche.', 'sujet'], ['Ils tournent à gauche.', 'sujet']], x: 'Pas de sujet devant le verbe : tournez.' },
  { v: 'imp', id: 'n2-10', n: 2, s: 'forme', t: 'trou', i: 'Donner des renseignements sur la localisation', c: 'Choisissez le mot.', q: 'Madame, pour aller à la banque, ___ à droite.', b: 'tournez', m: [['tourner', 'infinitif'], ['tourné', 'participe']], x: 'Ces mots ont le même son. Avec « vous » : -ez.' },
  { v: 'imp', id: 'n2-11', n: 2, s: 'forme', t: 'trou', i: 'Comprendre une demande d’aide', c: 'Choisissez le mot.', q: 'Madame, ___ plus lentement, s’il vous plaît.', b: 'parlez', m: [['parler', 'infinitif'], ['parlé', 'participe']], x: 'Ces mots ont le même son. Avec « vous » : -ez.' },
  { v: 'imp', id: 'n2-12', n: 2, s: 'forme', t: 'trou', i: 'Comprendre une directive', c: 'Choisissez le mot.', q: 'Madame, ___ les chaises sur les tables, s’il vous plaît.', b: 'mettez', m: [['mettre', 'infinitif'], ['mis', 'participe']], x: 'Mettre, avec « vous » : mettez.' },
  { v: 'imp', id: 'n2-13', n: 2, s: 'forme', t: 'carte', i: 'Donner des renseignements sur la localisation', q: 'Un monsieur cherche la pharmacie. Expliquez-lui le chemin.', a: 'Continuez… Tournez à…', b: 'Continuez tout droit. Tournez à gauche. La pharmacie est à côté de la banque.' },
  { v: 'imp', id: 'n2-14', n: 2, s: 'tuvous', t: 'carte', i: 'Comprendre une demande d’aide', q: 'Une employée parle trop vite. Que lui dites-vous?', a: 'Excusez-moi. Parlez plus…', b: 'Excusez-moi. Parlez plus lentement, s’il vous plaît.' },

  /* ───────── Niveau 3 ───────── */
  { v: 'imp', id: 'n3-01', n: 3, s: 'sens', t: 'assoc', i: 'Comprendre le contenu et les consignes d’une recette', c: 'Complétez les étapes de la recette.', p: [['Allumez', 'le four.'], ['Coupez', 'les carottes en morceaux.'], ['Versez', 'le lait dans la tasse.'], ['Cassez', 'deux œufs.']], x: 'Une recette donne des consignes à « vous ».' },
  { v: 'imp', id: 'n3-02', n: 3, s: 'sens', t: 'choix', i: 'Comprendre une consigne (emploi)', c: 'Que faites-vous?', q: '« Éteignez l’ordinateur avant de partir. »', b: 'J’éteins l’ordinateur, puis je pars.', m: [['Je pars, puis j’éteins l’ordinateur.', 'sens'], ['Je laisse l’ordinateur allumé.', 'sens']], x: 'Avant de partir : d’abord l’ordinateur, ensuite le départ.' },
  { v: 'imp', id: 'n3-03', n: 3, s: 'sens', t: 'choix', i: 'Demander et comprendre des renseignements à propos d’un médicament', c: 'Quand prenez-vous le médicament?', q: '« Prenez ce médicament en mangeant. »', b: 'Pendant le repas', m: [['Avant de dormir', 'sens'], ['Deux heures après le repas', 'sens']], x: 'En mangeant : pendant que vous mangez.' },
  { v: 'imp', id: 'n3-04', n: 3, s: 'forme', t: 'trou', i: 'Demander de l’aide ou un service', c: 'Écrivez le verbe passer.', q: '___-moi ton crayon, s’il te plaît.', r: ['passe'], er: { passes: 'stu', passer: 'infinitif', passez: 'tuvous', 'passé': 'participe' }, x: 'S’il te plaît : tu. Verbe en -er, sans « s » : passe.' },
  { v: 'imp', id: 'n3-05', n: 3, s: 'forme', t: 'trou', i: 'S’informer sur un produit', c: 'Écrivez le verbe donner.', q: 'Bonjour, madame. ___-moi deux kilos de pommes, s’il vous plaît.', r: ['donnez'], er: { donner: 'infinitif', donne: 'tuvous', donnes: 'stu', 'donné': 'participe' }, x: 'S’il vous plaît : vous. Donnez.' },
  { v: 'imp', id: 'n3-06', n: 3, s: 'forme', t: 'trou', i: 'Lire une recette', c: 'Choisissez le mot.', q: '___ une tasse de lait et mélangez.', b: 'Ajoutez', m: [['Ajouter', 'infinitif'], ['Ajouté', 'participe']], x: 'Comme mélangez : ajoutez.' },
  { v: 'imp', id: 'n3-07', n: 3, s: 'forme', t: 'choix', i: 'Demander de l’aide ou un service', c: 'Quelle phrase écrivez-vous à Ana?', q: 'Vous voulez la boîte. Vous dites « tu » à votre collègue Ana.', b: 'Passe-moi la boîte.', m: [['Passes-moi la boîte.', 'stu'], ['Passer-moi la boîte.', 'infinitif']], x: 'Verbe en -er avec « tu » : pas de « s ». Passe-moi.' },
  { v: 'imp', id: 'n3-08', n: 3, s: 'forme', t: 'choix', i: 'Demander de l’aide ou un service', c: 'Quelle phrase écrivez-vous à votre ami?', q: 'Vous êtes en retard. Vous dites « tu » à votre ami.', b: 'Attends-moi.', m: [['Attendre-moi.', 'infinitif'], ['Attendez-moi.', 'tuvous']], x: 'Un ami : tu. Attends-moi.' },
  { v: 'imp', id: 'n3-09', n: 3, s: 'pronom', t: 'choix', i: 'Demander et comprendre des renseignements à propos d’un médicament', c: 'Que remplace « le »?', q: '« Prenez-le avec de l’eau. »', b: 'le comprimé', m: [['la pilule', 'pronom'], ['les gélules', 'pronom']], x: 'Le remplace un nom masculin singulier : le comprimé.' },
  { v: 'imp', id: 'n3-10', n: 3, s: 'pronom', t: 'choix', i: 'Commander au comptoir', c: 'Que dites-vous?', q: '☕ Vous voulez un café.', b: 'Donnez-moi un café, s’il vous plaît.', m: [['Donnez-me un café, s’il vous plaît.', 'pronom'], ['Me donnez un café, s’il vous plaît.', 'pronom']], x: 'Après le verbe, « me » devient « moi » : donnez-moi.' },
  { v: 'imp', id: 'n3-11', n: 3, s: 'tuvous', t: 'trou', i: 'Demander de l’aide ou un service', c: 'Choisissez le mot.', q: 'Monsieur, ___-moi l’adresse, s’il vous plaît.', b: 'donnez', m: [['donne', 'tuvous'], ['donner', 'infinitif']], x: 'Monsieur, s’il vous plaît : vous. Donnez-moi.' },
  { v: 'imp', id: 'n3-12', n: 3, s: 'tuvous', t: 'assoc', i: 'Comprendre une consigne (emploi)', c: 'Associez « tu » et « vous ».', p: [['Passe', 'Passez'], ['Attends', 'Attendez'], ['Choisis', 'Choisissez'], ['Écris', 'Écrivez']], x: 'Choisir et finir prennent -issez avec « vous ».' },
  { v: 'imp', id: 'n3-13', n: 3, s: 'pronom', t: 'carte', i: 'Demander de l’aide ou un service', q: 'Au travail, une boîte est trop lourde. Demandez de l’aide à votre collègue.', a: 'Aide-moi à…', b: 'Aide-moi à porter la boîte, s’il te plaît.' },
  { v: 'imp', id: 'n3-14', n: 3, s: 'forme', t: 'carte', i: 'Comprendre le contenu et les consignes d’une recette', q: 'Pensez à une recette facile. Dites trois étapes.', a: 'D’abord, coupez… Ensuite, ajoutez… Puis, mélangez…', b: 'D’abord, coupez les tomates. Ensuite, ajoutez du sel. Puis, mélangez.' },

  /* ───────── Niveau 4 ───────── */
  { v: 'imp', id: 'n4-01', n: 4, s: 'forme', t: 'trou', i: 'Expliquer un itinéraire', c: 'Écrivez le verbe tourner avec « tu ».', q: 'Au feu de circulation, ___ à gauche.', r: ['tourne'], er: { tournes: 'stu', tourner: 'infinitif', tournez: 'tuvous', 'tourné': 'participe' }, x: 'Verbe en -er avec « tu » : pas de « s ». Tourne.' },
  { v: 'imp', id: 'n4-02', n: 4, s: 'forme', t: 'trou', i: 'Comprendre les recommandations d’un professionnel de la santé', c: 'Écrivez le verbe se reposer avec « vous ».', q: 'Vous avez une bronchite. ___ pendant deux jours.', r: ['reposez-vous'], er: { 'vous reposez': 'pronom', reposez: 'pronom', 'se reposer': 'infinitif', 'reposer-vous': 'infinitif', 'repose-toi': 'tuvous', 'reposez vous': 'trait' }, x: 'Le pronom va après le verbe, avec un trait d’union.' },
  { v: 'imp', id: 'n4-03', n: 4, s: 'forme', t: 'trou', i: 'Donner des directives simples pendant une activité', c: 'Écrivez le verbe se laver avec « tu ».', q: '___ les mains avant de cuisiner.', r: ['lave-toi'], er: { 'laves-toi': 'stu', 'lave-te': 'pronom', lave: 'pronom', 'te lave': 'pronom', 'se laver': 'infinitif', 'lavez-vous': 'tuvous', 'lave toi': 'trait' }, x: 'Te devient toi après le verbe : lave-toi.' },
  { v: 'imp', id: 'n4-04', n: 4, s: 'forme', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase écrivez-vous à Marc?', q: 'Le plancher est mouillé. Vous parlez à votre collègue Marc.', b: 'Sois prudent.', m: [['Es prudent.', 'irregulier'], ['Être prudent.', 'infinitif']], x: 'Être est irrégulier : sois, soyez.' },
  { v: 'imp', id: 'n4-05', n: 4, s: 'neg', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase est bien écrite?', q: 'Il est interdit de dépasser la ligne.', b: 'Ne dépassez pas la ligne.', m: [['Ne dépasser pas la ligne.', 'infinitif'], ['Dépassez ne pas la ligne.', 'negation']], x: 'Ne + verbe + pas.' },
  { v: 'imp', id: 'n4-06', n: 4, s: 'neg', t: 'trou', i: 'Donner des directives (emploi)', c: 'Dites le contraire avec « vous ». Écrivez toute la phrase.', q: '« Touchez la machine. » → ___', r: ['ne touchez pas la machine', 'ne touchez pas à la machine'], er: { 'touchez pas la machine': 'negation', 'touchez pas à la machine': 'negation', 'ne touchez la machine': 'negation', 'ne toucher pas la machine': 'infinitif', 'ne pas toucher la machine': 'infinitif', 'ne touche pas la machine': 'tuvous' }, x: 'À l’écrit, il faut les deux mots : ne touchez pas.' },
  { v: 'imp', id: 'n4-07', n: 4, s: 'neg', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase est bien écrite?', q: 'Vous dites « tu » à une nouvelle collègue.', b: 'Ne range pas la facture ici.', m: [['Ne ranges pas la facture ici.', 'stu'], ['Ne ranger pas la facture ici.', 'infinitif']], x: 'Avec la négation aussi : pas de « s ».' },
  { v: 'imp', id: 'n4-08', n: 4, s: 'neg', t: 'choix', i: 'Comprendre les recommandations d’un professionnel de la santé', c: 'Que veut dire la pharmacienne?', q: '🗣️ « Prenez-le pas avec de l’alcool. »', b: 'L’alcool est interdit avec ce médicament.', m: [['Il faut boire de l’alcool avec ce médicament.', 'negation'], ['Il ne faut plus prendre ce médicament.', 'sens']], x: 'À l’oral, on entend souvent : prenez-le pas. À l’écrit : ne le prenez pas.' },
  { v: 'imp', id: 'n4-09', n: 4, s: 'pronom', t: 'choix', i: 'Donner des directives (emploi)', c: 'Remplacez « à la cliente ».', q: '« Envoyez le courriel à la cliente. »', b: 'Envoyez-lui le courriel.', m: [['Envoyez-la le courriel.', 'pronom'], ['Envoyez-leur le courriel.', 'pronom']], x: 'À une personne : lui. À plusieurs : leur.' },
  { v: 'imp', id: 'n4-10', n: 4, s: 'pronom', t: 'choix', i: 'Donner des directives (emploi)', c: 'Remplacez « le casque ».', q: '« Prends le casque. »', b: 'Prends-le.', m: [['Prends-lui.', 'pronom'], ['Le prends.', 'pronom']], x: 'Le pronom va après le verbe, avec un trait d’union.' },
  { v: 'imp', id: 'n4-11', n: 4, s: 'sens', t: 'choix', i: 'Comprendre des directives (emploi)', c: 'Que faites-vous en premier?', q: '« Avant de réparer la lampe, coupez le courant. »', b: 'Je coupe le courant.', m: [['Je répare la lampe.', 'sens'], ['J’allume la lampe.', 'sens']], x: 'Avant de réparer : le courant d’abord.' },
  { v: 'imp', id: 'n4-12', n: 4, s: 'sens', t: 'choix', i: 'Lire le mode d’emploi d’un appareil', c: 'À quoi sert le bouton rouge?', q: '« Appuyez sur le bouton rouge pour arrêter l’appareil. »', b: 'À arrêter l’appareil', m: [['À démarrer l’appareil', 'sens'], ['À nettoyer l’appareil', 'sens']], x: 'Pour arrêter : le bouton arrête l’appareil.' },
  { v: 'imp', id: 'n4-13', n: 4, s: 'tuvous', t: 'assoc', i: 'Donner des directives simples pendant une activité', c: 'Associez « tu » et « vous ».', p: [['Lève-toi', 'Levez-vous'], ['Repose-toi', 'Reposez-vous'], ['Habille-toi', 'Habillez-vous'], ['Lave-toi', 'Lavez-vous']], x: 'Toi avec « tu », vous avec « vous ».' },
  { v: 'imp', id: 'n4-14', n: 4, s: 'phrase', t: 'choix', i: 'Donner des directives (emploi)', c: 'Quelle phrase est à l’impératif?', q: '« Vous devez ranger les outils. »', b: 'Rangez les outils.', m: [['Vous rangez les outils.', 'sujet'], ['Rangé les outils.', 'participe']], x: 'Pas de sujet, et le verbe finit en -ez.' },
  { v: 'imp', id: 'n4-15', n: 4, s: 'neg', t: 'carte', i: 'Donner des directives (emploi)', q: 'Un nouvel employé commence aujourd’hui. Donnez-lui trois directives.', a: 'Mets… Ne touche pas… Appelle-moi si…', b: 'Mets tes gants. Ne touche pas le bouton rouge. Appelle-moi si tu as une question.' },
  { v: 'imp', id: 'n4-16', n: 4, s: 'forme', t: 'carte', i: 'Expliquer un itinéraire', q: 'Une amie va de l’école à votre maison. Expliquez-lui le chemin.', a: 'Sors de l’école. Tourne… Continue jusqu’à…', b: 'Sors de l’école. Tourne à droite. Continue jusqu’à la pharmacie. Ma maison est en face.' }
];
