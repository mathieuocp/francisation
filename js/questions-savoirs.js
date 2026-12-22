/* Suite de la banque : les savoirs autres que l'impératif. Mêmes règles que questions.js.
   o : true = « Écouter » lit aussi les réponses proposées (savoir prescrit à l'oral) ; false = pas d'écoute, la voix donnerait la réponse.
   T = mots manquants (choix), E = réponse écrite, K = choix de réponse, L = association, F = carte recto verso. */
{
  const T = (s, q, b, m, x) => ({ s, t: 'trou', c: 'Choisissez le mot.', q, b, m, x });
  const P = (s, q, b, m, x) => ({ ...T(s, q, b, m, x), c: 'Choisissez le signe.' });
  const E = (s, c, q, r, er, x) => ({ s, t: 'trou', c, q, r: [].concat(r), er, x });
  const K = (s, c, q, b, m, x) => ({ s, t: 'choix', c, q, b, m, x });
  const L = (s, e, c, p, x) => ({ s, e, t: 'assoc', c, p, x });
  const F = (s, q, a, b) => ({ s, t: 'carte', q, a, b });
  const bloc = (v, n, i, l) => l.forEach((q, k) => QUESTIONS.push({ id: `${v}${n}-${k + 1}`, v, n, i, ...q }));
  const BIEN = 'Quelle phrase est bien écrite?';

  /* ───────── Niveau 1 ───────── */
  bloc('etre', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    T('etreavoir', 'Je ___ mexicain.', 'suis', [['ai', 'etreavoir'], ['es', 'personne']], 'La nationalité : être. Je suis.'),
    T('etreavoir', 'J’___ deux enfants.', 'ai', [['suis', 'etreavoir'], ['a', 'personne']], 'Les enfants : avoir. J’ai.'),
    T('etreavoir', 'Tu ___ des enfants?', 'as', [['es', 'etreavoir'], ['a', 'personne']], 'Les enfants : avoir. Tu as.'),
    T('etreavoir', 'Elle ___ professeure.', 'est', [['a', 'etreavoir'], ['es', 'personne']], 'La profession : être. Elle est.'),
    T('conjea', 'Vous ___ brésilien?', 'êtes', [['est', 'personne'], ['avez', 'etreavoir']], 'Être avec « vous » : vous êtes.'),
    L('conjea', 'personne', 'Associez les mots du verbe être.', [['Je', 'suis'], ['Tu', 'es'], ['Il', 'est'], ['Vous', 'êtes']], 'Tu es et il est ont presque le même son.'),
    L('conjea', 'personne', 'Associez les mots du verbe avoir.', [['J’', 'ai'], ['Tu', 'as'], ['Elle', 'a'], ['Vous', 'avez']], 'Tu as : avec un « s ».'),
    F('etreavoir', 'Avez-vous des enfants?', 'Oui, j’ai… / Non, je n’ai pas…', 'Oui, j’ai deux enfants : une fille et un garçon.')
  ]);
  bloc('poss', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    T('possgenre', '___ nom, c’est Luis.', 'Mon', [['Ma', 'genre']], 'Un nom : masculin. Mon nom.'),
    T('possgenre', 'J’ai une fille. C’est ___ fille.', 'ma', [['mon', 'genre'], ['ta', 'poss']], 'Une fille : féminin. Ma fille.'),
    T('possgenre', 'C’est quoi, ___ adresse?', 'ton', [['ta', 'elision']], 'Adresse est féminin, mais commence par une voyelle : ton adresse.'),
    K('posspers', 'Que dites-vous?', 'Le crayon est à vous.', 'C’est mon crayon.', [['C’est ton crayon.', 'poss'], ['C’est son crayon.', 'poss']], 'À moi : mon.'),
    K('posspers', 'Que dites-vous?', 'Vous parlez à un monsieur que vous ne connaissez pas.', 'Quelle est votre adresse?', [['Quelle est ton adresse?', 'tuvous']], 'Une personne inconnue : votre. C’est poli.'),
    L('posspers', 'poss', 'Associez la personne et le mot.', [['Je', 'mon nom'], ['Tu', 'ton nom'], ['Il', 'son nom'], ['Vous', 'votre nom']], 'Je : mon. Tu : ton. Il : son. Vous : votre.'),
    T('posspers', 'Le fils de Carlos s’appelle Luis. C’est ___ fils.', 'son', [['mon', 'poss'], ['ton', 'poss']], 'Le fils de Carlos : son fils.'),
    F('possgenre', 'Présentez une personne que vous aimez.', 'C’est mon… / C’est ma…', 'C’est mon ami. Il s’appelle Luis.')
  ]);
  bloc('lieu', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    T('ville', 'J’habite ___ Saguenay.', 'à', [['de', 'prep'], ['du', 'prep']], 'Habiter + à + ville.'),
    K('ville', 'Choisissez la réponse.', 'Où habitez-vous?', 'J’habite à Rivière-du-Loup.', [['Je viens du Pérou.', 'sens'], ['Je suis péruvien.', 'sens']], 'Où habitez-vous? Une ville : à.'),
    T('ville', 'Ana habite ___ Québec et travaille à Lévis.', 'à', [['de', 'prep'], ['des', 'prep']], 'Habiter + à + ville.'),
    T('pays', 'Je viens ___ Guatemala.', 'du', [['de', 'contraction'], ['des', 'nombre']], 'Le Guatemala : du Guatemala.'),
    T('pays', 'Je viens ___ Colombie.', 'de', [['du', 'genre'], ['des', 'nombre']], 'La Colombie : de Colombie.'),
    T('pays', 'Je viens ___ Philippines.', 'des', [['du', 'nombre'], ['de', 'contraction']], 'Les Philippines : des Philippines.'),
    L('pays', 'genre', 'Associez le pays et la réponse.', [['Le Mexique', 'Je viens du Mexique.'], ['La Colombie', 'Je viens de Colombie.'], ['Les Philippines', 'Je viens des Philippines.'], ['L’île Maurice', 'Je viens de l’île Maurice.']], 'Le : du. La : de. Les : des. L’île Maurice : de l’île Maurice.'),
    K('pays', 'Choisissez la réponse.', 'D’où venez-vous?', 'Je viens du Maroc.', [['J’habite à Montréal.', 'sens'], ['Je parle arabe.', 'sens']], 'D’où : le pays d’origine.'),
    F('pays', 'De quel pays venez-vous?', 'Je viens de… / du… / des…', 'Je viens du Mexique.')
  ]);
  bloc('negp', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    K('nepas1', 'Quelle phrase dit « non »?', '', 'Je ne parle pas français.', [['Je parle français.', 'negation'], ['Je parle un peu français.', 'negation']], 'Ne… pas : c’est non.'),
    K('nepas1', 'Elle est mariée?', '« Elle n’est pas mariée. »', '❌ Non', [['✅ Oui', 'negation']], 'N’… pas : c’est non.'),
    K('nepas1', 'Il a des enfants?', '« Il n’a pas d’enfants. »', '❌ Non', [['✅ Oui', 'negation']], 'N’… pas : c’est non.'),
    K('nepas2', BIEN, '', 'Je ne parle pas anglais.', [['Je ne pas parle anglais.', 'negation'], ['Je parle ne pas anglais.', 'negation']], 'Ne + verbe + pas.'),
    T('nepas2', 'Je ___ comprends pas.', 'ne', [['n’', 'elision'], ['non', 'negation']], 'Ne + verbe + pas.'),
    T('nepas2', 'Je n’ai ___ d’enfants.', 'pas', [['non', 'negation'], ['ne', 'negation']], 'N’ + ai + pas.'),
    L('nepas2', 'negation', 'Associez oui et non.', [['Je parle.', 'Je ne parle pas.'], ['J’ai.', 'Je n’ai pas.'], ['Je suis.', 'Je ne suis pas.'], ['Je comprends.', 'Je ne comprends pas.']], 'Ne et pas entourent le verbe.'),
    F('nepas2', 'Quelles langues parlez-vous?', 'Je parle… Je ne parle pas…', 'Je parle espagnol. Je ne parle pas chinois.')
  ]);
  bloc('quest', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    { ...K('questsens', 'Quelle phrase est une question?', '', 'Est-ce que tu as des enfants?', [['Tu as des enfants.', 'question'], ['J’ai des enfants.', 'question']], 'Est-ce que… : c’est une question.'), o: true },
    { ...K('questsens', 'Quelle phrase est une question?', '', 'Avez-vous des enfants?', [['Vous avez des enfants.', 'question'], ['Il a des enfants.', 'question']], 'Le verbe est devant « vous » : avez-vous? C’est une question.'), o: true },
    L('questsens', 'question', 'Associez la question et la réponse.', [['As-tu des enfants?', 'Oui, j’ai deux filles.'], ['Parlez-vous français?', 'Oui, un peu.'], ['Est-ce que tu es mexicain?', 'Non, je suis colombien.'], ['Comment vous appelez-vous?', 'Ana Silva.']], 'Oui ou non répond à « est-ce que », « as-tu », « parlez-vous ».'),
    T('questemp', '___ tu parles espagnol?', 'Est-ce que', [['Qu’est-ce que', 'question'], ['C’est', 'question']], 'Est-ce que + tu parles.'),
    T('questemp', 'Est-ce ___ tu habites à Québec?', 'que', [['quoi', 'question'], ['qui', 'question']], 'Est-ce que + tu habites.'),
    K('questemp', BIEN, '', 'Est-ce que vous êtes marié?', [['Est-ce que êtes-vous marié?', 'question'], ['Est-ce vous êtes marié?', 'question']], 'Est-ce que + vous êtes.'),
    K('questemp', 'Que dites-vous?', 'Vous parlez à votre amie Ana. Posez-lui une question.', 'Est-ce que tu as des enfants?', [['Est-ce que j’ai des enfants?', 'personne'], ['Tu as des enfants.', 'question']], 'Vous parlez à Ana : tu. Est-ce que tu as…?'),
    F('questemp', 'Posez deux questions à une nouvelle personne de la classe.', 'Est-ce que tu…?', 'Est-ce que tu parles anglais? Est-ce que tu as des enfants?')
  ]);
  bloc('inter', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    T('intlieu', '___ habitez-vous? À Rivière-du-Loup.', 'Où', [['D’où', 'motint'], ['Combien', 'motint']], 'À Rivière-du-Loup : un lieu. Où.'),
    T('intlieu', '___ venez-vous? Du Guatemala.', 'D’où', [['Où', 'motint'], ['Combien', 'motint']], 'Du Guatemala : le pays d’origine. D’où.'),
    T('intautre', '___ vous appelez-vous? Ana Silva.', 'Comment', [['Où', 'motint'], ['Combien', 'motint']], 'Le nom : comment.'),
    T('intautre', '___ d’enfants avez-vous? Deux.', 'Combien', [['Comment', 'motint'], ['Où', 'motint']], 'Deux : un nombre. Combien.'),
    L('intlieu', 'motint', 'Associez la question et la réponse.', [['Où habites-tu?', 'À Québec.'], ['D’où viens-tu?', 'Des Philippines.'], ['Comment t’appelles-tu?', 'Luis.'], ['Combien d’enfants as-tu?', 'Trois.']], 'Où : un lieu. D’où : l’origine. Comment : le nom. Combien : un nombre.'),
    K('intautre', 'Choisissez la réponse.', 'Combien d’enfants avez-vous?', 'J’ai trois enfants.', [['Je m’appelle Ana.', 'motint'], ['J’habite à Lévis.', 'motint']], 'Combien : un nombre. Trois.'),
    K('intlieu', 'Choisissez la réponse.', 'D’où viens-tu?', 'Je viens de Colombie.', [['J’habite à Québec.', 'motint'], ['Je parle espagnol.', 'motint']], 'D’où : le pays d’origine.'),
    K('intlieu', 'Quelle question posez-vous?', 'Vous voulez savoir la ville de Carlos.', 'Où habites-tu, Carlos?', [['D’où viens-tu, Carlos?', 'motint'], ['Comment t’appelles-tu?', 'motint']], 'Une ville où on habite : où.'),
    F('intlieu', 'Posez trois questions à une nouvelle personne de la classe.', 'Comment…? D’où…? Où…?', 'Comment t’appelles-tu? D’où viens-tu? Où habites-tu?')
  ]);
  bloc('cest', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    L('cestsens', 'sens', 'Associez la phrase et l’image.', [['C’est un livre.', '📖'], ['C’est un crayon.', '✏️'], ['C’est une porte.', '🚪'], ['C’est une chaise.', '🪑']], 'C’est + un ou une + l’objet.'),
    K('cestsens', 'Que veut dire la phrase?', '« C’est mon frère Luis. »', 'Luis est mon frère.', [['Luis est mon fils.', 'sens'], ['Je suis Luis.', 'sens']], 'C’est présente une personne.'),
    T('cestemp', '___ mon mari.', 'C’est', [['Est', 'cest'], ['Ses', 'homophone']], 'Pour présenter une personne : c’est.'),
    T('cestemp', 'Mon nom, ___ Jacques.', 'c’est', [['suis', 'cest'], ['ses', 'homophone']], 'Mon nom, c’est…'),
    K('cestemp', BIEN, '', 'C’est ma fille.', [['Est ma fille.', 'cest'], ['C’est mon fille.', 'genre']], 'C’est + ma fille.'),
    K('cestemp', 'Choisissez la réponse.', 'C’est quoi, ton adresse?', 'C’est le 12, rue Principale.', [['C’est mon frère.', 'sens'], ['Est le 12, rue Principale.', 'cest']], 'Mon adresse, c’est…'),
    F('cestemp', 'Montrez trois objets de la classe. Dites les noms.', 'C’est un… C’est une…', 'C’est un livre. C’est une table. C’est un crayon.')
  ]);
  bloc('nb', 1, 'Comprendre une demande de renseignements personnels et y répondre', [
    L('nbsens', 'nb', 'Associez le mot et le chiffre.', [['deux', '2'], ['cinq', '5'], ['sept', '7'], ['neuf', '9']], 'Deux, cinq, sept, neuf : 2, 5, 7, 9.'),
    L('nbsens', 'nb', 'Associez le mot et le chiffre.', [['un', '1'], ['trois', '3'], ['six', '6'], ['huit', '8']], 'Un, trois, six, huit : 1, 3, 6, 8.'),
    K('nbsens', 'Choisissez le chiffre.', '« quatre »', '4', [['7', 'nb'], ['5', 'nb']], 'Quatre : 4.'),
    E('nbsens', 'Écrivez le chiffre.', '« cinq » : ___', '5', { 4: 'nb', 7: 'nb', 15: 'nb' }, 'Cinq : 5.'),
    T('nbemp', '👧👧 J’ai ___ filles.', 'deux', [['trois', 'nb'], ['dix', 'nb']], 'Une fille, deux filles.'),
    K('nbemp', 'Combien de crayons?', '✏️✏️✏️', 'trois crayons', [['deux crayons', 'nb'], ['six crayons', 'nb']], 'Un, deux, trois : trois crayons.'),
    T('nbemp', 'Numéro 4-1-8 : quatre, un, ___.', 'huit', [['six', 'nb'], ['neuf', 'nb']], '8 : huit.'),
    F('nbemp', 'Dites ce numéro, un chiffre à la fois : 418 555-0199.', 'Quatre, un, huit…', 'Quatre, un, huit, cinq, cinq, cinq, zéro, un, neuf, neuf.')
  ]);
  bloc('pers', 1, 'Comprendre et donner des renseignements concernant l’identité', [
    L('perssens', 'personne', 'Associez la personne et le mot.', [['Moi', 'je'], ['Toi', 'tu'], ['Luis', 'il'], ['Ana', 'elle']], 'Moi : je. Toi : tu. Un homme : il. Une femme : elle.'),
    K('perssens', 'Qui parle espagnol?', '« Elle parle espagnol. »', 'Ana', [['Carlos', 'genre'], ['Moi', 'personne']], 'Elle : une femme. Ana.'),
    K('perssens', 'À qui parlez-vous?', '« Vous êtes marocain? »', 'À un monsieur, le premier jour', [['À mon ami Carlos', 'tuvous'], ['À mon fils', 'tuvous']], 'Une personne inconnue : vous. C’est poli.'),
    K('perssens', 'Qui parle français?', '« En classe, on parle français. »', 'Toute la classe', [['Luis seulement', 'personne'], ['Ana seulement', 'personne']], 'On : plusieurs personnes. Ici, toute la classe.'),
    K('perssens', 'À qui parlez-vous?', '« Vous êtes mes amis. »', 'À Ana et Luis', [['À Ana seulement', 'nombre'], ['À Luis seulement', 'nombre']], 'Deux personnes ou plus : vous.'),
    T('persemp', '___ m’appelle Luis.', 'Je', [['Tu', 'personne'], ['Vous', 'personne']], 'Je m’appelle : c’est moi.'),
    T('persemp', '___ ai deux enfants.', 'J’', [['Je', 'elision'], ['Tu', 'personne']], 'Devant une voyelle, je devient j’ : j’ai.'),
    T('persemp', '___ as deux enfants.', 'Tu', [['Je', 'personne'], ['Il', 'personne']], 'Tu as, avec un « s ».'),
    K('persemp', 'Que dites-vous?', 'Vous parlez de vous.', 'Je viens des Philippines.', [['Tu viens des Philippines.', 'personne'], ['Il vient des Philippines.', 'personne']], 'Moi : je.'),
    F('persemp', 'Présentez-vous à la classe.', 'Je m’appelle… Je viens de… Je parle…', 'Je m’appelle Ana. Je viens de Colombie. Je parle espagnol.')
  ]);

  const FORM = 'Lire un formulaire d’inscription et y transcrire des renseignements', IDENT = 'Comprendre et donner des renseignements concernant l’identité';
  bloc('alpha', 1, FORM, [
    L('alphmaj', 'lettre', 'Associez la majuscule et la minuscule.', [['A', 'a'], ['B', 'b'], ['G', 'g'], ['R', 'r']], 'Majuscule : A. Minuscule : a.'),
    L('alphmaj', 'lettre', 'Associez la majuscule et la minuscule.', [['D', 'd'], ['E', 'e'], ['H', 'h'], ['Q', 'q']], 'Majuscule : D. Minuscule : d.'),
    K('alphmaj', 'Choisissez la minuscule.', 'M', 'm', [['n', 'lettre'], ['w', 'lettre']], 'Majuscule : M. Minuscule : m.'),
    K('alphmaj', 'Quel prénom est bien écrit?', '', 'Ana', [['ana', 'majus'], ['aNa', 'majus']], 'Un prénom commence par une majuscule : Ana.'),
    { ...T('alphordre', 'A, B, ___, D', 'C', [['E', 'lettre'], ['S', 'lettre']], 'A, B, C, D.'), c: 'Choisissez la lettre.' },
    { ...T('alphordre', 'P, Q, R, ___', 'S', [['T', 'lettre'], ['C', 'lettre']], 'P, Q, R, S.'), c: 'Choisissez la lettre.' },
    K('alphchif', 'Quel est le numéro de téléphone?', 'Ana Silva, 12, rue Principale, 418 555-0199', '418 555-0199', [['12, rue Principale', 'sens'], ['Ana Silva', 'sens']], 'Un numéro de téléphone a 10 chiffres.'),
    K('alphchif', 'Où sont les chiffres?', '', '4, 1, 8', [['A, B, C', 'lettre'], ['d, e, f', 'lettre']], '4, 1, 8 : des chiffres. A, B, C : des lettres.'),
    F('alphordre', 'Épelez votre nom.', 'Une lettre à la fois : A, B, C…', 'Silva : S, I, L, V, A.')
  ]);
  bloc('fprof', 1, IDENT, [
    K('profsens', 'Qui parle?', '« Je suis infirmière. »', '👩 Une femme', [['👨 Un homme', 'feminin']], 'Une femme : infirmière. Un homme : infirmier.'),
    K('profsens', 'Qui parle?', '« Je suis cuisinier. »', '👨 Un homme', [['👩 Une femme', 'feminin']], 'Un homme : cuisinier. Une femme : cuisinière.'),
    L('profsens', 'sens', 'Associez les mots de la même profession.', [['👨 enseignant', '👩 enseignante'], ['👨 directeur', '👩 directrice'], ['👨 mécanicien', '👩 mécanicienne'], ['👨 cuisinier', '👩 cuisinière']], 'La fin du mot change : enseignant, enseignante.'),
    T('profemp', '👩 Je suis ___.', 'enseignante', [['enseignant', 'feminin']], 'Une femme : enseignante. On entend le « t ».'),
    T('profemp', '👩 Tu es ___?', 'directrice', [['directeur', 'feminin']], 'Une femme : directrice.'),
    T('profemp', '👩 Elle est ___.', 'mécanicienne', [['mécanicien', 'feminin']], 'Une femme : mécanicienne.'),
    K('profemp', 'Ana parle d’elle. Que dit-elle?', '👩 Ana est vendeuse.', '« Je suis vendeuse. »', [['« Je suis vendeur. »', 'feminin'], ['« Tu es vendeuse. »', 'personne']], 'Ana est une femme : vendeuse.'),
    F('profemp', 'Quelle est votre profession, ici ou dans votre pays?', 'Je suis…', 'Ana : « Je suis enseignante. » Luis : « Je suis enseignant. »')
  ].map(q => ({ ...q, o: true })));
  bloc('fnat', 1, IDENT, [
    K('natsens', 'Qui parle?', '« Je suis mexicaine. »', '👩 Une femme', [['👨 Un homme', 'feminin']], 'Une femme : mexicaine. Un homme : mexicain.'),
    K('natsens', 'Qui parle?', '« Je suis colombien. »', '👨 Un homme', [['👩 Une femme', 'feminin']], 'Un homme : colombien. Une femme : colombienne.'),
    L('natsens', 'sens', 'Associez les mots de la même nationalité.', [['👨 marocain', '👩 marocaine'], ['👨 philippin', '👩 philippine'], ['👨 mauricien', '👩 mauricienne'], ['👨 chinois', '👩 chinoise']], 'La fin du mot change : marocain, marocaine.'),
    L('natsens', 'sens', 'Associez le pays et la nationalité.', [['Le Guatemala', '👩 guatémaltèque'], ['Le Maroc', '👩 marocaine'], ['La Colombie', '👩 colombienne'], ['Les Philippines', '👩 philippine']], 'Le Maroc : marocaine. La Colombie : colombienne.'),
    T('natemp', '👩 Je suis ___.', 'marocaine', [['marocain', 'feminin'], ['Maroc', 'sens']], 'Une femme : marocaine. On entend le « n ».'),
    T('natemp', '👩 Tu es ___?', 'chinoise', [['chinois', 'feminin'], ['Chine', 'sens']], 'Une femme : chinoise.'),
    K('natemp', 'Ana parle d’elle. Que dit-elle?', '👩 Ana vient de Colombie.', '« Je suis colombienne. »', [['« Je suis colombien. »', 'feminin'], ['« Je suis Colombie. »', 'sens']], 'Ana est une femme : colombienne.'),
    F('natemp', 'Quelle est votre nationalité?', 'Je suis…', 'Ana : « Je suis colombienne. » Luis : « Je suis colombien. »')
  ].map(q => ({ ...q, o: true })));
  bloc('quoi', 1, IDENT, [
    L('quoisens', 'motint', 'Associez la question et la réponse.', [['C’est quoi, ton nom?', 'Luis Silva.'], ['C’est quoi, ton adresse?', '12, rue Principale.'], ['C’est quoi, ton numéro?', '418 555-0199.'], ['Qu’est-ce que c’est? 📖', 'C’est un livre.']], 'Le mot après « quoi » vous aide : nom, adresse, numéro.'),
    K('quoisens', 'Choisissez la réponse.', '✏️ Qu’est-ce que c’est?', 'C’est un crayon.', [['C’est Carlos.', 'sens'], ['C’est à Québec.', 'sens']], 'Qu’est-ce que c’est? Un objet.'),
    K('quoisens', 'Choisissez la réponse.', 'C’est quoi, ta profession?', 'Je suis cuisinier.', [['J’habite à Lévis.', 'motint'], ['Je m’appelle Luis.', 'motint']], 'Profession : je suis cuisinier.'),
    K('quoisens', 'Quelle question posez-vous?', 'Vous voulez savoir le nom d’un objet.', 'Qu’est-ce que c’est?', [['Où est-ce?', 'motint'], ['Comment t’appelles-tu?', 'motint']], 'Un objet : qu’est-ce que c’est?'),
    { ...T('quoiemp', 'C’est ___, ton nom?', 'quoi', [['que', 'motint'], ['combien', 'motint']], 'À un ami : c’est quoi, ton nom?'), o: true },
    { ...T('quoiemp', 'C’est ___, ton adresse?', 'quoi', [['que', 'motint'], ['qui', 'motint']], 'À un ami : c’est quoi, ton adresse?'), o: true },
    { ...K('quoiemp', 'Que dites-vous?', 'Vous voulez le numéro de téléphone de votre amie.', 'C’est quoi, ton numéro?', [['C’est quoi, mon numéro?', 'poss'], ['C’est que, ton numéro?', 'motint']], 'À une amie : c’est quoi, ton numéro?'), o: true },
    F('quoiemp', 'Montrez un objet à un ami. Posez une question.', 'C’est quoi…?', 'C’est quoi, ça? C’est un cahier.')
  ]);
  bloc('hda', 1, FORM, [
    L('hheure', 'heure', 'Associez l’heure et les mots.', [['8 h', 'huit heures'], ['8 h 30', 'huit heures trente'], ['12 h', 'midi'], ['0 h', 'minuit']], '12 h : midi. 0 h : minuit.'),
    K('hheure', 'Quelle heure est-il?', '🕘', '9 h', [['12 h', 'heure'], ['6 h', 'heure']], 'La petite aiguille montre l’heure : 9.'),
    K('hheure', 'Choisissez la même heure.', '13 h', '1 h de l’après-midi', [['3 h de l’après-midi', 'heure'], ['1 h du matin', 'heure']], 'Midi : 12 h. Une heure après : 13 h.'),
    K('hheure', 'À quelle heure commence le cours?', 'Cours : de 8 h 30 à 15 h 30', '8 h 30', [['15 h 30', 'heure'], ['8 h', 'heure']], 'Le cours commence à 8 h 30 et finit à 15 h 30.'),
    L('hdate', 'date', 'Associez les deux dates.', [['2026-01-08', '8 janvier 2026'], ['2026-08-01', '1er août 2026'], ['2026-06-09', '9 juin 2026'], ['2026-09-06', '6 septembre 2026']], 'En chiffres : année, mois, jour.'),
    K('hdate', 'Choisissez la même date.', '2026-03-05', '5 mars 2026', [['3 mai 2026', 'date'], ['5 mai 2026', 'date']], 'Année 2026, mois 03, jour 05 : 5 mars 2026.'),
    K('hdate', 'Quelle est la date de naissance d’Ana?', 'Ana est née le 7 avril 1990.', '1990-04-07', [['1990-07-04', 'date'], ['1990-04-17', 'date']], 'Année 1990, mois 04, jour 07.'),
    L('habrev', 'abrev', 'Associez l’abréviation et le mot.', [['app.', 'appartement'], ['av.', 'avenue'], ['boul.', 'boulevard'], ['tél.', 'téléphone']], 'Une abréviation est une façon courte d’écrire un mot.'),
    { ...K('habrev', 'Que veut dire « app. »?', '12, rue Principale, app. 4', 'appartement', [['appelez', 'abrev'], ['après-midi', 'abrev']], 'Dans une adresse, app. : appartement.'), o: false },
    { ...K('habrev', 'Que veut dire « h »?', 'Cours : 9 h', 'heure', [['homme', 'abrev'], ['hiver', 'abrev']], '9 h : neuf heures.'), o: false }
  ]);
  bloc('moitoi', 1, 'Se présenter', [
    K('moitoisens', 'Qui est Jacques?', '« Moi, c’est Jacques. »', 'La personne qui parle', [['La personne qui écoute', 'personne']], 'Moi : la personne qui parle.'),
    K('moitoisens', 'À qui parlez-vous?', '« Et toi, comment tu t’appelles? »', 'À un enfant', [['À un monsieur que vous ne connaissez pas', 'tuvous'], ['À deux personnes', 'nombre']], 'Toi : une seule personne. On dit « tu ».'),
    K('moitoisens', 'Que répondez-vous?', 'Votre directrice dit : « Bonjour. Comment allez-vous? »', 'Bien, et vous?', [['Bien, et toi?', 'tuvous'], ['Bien, et moi?', 'moitoi']], 'Elle dit « vous ». Répondez : et vous?'),
    T('moitoiemp', 'Je m’appelle Luis. Et ___?', 'toi', [['tu', 'moitoi'], ['moi', 'moitoi']], 'Une question à un ami : et toi?'),
    T('moitoiemp', '___, je suis mexicain.', 'Moi', [['Toi', 'moitoi'], ['Il', 'moitoi']], 'Moi, je…'),
    T('moitoiemp', '___, tu parles français?', 'Toi', [['Moi', 'moitoi'], ['Te', 'moitoi']], 'Toi, tu…'),
    K('moitoiemp', 'Que dites-vous à un ami?', 'Vous venez du Maroc. Vous posez aussi une question.', 'Moi, je viens du Maroc. Et toi?', [['Toi, je viens du Maroc. Et moi?', 'moitoi'], ['Moi, je viens du Maroc. Et tu?', 'moitoi']], 'Vous : moi, je. Votre ami : et toi?'),
    F('moitoiemp', 'Présentez-vous à une personne de la classe. Posez-lui une question.', 'Moi, c’est… Et toi?', 'Moi, c’est Ana. Je viens du Guatemala. Et toi?')
  ]);
  bloc('et', 1, IDENT, [
    T('etemp', 'J’ai une fille ___ un garçon.', 'et', [['est', 'etest'], ['ai', 'etest']], 'Une fille + un garçon : et.'),
    T('etemp', 'Ana parle espagnol ___ français.', 'et', [['est', 'etest'], ['ai', 'etest']], 'Espagnol + français : et.'),
    T('etemp', 'Je m’appelle Luis ___ je viens du Guatemala.', 'et', [['est', 'etest'], ['ai', 'etest']], 'Et relie aussi deux phrases.'),
    K('etemp', BIEN, '', 'J’ai un cahier et un crayon.', [['J’ai un cahier est un crayon.', 'etest'], ['J’ai et un cahier un crayon.', 'ordre']], 'Et va entre les deux mots.'),
    K('etemp', 'Choisissez la phrase.', '👧👦', 'J’ai une fille et un garçon.', [['J’ai deux filles.', 'sens'], ['J’ai deux garçons.', 'sens']], 'Une fille + un garçon.'),
    { ...K('etoral', 'Que veut dire la phrase?', '🗣️ « J’ai un gars pis une fille. »', 'J’ai un garçon et une fille.', [['J’ai un garçon seulement.', 'sens'], ['J’ai deux filles.', 'sens']], 'Avec des amis, on dit souvent « pis ». On écrit : et.'), o: true },
    { ...K('etoral', 'Que veut dire la phrase?', '🗣️ « Je parle arabe pis français. »', 'Je parle arabe et français.', [['Je parle arabe seulement.', 'sens'], ['Je ne parle pas arabe.', 'negation']], 'Avec des amis, on dit souvent « pis ». On écrit : et.'), o: true },
    F('etemp', 'Qu’avez-vous dans votre sac? Nommez deux objets.', 'J’ai… et…', 'J’ai un cahier et un crayon.')
  ]);
  bloc('ordre', 1, IDENT, [
    K('ordresuj', BIEN, '', 'Je suis mexicain.', [['Mexicain suis je.', 'ordre'], ['Je mexicain suis.', 'ordre']], 'Je + suis + mexicain.'),
    K('ordresuj', 'Qui parle?', '« Ana parle à Luis. »', 'Ana', [['Luis', 'ordre']], 'La personne devant le verbe parle : Ana.'),
    T('ordresuj', '___ parle français.', 'Carlos', [['Habite', 'ordre'], ['À Québec', 'ordre']], 'La personne va devant le verbe : Carlos parle.'),
    E('ordresuj', 'Mettez les mots dans l’ordre. Commencez par la personne.', 'suis / mexicain / je : ___', 'Je suis mexicain', { 'mexicain je suis': 'ordre', 'suis je mexicain': 'ordre', 'suis-je mexicain': 'ordre', 'suis-je mexicain?': 'ordre', 'je mexicain suis': 'ordre' }, 'Je + suis + mexicain.'),
    L('ordrecomp', 'ordre', 'Associez le début et la fin.', [['Je m’appelle', 'Ana.'], ['J’ai', 'deux enfants.'], ['J’habite', 'à Québec.']], 'La suite va après le verbe.'),
    K('ordrecomp', BIEN, '', 'J’ai des enfants.', [['J’ai enfants des.', 'ordre'], ['J’enfants des ai.', 'ordre']], 'J’ai + des enfants.'),
    K('ordrecomp', BIEN, '', 'Fermez la fenêtre.', [['La fenêtre fermez.', 'ordre'], ['Fermez fenêtre la.', 'ordre']], 'Fermez + la fenêtre.'),
    E('ordrecomp', 'Mettez les mots dans l’ordre.', 'enfants / deux / j’ai : ___', 'J’ai deux enfants', { 'deux enfants j’ai': 'ordre', 'j’ai enfants deux': 'ordre' }, 'J’ai + deux enfants.'),
    F('ordrecomp', 'Dites trois phrases sur vous.', 'Je suis… J’ai… J’habite…', 'Je suis cuisinier. J’ai un vélo. J’habite à Laval.')
  ]);

  /* ───────── Niveau 2 ───────── */
  bloc('def', 2, 'Se renseigner sur la localisation', [
    T('defgenre', '___ cafétéria est au premier étage.', 'La', [['Le', 'genre'], ['Les', 'nombre']], 'Une cafétéria : féminin. La cafétéria.'),
    T('defgenre', '___ secrétariat ouvre à 8 heures.', 'Le', [['La', 'genre'], ['Les', 'nombre']], 'Un secrétariat : masculin. Le secrétariat.'),
    T('defl', 'Je prends ___ autobus.', 'l’', [['le', 'elision'], ['la', 'elision']], 'Autobus commence par une voyelle : l’autobus.'),
    T('defl', 'Où est ___ hôpital, s’il vous plaît?', 'l’', [['le', 'elision'], ['la', 'elision']], 'Le « h » est muet : l’hôpital.'),
    T('defnb', '___ toilettes sont à gauche.', 'Les', [['La', 'nombre'], ['Le', 'nombre']], 'Sont : pluriel. Les toilettes.'),
    K('defnb', 'Que dites-vous?', '📄📄📄 Il y a plusieurs feuilles sur la table.', 'Prends les feuilles.', [['Prends la feuille.', 'nombre']], 'Plusieurs : les.'),
    L('defgenre', 'genre', 'Complétez.', [['Le', 'dictionnaire'], ['La', 'pharmacie'], ['L’', 'école'], ['Les', 'crayons']], 'Le : masculin. La : féminin. L’ : voyelle. Les : pluriel.'),
    F('defgenre', 'Où sont les choses dans la classe? Nommez trois objets.', 'Le… est… La… est… Les… sont…', 'Le dictionnaire est dans l’armoire. La règle est sur la table. Les crayons sont ici.')
  ]);
  bloc('indef', 2, 'Demander et comprendre de l’information sur la localisation', [
    T('indgenre', 'Je cherche ___ banque.', 'une', [['un', 'genre'], ['des', 'nombre']], 'La banque : féminin. Une banque.'),
    T('indgenre', 'Elle a ___ crayon rouge.', 'un', [['une', 'genre'], ['des', 'nombre']], 'Le crayon : masculin. Un crayon.'),
    T('indgenre', 'En classe, on fait ___ exercices.', 'des', [['un', 'nombre'], ['une', 'nombre']], 'Exercices, avec « s » : des.'),
    T('indneg', 'Je n’ai pas ___ crayon.', 'de', [['un', 'pasde'], ['des', 'pasde']], 'Après « pas » : de.'),
    T('indneg', 'Il n’a pas ___ ordinateur.', 'd’', [['un', 'pasde'], ['de', 'elision']], 'Après « pas », devant une voyelle : d’.'),
    K('indneg', 'Choisissez la réponse.', 'Avez-vous un dictionnaire?', 'Non, je n’ai pas de dictionnaire.', [['Non, je n’ai pas un dictionnaire.', 'pasde'], ['Non, je n’ai pas du dictionnaire.', 'pasde']], 'Un devient « de » après « pas ».'),
    L('indgenre', 'genre', 'Complétez.', [['Un', 'livre'], ['Une', 'chaise'], ['Des', 'crayons']], 'Un : masculin. Une : féminin. Des : pluriel.'),
    F('indneg', 'Qu’est-ce que vous avez dans votre sac?', 'J’ai un… une… des… Je n’ai pas de…', 'J’ai un livre, une clé et des crayons. Je n’ai pas de dictionnaire.')
  ]);
  bloc('contr', 2, 'Donner des renseignements sur la localisation', [
    T('ala', 'Le bureau est ___ rez-de-chaussée.', 'au', [['à le', 'contraction'], ['à la', 'genre']], 'à + le = au.'),
    T('ala', 'Je vais ___ pharmacie.', 'à la', [['au', 'genre'], ['à le', 'contraction']], 'La pharmacie : à la pharmacie.'),
    T('ala', 'Il va ___ hôpital.', 'à l’', [['au', 'elision'], ['à la', 'elision']], 'L’hôpital : à l’hôpital.'),
    L('ala', 'contraction', 'Associez le lieu et la réponse.', [['le cinéma', 'Je vais au cinéma.'], ['la banque', 'Je vais à la banque.'], ['l’école', 'Je vais à l’école.'], ['les toilettes', 'Je vais aux toilettes.']], 'à + le = au; à + les = aux.'),
    T('dela', 'C’est à gauche ___ bureau de poste.', 'du', [['de le', 'contraction'], ['de la', 'genre']], 'de + le = du.'),
    T('dela', 'La banque est en face ___ école.', 'de l’', [['du', 'elision'], ['de la', 'elision']], 'L’école : en face de l’école.'),
    T('dela', 'La cafétéria est à côté ___ bibliothèque.', 'de la', [['du', 'genre'], ['de le', 'contraction']], 'La bibliothèque : à côté de la bibliothèque.'),
    K('dela', BIEN, 'Le directeur travaille dans ce bureau.', 'C’est le bureau du directeur.', [['C’est le bureau de le directeur.', 'contraction'], ['C’est le bureau au directeur.', 'prep']], 'de + le = du.'),
    F('dela', 'Où est le secrétariat de votre centre?', 'Le secrétariat est au… à côté de…', 'Le secrétariat est au premier étage, à côté de la cafétéria.')
  ]);
  bloc('mod', 2, 'Se renseigner sur le fonctionnement de la classe', [
    K('modsens', 'Que veut dire la phrase?', '« Tu dois arriver à l’heure. »', 'C’est obligatoire.', [['C’est interdit.', 'sens'], ['C’est toi qui décides.', 'sens']], 'Devoir : c’est obligatoire.'),
    K('modsens', 'Que veut dire la phrase?', '« Vous pouvez téléphoner au directeur. »', 'C’est possible.', [['C’est obligatoire.', 'sens'], ['C’est interdit.', 'sens']], 'Pouvoir : c’est possible ou permis.'),
    K('modsens', 'Que veut dire la phrase?', '« On ne peut pas fumer ici. »', 'C’est interdit.', [['C’est permis.', 'negation'], ['C’est obligatoire.', 'sens']], 'Ne peut pas : c’est interdit.'),
    T('modforme', 'Est-ce que je ___ sortir?', 'peux', [['peut', 'personne'], ['pouvez', 'personne']], 'Je peux, avec un « x ».'),
    T('modforme', 'On ___ manger à la cafétéria.', 'peut', [['peux', 'personne'], ['pouvez', 'personne']], 'On peut, avec un « t ».'),
    T('modforme', 'Vous ___ prendre le cahier.', 'pouvez', [['peux', 'personne'], ['peut', 'personne']], 'Avec « vous » : pouvez.'),
    K('modforme', BIEN, '', 'Vous pouvez prendre le cahier.', [['Vous pouvez prenez le cahier.', 'apres'], ['Vous pouvez pris le cahier.', 'apres']], 'Pouvoir + infinitif : prendre.'),
    F('modforme', 'Vous voulez sortir de la classe. Demandez la permission.', 'Est-ce que je peux…', 'Est-ce que je peux sortir, s’il vous plaît?')
  ]);
  bloc('ponct', 2, 'Rédiger des souhaits et des remerciements simples', [
    K('ponfin', 'Quelle phrase est une question?', '', 'C’est ici?', [['C’est ici.', 'signe'], ['C’est ici!', 'signe']], 'Le point d’interrogation (?) montre une question.'),
    P('ponfin', 'Où est la banque___', '?', [['.', 'signe'], [',', 'signe']], 'Où : c’est une question.'),
    P('ponfin', '🎂 Bonne fête___', '!', [['?', 'signe'], [',', 'signe']], 'Un souhait finit par un point d’exclamation (!).'),
    P('ponfin', 'Réponse du secrétariat : le cours commence à 9 heures___', '.', [['?', 'signe'], [',', 'signe']], 'La phrase donne une information : un point.'),
    K('majus', BIEN, '', 'Le secrétariat est ouvert.', [['le secrétariat est ouvert.', 'majus'], ['Le secrétariat est ouvert', 'majus']], 'Une majuscule au début et un point à la fin.'),
    K('majus', 'Quelle réponse est bien écrite?', '« il fait froid fermez la fenêtre »', 'Il fait froid. Fermez la fenêtre.', [['Il fait froid. fermez la fenêtre.', 'majus'], ['Il fait. Froid fermez la fenêtre.', 'majus']], 'Deux phrases : deux majuscules et deux points.'),
    K('virg', 'Trouvez la virgule.', 'Le matin, je prends l’autobus.', 'après « matin »', [['après « prends »', 'signe'], ['après « autobus »', 'signe']], 'La virgule (,) est au milieu de la phrase. Le point (.) est à la fin.')
  ]);

  /* ───────── Niveau 3 ───────── */
  bloc('dem', 3, 'S’informer sur un vêtement', [
    T('demgenre', 'Je vais prendre ___ manteau.', 'ce', [['cet', 'elision'], ['cette', 'genre']], 'Un manteau : masculin. Ce manteau.'),
    T('demgenre', 'Je vais prendre ___ habit de neige.', 'cet', [['ce', 'elision'], ['cette', 'genre']], 'Masculin devant un « h » muet : cet habit.'),
    T('demgenre', '___ robe est trop grande.', 'Cette', [['Ce', 'genre'], ['Cet', 'genre']], 'Une robe : féminin. Cette robe.'),
    E('demgenre', 'Écrivez ce, cet, cette ou ces.', 'J’aime beaucoup ___ imperméable.', 'cet', { cette: 'genre', ce: 'elision', ces: 'nombre' }, 'Un imperméable : masculin devant une voyelle. Cet.'),
    E('demnb', 'Écrivez ce, cet, cette ou ces.', 'Je montre des chandails au vendeur : « Combien coûtent ___ chandails? »', 'ces', { ses: 'homophone', ce: 'nombre', cet: 'nombre', cette: 'nombre', 'c’est': 'homophone' }, 'Plusieurs chandails que je montre : ces.'),
    K('demnb', 'Mettez au pluriel.', '« Cette chemise est en coton. »', 'Ces chemises sont en coton.', [['Cette chemises sont en coton.', 'nombre'], ['Ce chemises sont en coton.', 'nombre']], 'Cette devient ces au pluriel.'),
    L('demgenre', 'genre', 'Complétez.', [['Ce', 'pantalon'], ['Cet', 'habit'], ['Cette', 'jupe'], ['Ces', 'bottes']], 'Ce et cet : masculin. Cette : féminin. Ces : pluriel.'),
    K('cila', BIEN, 'Vous montrez un manteau à la vendeuse.', 'Je voudrais essayer ce manteau-là.', [['Je voudrais essayer ce-là manteau.', 'place'], ['Je voudrais essayer cette manteau-là.', 'genre']], '-là va après le nom.'),
    F('cila', 'Au magasin, montrez trois vêtements et demandez de les essayer.', 'Est-ce que je peux essayer ce… cette… ces…-là?', 'Est-ce que je peux essayer ce manteau-là, cette robe-là et ces bottes-là?')
  ]);
  bloc('cod', 3, 'S’informer sur un vêtement', [
    K('codchoix', 'Choisissez la réponse.', 'Vous prenez la robe?', 'Oui, je la prends.', [['Oui, je le prends.', 'genre'], ['Oui, je les prends.', 'nombre']], 'La robe : je la prends.'),
    K('codchoix', 'Choisissez la réponse.', 'Tu invites tes voisins?', 'Oui, je les invite.', [['Oui, je l’invite.', 'nombre'], ['Oui, j’en invite.', 'choixpron']], 'Tes voisins, pluriel : je les invite.'),
    E('codchoix', 'Écrivez le, la ou les.', 'J’aime ces bottes noires. Je vais ___ essayer.', 'les', { la: 'nombre', le: 'nombre', 'l’': 'nombre' }, 'Les bottes : les.'),
    L('codchoix', 'genre', 'Associez le nom et la phrase.', [['le médicament', 'Je le prends.'], ['la clé', 'Je la prends.'], ['les photos', 'Je les prends.'], ['trois pommes', 'J’en prends trois.']], 'Le, la, les remplacent le nom. En remplace une quantité.'),
    K('en', 'Choisissez la réponse.', 'Voulez-vous des tomates?', 'Oui, j’en voudrais deux.', [['Oui, je voudrais deux.', 'en'], ['Oui, je les voudrais deux.', 'en']], 'Une quantité : en… deux.'),
    E('en', 'Écrivez le pronom.', 'Du pain? Oui, je vais ___ prendre.', 'en', { le: 'en', les: 'en', la: 'en', y: 'choixpron' }, 'Du pain : en.'),
    K('codplace', BIEN, 'Ce chandail est beau.', 'Je vais le prendre.', [['Je vais prendre le.', 'place'], ['Je le vais prendre.', 'place']], 'Avec deux verbes, le pronom va devant l’infinitif.'),
    K('codplace', BIEN, 'Vous demandez de l’aide.', 'Est-ce que tu peux m’aider?', [['Est-ce que tu peux aider moi?', 'place'], ['Est-ce que tu me peux aider?', 'place']], 'Avec deux verbes, le pronom va devant l’infinitif.'),
    F('codplace', 'Au magasin, vous aimez un manteau. Que dites-vous à la vendeuse?', 'Il est beau. Je vais…', 'Il est beau. Je vais le prendre.')
  ]);
  bloc('part', 3, 'S’informer sur un produit', [
    T('partgenre', 'Je voudrais ___ farine.', 'de la', [['du', 'genre'], ['des', 'nombre']], 'La farine : de la farine.'),
    T('partgenre', 'Ajoutez ___ lait.', 'du', [['de la', 'genre'], ['de le', 'contraction']], 'Le lait : du lait.'),
    T('partgenre', 'Il boit ___ eau.', 'de l’', [['de la', 'elision'], ['du', 'genre']], 'Eau commence par une voyelle : de l’eau.'),
    L('partgenre', 'genre', 'Complétez la liste d’épicerie.', [['Du', 'riz'], ['De la', 'crème'], ['De l’', 'huile'], ['Des', 'œufs']], 'Du : masculin. De la : féminin. De l’ : voyelle ou « h » muet. Des : pluriel.'),
    E('partqte', 'Écrivez le mot.', 'Il n’y a pas ___ soleil aujourd’hui.', 'de', { du: 'pasde', des: 'pasde', le: 'pasde' }, 'Après « pas » : de.'),
    T('partqte', 'J’ai un peu ___ expérience.', 'd’', [['de l’', 'pasde'], ['de', 'elision']], 'Un peu de, devant une voyelle : d’.'),
    K('partqte', BIEN, '', 'J’ai beaucoup de cousins.', [['J’ai beaucoup des cousins.', 'pasde'], ['J’ai beaucoup les cousins.', 'pasde']], 'Beaucoup + de.'),
    F('partqte', 'Nommez les ingrédients d’une recette que vous aimez.', 'Il y a du… de la… un peu de…', 'Il y a du riz, de la viande et un peu de sel.')
  ]);
  bloc('futur', 3, 'Échanger en contexte informel à propos d’activités quotidiennes et de la météo', [
    K('futsens', 'Quelle phrase est au futur proche?', '', 'Il va pleuvoir.', [['Il pleut.', 'futurproche'], ['Il va à l’école.', 'futurproche']], 'Aller + infinitif : va pleuvoir.'),
    L('futsens', 'futurproche', 'Associez aujourd’hui et demain.', [['Il pleut.', 'Il va pleuvoir.'], ['Il neige.', 'Il va neiger.'], ['Il fait froid.', 'Il va faire froid.'], ['Il vente.', 'Il va venter.']], 'Demain : va + infinitif.'),
    T('futforme', 'Demain, je ___ travailler.', 'vais', [['va', 'personne'], ['vas', 'personne']], 'Je vais + infinitif.'),
    E('futforme', 'Écrivez le verbe aller.', 'Ce soir, vous ___ souper chez Ana.', 'allez', { aller: 'conj', allons: 'personne', va: 'personne' }, 'Avec « vous » : allez.'),
    E('futforme', 'Écrivez le verbe aller.', 'Est-ce que tu ___ inviter ta sœur?', 'vas', { va: 'personne', vais: 'personne', aller: 'conj' }, 'Tu vas, avec un « s ».'),
    K('futforme', BIEN, '', 'Elle va acheter un cadeau.', [['Elle va achète un cadeau.', 'apres'], ['Elle va acheté un cadeau.', 'apres']], 'Après « va » : l’infinitif, en -er.'),
    K('futneg', BIEN, 'Demain, vous restez à la maison.', 'Je ne vais pas venir.', [['Je ne vais venir pas.', 'negation'], ['Je ne pas vais venir.', 'negation']], 'Ne et pas entourent « vais ».'),
    F('futforme', 'Qu’est-ce que vous allez faire en fin de semaine?', 'En fin de semaine, je vais…', 'En fin de semaine, je vais faire l’épicerie et inviter des amis.')
  ]);
  bloc('impf', 3, 'Échanger en contexte informel à propos d’activités quotidiennes et de la météo', [
    K('impfsens', 'Quelle phrase parle du passé?', '', 'Il travaillait comme mécanicien.', [['Il travaille comme mécanicien.', 'temps'], ['Il va travailler comme mécanicien.', 'temps']], 'Travaillait : avant.'),
    K('impfsens', 'C’est quand?', '« Elle habitait à Sorel. »', 'Avant', [['Maintenant', 'temps'], ['Demain', 'temps']], 'Habitait : on parle du passé.'),
    K('impfsens', 'C’est quand?', '« Il joue au soccer. »', 'Maintenant', [['Avant', 'temps']], 'Joue : présent. Jouait : passé.'),
    L('impfsens', 'temps', 'Associez aujourd’hui et avant.', [['Il travaille.', 'Il travaillait.'], ['Elle habite ici.', 'Elle habitait ici.'], ['Il fait froid.', 'Il faisait froid.'], ['Elle aime danser.', 'Elle aimait danser.']], 'Avec il et elle, l’imparfait finit par -ait.'),
    K('impfsens', 'Quelle phrase va avec « avant »?', 'Avant, …', 'elle parlait seulement espagnol.', [['elle parle seulement espagnol.', 'temps'], ['elle va parler seulement espagnol.', 'temps']], 'Avant : imparfait. Elle parlait.')
  ].map(q => ({ ...q, o: true })));
  bloc('ponct', 3, 'Prendre en note une directive ou une information simple', [
    P('ponfin', 'Que c’est beau___', '!', [['?', 'signe'], [',', 'signe']], 'Que… : on exprime une émotion. Point d’exclamation.'),
    P('ponfin', 'Est-ce que vous voulez venir___', '?', [['.', 'signe'], ['!', 'signe']], 'Est-ce que : c’est une question.'),
    P('ponfin', 'Message au secrétariat : je vais être absent demain___', '.', [['?', 'signe'], [',', 'signe']], 'La phrase donne une information : un point.'),
    K('virg', BIEN, '🥛 🍞 🥚', 'J’achète du lait, du pain et des œufs.', [['J’achète du lait du pain et des œufs.', 'signe'], ['J’achète, du lait, du pain et des œufs.', 'signe']], 'La virgule sépare les mots de la liste, pas le verbe.'),
    P('virg', 'Demain___ je vais chez le dentiste.', ',', [['.', 'signe'], [':', 'signe']], 'Le moment est au début : virgule.'),
    P('deuxpts', 'J’ai besoin de trois choses ___ un crayon, un cahier et une gomme à effacer.', ':', [[',', 'signe'], ['?', 'signe']], 'Les deux-points annoncent la liste.'),
    P('deuxpts', 'Heures d’ouverture ___ de 9 h à 17 h.', ':', [[',', 'signe'], ['!', 'signe']], 'Les deux-points annoncent l’information.')
  ]);

  /* ───────── Niveau 4 ───────── */
  bloc('impf', 4, 'Échanger sur ses activités quotidiennes et sur une expérience personnelle', [
    T('impfetre', 'Dans mon pays, j’___ ingénieure.', 'étais', [['était', 'personne'], ['ai', 'etreavoir']], 'Avec « je » : j’étais, avec un « s ».'),
    T('impfetre', 'Avant, elle ___ infirmière.', 'était', [['étais', 'personne'], ['avait', 'etreavoir']], 'Avec « elle » : était, avec un « t ».'),
    E('impfetre', 'Écrivez être à l’imparfait.', 'Dans mon pays, j’___ enseignante.', 'étais', { 'était': 'personne', suis: 'temps' }, 'J’étais : « é » au début, « s » à la fin.'),
    E('impfetre', 'Écrivez être à l’imparfait.', 'Hier, mon fils ___ malade.', 'était', { 'étais': 'personne', est: 'temps' }, 'Mon fils : il était.'),
    K('impfetre', BIEN, '', 'Avant, j’étais cuisinier.', [['Avant, je suis cuisinier.', 'temps'], ['Avant, j’était cuisinier.', 'personne']], 'Avant : imparfait. J’étais.'),
    F('impfetre', 'Quelle était votre profession dans votre pays?', 'Dans mon pays, j’étais…', 'Dans mon pays, j’étais mécanicien.')
  ]);
  bloc('ci', 4, 'Échanger sur ses activités quotidiennes et sur une expérience personnelle', [
    K('luileur', 'Remplacez « à ma mère ».', '« Je téléphone à ma mère. »', 'Je lui téléphone.', [['Je la téléphone.', 'choixpron'], ['Je leur téléphone.', 'nombre']], 'À une personne : lui, pour un homme ou une femme.'),
    E('luileur', 'Écrivez le pronom.', 'Vous écrivez à vos voisins. Vous ___ écrivez un message.', 'leur', { lui: 'nombre', les: 'choixpron', leurs: 'accord' }, 'À plusieurs personnes : leur, sans « s ».'),
    K('luileur', 'À qui donnez-vous la pilule?', '« Donnez-lui une pilule toutes les quatre heures. »', 'À votre fils', [['À vos deux enfants', 'nombre'], ['À la pharmacie', 'sens']], 'Lui : une seule personne.'),
    E('y', 'Remplacez « au travail » par un pronom.', 'Je vais au travail en autobus. J’___ vais en autobus.', 'y', { en: 'choixpron', le: 'choixpron', lui: 'choixpron' }, 'Un lieu : y.'),
    K('y', 'Choisissez la réponse.', 'Allez-vous à la pharmacie?', 'Oui, j’y vais.', [['Oui, je lui vais.', 'choixpron'], ['Oui, je vais y.', 'place']], 'Un lieu : y, devant le verbe.'),
    L('y', 'choixpron', 'Associez.', [['à Marie', 'Je lui parle.'], ['à mes amis', 'Je leur parle.'], ['au gymnase', 'J’y vais.']], 'Une personne : lui. Plusieurs : leur. Un lieu : y.'),
    K('ciplace', BIEN, 'Les clients attendent un courriel.', 'Tu dois leur envoyer un courriel.', [['Tu leur dois envoyer un courriel.', 'place'], ['Tu dois envoyer leur un courriel.', 'place']], 'Avec deux verbes, le pronom va devant l’infinitif.'),
    F('luileur', 'À qui téléphonez-vous souvent? De quoi parlez-vous?', 'Je téléphone à… Je lui… / Je leur…', 'Je téléphone à mes parents. Je leur parle de mon travail.')
  ]);
  bloc('pc', 4, 'Échanger sur ses activités quotidiennes et sur une expérience personnelle', [
    T('pcaux', 'Hier, il ___ travaillé jusqu’à 18 heures.', 'a', [['est', 'auxiliaire'], ['as', 'personne']], 'Travailler : avoir. Il a travaillé.'),
    T('pcaux', 'Elle ___ tombée dans l’escalier.', 'est', [['a', 'auxiliaire'], ['es', 'personne']], 'Tomber : être. Elle est tombée.'),
    K('pcaux', BIEN, '', 'Je me suis coupé le doigt.', [['Je m’ai coupé le doigt.', 'auxiliaire'], ['Je suis me coupé le doigt.', 'place']], 'Se couper, verbe pronominal : être.'),
    E('pcpp', 'Écrivez le participe passé de prendre.', 'On a ___ un taxi.', 'pris', { prendu: 'pp', prendre: 'conj', prit: 'pp', prend: 'pp' }, 'Prendre : pris.'),
    E('pcpp', 'Écrivez le participe passé de recevoir.', 'J’ai ___ ton message hier.', 'reçu', { recu: 'pp', recevu: 'pp', recevoir: 'conj', 'reçus': 'accord' }, 'Recevoir : reçu, avec une cédille.'),
    L('pcpp', 'pp', 'Associez le verbe et son participe passé.', [['Prendre', 'pris'], ['Voir', 'vu'], ['Faire', 'fait'], ['Mettre', 'mis']], 'Ces formes s’apprennent par cœur.'),
    K('pcacc', BIEN, '', 'Ma femme est allée à l’hôpital.', [['Ma femme est allé à l’hôpital.', 'accord'], ['Ma femme a allé à l’hôpital.', 'auxiliaire']], 'Avec être : ma femme est allée.'),
    E('pcacc', 'Écrivez le participe passé d’arriver.', 'Mes parents sont ___ samedi.', 'arrivés', { 'arrivé': 'accord', arriver: 'conj', 'arrivées': 'accord' }, 'Mes parents, masculin pluriel : arrivés.'),
    K('pcneg', BIEN, '', 'Je n’ai pas aimé la soupe.', [['Je n’ai aimé pas la soupe.', 'negation'], ['Je ne pas ai aimé la soupe.', 'negation']], 'Ne et pas entourent « ai ».'),
    F('pcaux', 'Racontez ce que vous avez fait hier.', 'Hier, j’ai… Ensuite, je suis…', 'Hier, j’ai travaillé. Ensuite, je suis allé à l’épicerie et j’ai préparé le souper.')
  ]);
  bloc('comp', 4, 'S’informer sur un produit', [
    K('compsens', 'Quelle chemise coûte moins cher?', '« La bleue est plus chère que la verte. »', 'La verte', [['La bleue', 'senscomp']], 'La bleue coûte plus, donc la verte coûte moins.'),
    K('compsens', 'Que veut dire la phrase?', '« Cette laveuse est la plus économique. »', 'Les autres laveuses sont moins économiques.', [['Une autre laveuse est plus économique.', 'senscomp'], ['Toutes les laveuses sont pareilles.', 'senscomp']], 'La plus : la première de toutes.'),
    K('compsens', 'Quelle phrase est vraie?', 'Logement A : 900 $. Logement B : 1 100 $.', 'Le logement A est moins cher que le logement B.', [['Le logement A est plus cher que le logement B.', 'senscomp'], ['Le logement B est moins cher que le logement A.', 'senscomp']], '900 $, c’est moins que 1 100 $.'),
    T('compforme', 'Ce téléphone est plus petit ___ l’autre.', 'que', [['de', 'comparaison'], ['comme', 'comparaison']], 'Plus + adjectif + que.'),
    K('compforme', BIEN, '🍌 🍓', 'Les bananes sont moins chères que les fraises.', [['Les bananes sont moins cher que les fraises.', 'accord'], ['Les bananes sont moins chères de les fraises.', 'comparaison']], 'L’adjectif s’accorde avec « bananes » : chères.'),
    E('compforme', 'Écrivez plus ou moins.', 'Le camion pèse 3 000 kg. L’auto pèse 1 500 kg. Le camion est ___ lourd que l’auto.', 'plus', { moins: 'senscomp' }, '3 000 kg, c’est plus que 1 500 kg.'),
    K('compforme', BIEN, '', 'Ma nouvelle cuisine est plus grande que l’ancienne.', [['Ma nouvelle cuisine est plus grand que l’ancienne.', 'accord'], ['Ma nouvelle cuisine est plus grande comme l’ancienne.', 'comparaison']], 'Une cuisine : grande. Plus grande que.'),
    F('compforme', 'Comparez votre logement ici et votre logement dans votre pays.', 'Ici, mon logement est plus… que… Il est moins…', 'Ici, mon logement est plus petit que dans mon pays. Il est moins bruyant.')
  ]);
  bloc('dem', 4, 'Échanger sur ses activités quotidiennes et sur une expérience personnelle', [
    T('demgenre', '___ semaine, je vais chez le dentiste.', 'Cette', [['Cet', 'genre'], ['Ce', 'genre']], 'Une semaine : féminin. Cette semaine.'),
    E('demgenre', 'Écrivez cet ou cette.', '___ hiver, j’ai fait du ski de fond.', 'cet', { cette: 'genre', ce: 'elision' }, 'Un hiver : masculin, « h » muet. Cet hiver.'),
    E('demgenre', 'Écrivez cet ou cette.', '___ année, mon fils commence l’école.', 'cette', { cet: 'genre', ce: 'genre' }, 'Une année : féminin. Cette année.'),
    E('demgenre', 'Écrivez cet ou cette.', '___ automne, nous avons déménagé.', 'cet', { cette: 'genre', ce: 'elision' }, 'Un automne : masculin devant une voyelle. Cet automne.'),
    K('demgenre', BIEN, '', 'J’ai commencé à travailler cet été.', [['J’ai commencé à travailler cette été.', 'genre'], ['J’ai commencé à travailler ce été.', 'elision']], 'Un été : masculin devant une voyelle. Cet été.'),
    F('demgenre', 'Qu’avez-vous fait de spécial cette année?', 'Cette année, j’ai… Cet hiver, j’ai…', 'Cette année, j’ai trouvé un emploi. Cet hiver, j’ai appris à patiner.')
  ]);

  /* Intention propre à une question, quand celle du bloc ne convient pas. */
  const INTENTIONS = {
    'Comprendre de l’information sur le fonctionnement de la classe': ['hda1-1', 'hda1-2', 'hda1-3', 'hda1-4', 'hda1-10'],
    'Comprendre une consigne': ['ordre1-7'],
    'Demander et comprendre de l’information sur la localisation': ['ponct2-1', 'ponct2-2'],
    'Comprendre de l’information sur le fonctionnement de l’établissement de formation': ['ponct2-4', 'ponct2-5'],
    'Comprendre une demande d’aide': ['ponct2-6'],
    'Décrire ses activités quotidiennes': ['ponct2-7', 'indef2-2', 'indef2-8'],
    'Se renseigner sur le fonctionnement de la classe': ['indef2-3', 'indef2-4', 'indef2-5', 'indef2-6', 'indef2-7'],
    'S’informer sur un produit': ['cod3-5', 'cod3-6'],
    'Demander de l’aide ou un service': ['cod3-8'],
    'Échanger en contexte informel à propos d’activités quotidiennes et de la météo': ['part3-5', 'part3-7', 'cod3-2'],
    'Offrir ses services': ['part3-6'],
    'Complimenter quelqu’un': ['ponct3-1'],
    'Informer le personnel d’une absence': ['ponct3-3'],
    'Comprendre les recommandations d’un professionnel de la santé': ['ci4-3'],
    'S’informer sur les conditions de location': ['comp4-3', 'comp4-8']
  };
  for (const [i, ids] of Object.entries(INTENTIONS)) for (const id of ids) QUESTIONS.find(q => q.id === id).i = i;
}
if (typeof module !== 'undefined') module.exports = {};
