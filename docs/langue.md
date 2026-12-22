# Règles de langue

Pour tous les textes : interface, aide, questions, explications. Fiches consultées le 21 décembre 2026.

## Sources, dans l'ordre

1. **Le programme de 2015** décide de la matière et du niveau. Pour la langue elle-même, l'OQLF l'emporte : si un exemple du programme contient un mot déconseillé, ne pas le reprendre.
2. **Office québécois de la langue française** : [Banque de dépannage linguistique](https://vitrinelinguistique.oqlf.gouv.qc.ca/banque-de-depannage-linguistique) (grammaire, ponctuation, typographie) et Grand dictionnaire terminologique (choix du mot).
3. **Système de design gouvernemental** : [langage clair et simple](https://design.quebec.ca/contenu/principes-redaction/langage-clair-simple), [boutons, messages et textes d'aide](https://design.quebec.ca/contenu/types-contenus/microredaction).

Autres repères : la compétence `redaction-formation-fr` du propriétaire, pour ses principes de langue seulement. Ses règles sur la sécurité, son vocabulaire (« participant », « formateur ») et son espace devant « ? », « ! » et « ; » ne s'appliquent pas ici.

## Phrases

- Sujet, verbe, complément. Voix active, forme affirmative. Une idée par phrase.
- Pour les élèves : 10 mots ou moins si possible. Pour l'enseignant : 20 mots au plus (le gouvernement vise de 10 à 20 mots en moyenne).
- Mots courants. Pas de jargon, de jeu de mots, de slogan ni de métaphore.
- Lexique du projet : `LEXIQUE` dans `js/aide.js`, à suivre partout.
- Même mot pour la même chose : mission, série, niveau, élève. « Thème » et « partie » pour l’élève ; « savoir » et « point » pour l’enseignante.
- « Vous » et l'impératif : « Choisissez un niveau », pas « Vous pouvez choisir un niveau ».
- Ton neutre et bienveillant : « Bonne réponse », « À revoir ». Jamais de reproche ni d'alarme.

## Boutons et messages

- Un bouton commence par un verbe et dit ce qui se passe : « Envoyer la mission », pas « Envoyer ».
- Pas d'abréviation : « Niveau 1 », pas « Niv. 1 ».
- Un message d'erreur dit quoi faire.

## Typographie ([OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles))

- Aucune espace devant « ? », « ! » et « ; ». Espace insécable devant « : », « % », « $ » et à l'intérieur des guillemets « ».
- La fonction `insecables` (`js/app.js`) pose les espaces insécables à l'affichage : dans les fichiers, taper une espace ordinaire.
- Apostrophe courbe (’) dans les textes affichés. Heure : 9 h, 13 h 30 ([OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/21516/la-typographie/nombres/ecriture-des-heures)). Date en chiffres : 2026-12-22 ([OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/21241/la-typographie/nombres/ecriture-des-dates-et-des-heures-dans-certains-contextes-techniques)). Nationalité après « être » : minuscule, je suis mexicaine ([OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/21361/la-typographie/majuscules/emploi-de-la-majuscule-pour-des-types-de-denominations/majuscule-aux-noms-de-peuples-et-dhabitants)). Milliers : 1 200.

## Femmes et hommes ([OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/23983/la-redaction-et-la-communication/feminisation-et-redaction-epicene/aide-memoire-sur-la-feminisation-lexicale-et-la-redaction-epicene))

- Préférer une formulation neutre : « Espace enseignant », « le personnel enseignant », « élève ».
- Dans les questions, varier les femmes et les hommes, et les métiers. Féminins officiels : professeure, ingénieure, une médecin.
- Pas de point médian ni de parenthèses.

## Mots vérifiés

| À éviter | À écrire | Source |
|---|---|---|
| tourner à la lumière | tourner au feu, au feu de circulation | [BDL, lumière](https://vitrinelinguistique.oqlf.gouv.qc.ca/22529/les-emprunts-a-langlais/emprunts-semantiques/emploi-deconseille-de-lemprunt-lumiere) |
| gomme (France), efface (langue courante) | gomme à effacer | [GDT](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/8869461/gomme-a-effacer) |

Ajouter une ligne à chaque mot vérifié.
