# Couverture réelle par leçon et prérequis

Généré par `python3 -I work/v4/livrables.py`. Le programme compte 300 séances ; le tableau liste celles qui existent dans `app/content/fr/seances/`. Les cinq pilotes et les séances généralisées (alphabet A-003 à A-015, tome 1 B-002 à B-005 ; arbitrage du 12 décembre 2026) ont la structure V4 complète ; les révisions sont composées à l’ouverture.

| Séance | Type | Format V4 | Volets | Exemples corrigés | À vous de jouer | Aides « Je n’ai pas compris » | Album (schéma) | Compétences (centrale) | Prérequis déclarés |
|---|---|---|---|---|---|---|---|---|---|
| A-001 | ecriture | pilote | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 4 (`A001.liaison.apres_alif`) | — |
| A-002 | ecriture | pilote | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 4 (`A002.longues`) | A-001 |
| A-003 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 4 (`A003.lettres`) | A-001, A-002 |
| A-004 | ecriture | pilote | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 3 (`A004.lettres`) | A-002, A-003 |
| A-005 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 3 (`A005.lettres`) | A-001, A-003 |
| A-006 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 2 (`A006.lettres`) | A-005 |
| A-007 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 3 (`A007.lettres`) | A-003 |
| A-008 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 2 (`A008.lettres`) | A-007 |
| A-009 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 2 (`A009.lettres`) | A-008 |
| A-010 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 2 (`A010.lettres`) | A-001, A-004 |
| A-011 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 3 (`A011.lettres`) | A-003, A-004 |
| A-012 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 3 (`A012.lettres`) | A-011 |
| A-013 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 3 (`A013.lettres`) | A-002, A-003 |
| A-014 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 3 (`A014.lettres`) | A-004, A-010, A-011 |
| A-015 | ecriture | généralisée | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 3 (`A015.lettres`) | A-003, A-014 |
| B-001 | grammaire | pilote | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 7 (`B001.reponse`) | A-004 ; rappel de la séance d’avant |
| B-002 | grammaire | généralisée | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 6 (`B002.fermee`) | B-001 ; rappel de la séance d’avant |
| B-003 | grammaire | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 4 (`B003.distance`) | B-001, B-002 ; rappel de la séance d’avant |
| B-004 | lecture | généralisée | 6 | 6 | oui (+ phrase inédite) | 2 | oui (oui) | 8 (`B004.detail`) | A-015 ; rappel de la séance d’avant |
| B-005 | expression | généralisée | 6 | 9 | oui (+ phrase inédite) | 3 | oui (oui) | 4 (`B005.salutations`) | B-001, B-004 ; rappel de la séance d’avant |
| B-006 | grammaire | pilote | 6 | 6 | oui (+ phrase inédite) | 3 | oui (oui) | 5 (`B006.phrase.nominale`) | B-001 ; rappel de la séance d’avant |
| R-001 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules B |
| R-002 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules B |
| R-003 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules A, B |
| R-004 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules B |
| R-005 | révision | — | composée à l’ouverture | — | — | — | — | par séance source | modules A, B |

26 séances construites sur 300 ; 274 restent à écrire (hors périmètre : B-007 et la suite viendront à une étape ultérieure).

**Contrôles de prérequis** : P03 (les exemples, « À vous de jouer » et les aides d’un pilote du module B n’emploient que des mots déjà montrés) est vérifié automatiquement par `build_contenu.py` pour toutes les séances V4 du module B ; pour le module A, les mots servent de formes à observer et ne sont pas notés (règle « montré, pas évalué »).
