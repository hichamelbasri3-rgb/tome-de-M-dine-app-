# Couverture réelle par leçon et prérequis

Généré par `python3 -I work/v4/livrables.py`. Le programme compte 300 séances ; le tableau liste celles qui existent dans `app/content/fr/seances/`. Les cinq pilotes ont la structure V4 complète ; les autres gardent la structure V2 jusqu’à la validation (aucune généralisation sans accord).

| Séance | Type | Pilote V4 | Volets | Exemples corrigés | À vous de jouer | Aides « Je n’ai pas compris » | Album (schéma) | Compétences (centrale) | Prérequis déclarés |
|---|---|---|---|---|---|---|---|---|---|
| A-001 | ecriture | oui | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 4 (`A001.liaison.apres_alif`) | — |
| A-002 | ecriture | oui | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 4 (`A002.longues`) | A-001 |
| A-003 | ecriture | non | 5 | — | — | — | — | 4 (`A003.lettres`) | — |
| A-004 | ecriture | oui | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 3 (`A004.lettres`) | A-002, A-003 |
| A-005 | ecriture | non | 5 | — | — | — | — | 3 (`A005.lettres`) | — |
| A-006 | ecriture | non | 5 | — | — | — | — | 2 (`A006.lettres`) | — |
| A-007 | ecriture | non | 5 | — | — | — | — | 3 (`A007.lettres`) | — |
| A-008 | ecriture | non | 5 | — | — | — | — | 2 (`A008.lettres`) | — |
| A-009 | ecriture | non | 5 | — | — | — | — | 2 (`A009.lettres`) | — |
| A-010 | ecriture | non | 5 | — | — | — | — | 2 (`A010.lettres`) | — |
| A-011 | ecriture | non | 5 | — | — | — | — | 3 (`A011.lettres`) | — |
| A-012 | ecriture | non | 5 | — | — | — | — | 3 (`A012.lettres`) | — |
| A-013 | ecriture | non | 5 | — | — | — | — | 3 (`A013.lettres`) | — |
| A-014 | ecriture | non | 5 | — | — | — | — | 3 (`A014.lettres`) | — |
| A-015 | ecriture | non | 5 | — | — | — | — | 3 (`A015.lettres`) | — |
| B-001 | grammaire | oui | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 7 (`B001.reponse`) | A-004 ; rappel de la séance d’avant |
| B-002 | grammaire | non | 5 | — | — | — | — | 6 (`B002.fermee`) | —rappel de la séance d’avant |
| B-003 | grammaire | non | 5 | — | — | — | — | 4 (`B003.distance`) | —rappel de la séance d’avant |
| B-004 | lecture | non | 5 | — | — | — | — | 8 (`B004.detail`) | —rappel de la séance d’avant |
| B-005 | expression | non | 5 | — | — | — | — | 4 (`B005.salutations`) | —rappel de la séance d’avant |
| B-006 | grammaire | oui | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 5 (`B006.phrase.nominale`) | B-001 ; rappel de la séance d’avant |
| R-001 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules B |
| R-002 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules B |
| R-003 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules A, B |
| R-004 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules B |
| R-005 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules A, B |

26 séances construites sur 300 ; 274 restent à écrire (hors périmètre V4 : B-007 et la suite attendent la validation des pilotes).

**Contrôles de prérequis** : P03 (les exemples, « À vous de jouer » et les aides d’un pilote du module B n’emploient que des mots déjà montrés) est vérifié automatiquement par `build_contenu.py` ; pour le module A, les mots servent de formes à observer et ne sont pas notés (règle « montré, pas évalué »).
