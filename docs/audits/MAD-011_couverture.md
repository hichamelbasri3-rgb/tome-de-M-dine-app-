# MAD-011 — Couverture audio (généré par `python3 -I scripts/sons.py verifier --rapport`)

- Cibles écoutables : 1363 (haut-parleur ou lecture lancée : 969 ; arabe à toucher : 394).
- Avec un fichier présent, décodable, non muet, au bon texte : 1363 sur 1363.
- Statut : générés 1363, valides techniquement 1363, écoutés par un humain 0, approuvés 0 (MAD-004).
- Exclusions justifiées : 259 (aucune n'est un texte à haut-parleur faute de voyelles).

## Par catégorie

| Catégorie | Cibles | Avec fichier |
|---|---|---|
| breve | 84 | 84 |
| chadda | 81 | 81 |
| fragment | 155 | 155 |
| longue | 81 | 81 |
| mot | 454 | 454 |
| nom | 29 | 29 |
| phrase | 294 | 294 |
| soukoun | 83 | 83 |
| tanwin | 81 | 81 |
| texte | 21 | 21 |

## Par séance

| Séance | Cibles | Avec fichier | Remarque |
|---|---|---|---|
| A-001 | 18 | 18 |  |
| A-002 | 22 | 22 |  |
| A-003 | 17 | 17 |  |
| A-004 | 34 | 34 |  |
| A-005 | 21 | 21 |  |
| A-006 | 23 | 23 |  |
| A-007 | 27 | 27 |  |
| A-008 | 26 | 26 |  |
| A-009 | 20 | 20 |  |
| A-010 | 23 | 23 |  |
| A-011 | 41 | 41 |  |
| A-012 | 24 | 24 |  |
| A-013 | 22 | 22 |  |
| A-014 | 23 | 23 |  |
| A-015 | 28 | 28 |  |
| B-001 | 69 | 69 |  |
| B-002 | 84 | 84 |  |
| B-003 | 68 | 68 |  |
| B-004 | 107 | 107 |  |
| B-005 | 129 | 129 |  |
| B-006 | 138 | 138 |  |
| R-001 | 1 | 1 | révision composée des séances B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-002 | 1 | 1 | révision composée des séances B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-003 | 1 | 1 | révision composée des séances A, B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-004 | 1 | 1 | révision composée des séances B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-005 | 1 | 1 | révision composée des séances A, B déjà construites : leurs cibles (ci-dessus) sont reprises |
| EPR-A | 12 | 12 |  |

## Écrans communs

| Écran | Cibles | Avec fichier |
|---|---|---|
| Alphabet (29 fiches : nom, syllabes, contrastes, mots) | 439 | 439 |
| Lexique, cartes, Mes erreurs (mots, hors livre, phrases, tableaux) | 413 | 413 |

## Noms des 29 lettres

أَلِفٌ oui · بَاءٌ oui · تَاءٌ oui · ثَاءٌ oui · جِيمٌ oui · حَاءٌ oui · خَاءٌ oui · دَالٌ oui · ذَالٌ oui · رَاءٌ oui · زَايٌ oui · سِينٌ oui · شِينٌ oui · صَادٌ oui · ضَادٌ oui · طَاءٌ oui · ظَاءٌ oui · عَيْنٌ oui · غَيْنٌ oui · فَاءٌ oui · قَافٌ oui · كَافٌ oui · لَامٌ oui · مِيمٌ oui · نُونٌ oui · هَاءٌ oui · وَاوٌ oui · يَاءٌ oui · هَمْزَةٌ oui

## Exclusions (aucun fichier, par choix)

| Raison | Nombre | Exemples |
|---|---|---|
| lettre nue ou forme de lettre | 214 | ء ; ب ; بـ ; ـبـ ; ـب ; ا |
| morceau de mot qui commence par un soukoun | 2 | رْدٌ ; حْ |
| phrase à trou | 39 | ___ هَٰذَا؟ ; هَٰذَا … ; هَٰذَا بَيْت___. ; هَٰذَا قَمِيص___. ; هَٰذَا ___. ; أَهَٰذَا…؟ مَنْ هَٰذَا؟ |
| schéma avec symboles | 1 | سَبْعَةٌ (7), ثَمَانِيَةٌ (8), تِسْعَةٌ (9), عَشَرَةٌ (10). |
| voyelles incomplètes, non lu | 3 | أ إ ؤ ئ اسْمٌ ; هذا ; ذلِكَ |

Liste complète, texte par texte, avec les écrans : `docs/audits/MAD-011_inventaire.csv`.
