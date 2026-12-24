# MAD-011 — Couverture audio (généré par `python3 -I scripts/sons.py verifier --rapport`)

- Cibles écoutables : 824 (haut-parleur ou lecture lancée : 540 ; arabe à toucher : 284).
- Avec un fichier présent, décodable, non muet, au bon texte : 822 sur 824.
- Statut : générés 822, valides techniquement 822, écoutés par un humain 0, approuvés 0 (MAD-004).
- Exclusions justifiées : 502 (à haut-parleur : seulement des phrases à trou, jamais lues).

## Par catégorie

| Catégorie | Cibles | Avec fichier |
|---|---|---|
| breve | 84 | 84 |
| fragment | 96 | 96 |
| longue | 84 | 84 |
| mot | 492 | 492 |
| nom | 31 | 29 |
| phrase | 9 | 9 |
| soukoun | 28 | 28 |

## Par séance

| Séance | Cibles | Avec fichier | Remarque |
|---|---|---|---|
| A-001 | 32 | 32 |  |
| A-002 | 24 | 24 |  |
| A-003 | 22 | 21 |  |
| A-004 | 43 | 42 |  |
| A-005 | 31 | 31 |  |
| A-006 | 32 | 32 |  |
| A-007 | 31 | 31 |  |
| A-008 | 32 | 32 |  |
| A-009 | 33 | 33 |  |
| A-010 | 30 | 30 |  |
| A-011 | 47 | 47 |  |
| A-012 | 37 | 37 |  |
| A-013 | 33 | 32 |  |
| A-014 | 31 | 31 |  |
| A-015 | 52 | 51 |  |
| B-001 | 51 | 50 |  |
| B-002 | 37 | 37 |  |
| B-003 | 26 | 26 |  |
| B-004 | 46 | 46 |  |
| B-005 | 75 | 74 |  |
| B-006 | 89 | 89 |  |
| R-001 | 1 | 1 | révision composée des séances B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-002 | 1 | 1 | révision composée des séances B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-003 | 1 | 1 | révision composée des séances A, B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-004 | 1 | 1 | révision composée des séances B déjà construites : leurs cibles (ci-dessus) sont reprises |
| R-005 | 1 | 1 | révision composée des séances A, B déjà construites : leurs cibles (ci-dessus) sont reprises |
| EPR-A | 32 | 31 |  |

## Écrans communs

| Écran | Cibles | Avec fichier |
|---|---|---|
| Alphabet (29 fiches : nom, syllabes, contrastes, mots) | 305 | 304 |
| Lexique, cartes, Mes erreurs (mots, hors livre, phrases, tableaux) | 328 | 326 |

## Noms des 29 lettres

أَلِفٌ oui · بَاءٌ oui · تَاءٌ oui · ثَاءٌ oui · جِيمٌ oui · حَاءٌ oui · خَاءٌ oui · دَالٌ oui · ذَالٌ oui · رَاءٌ oui · زَايٌ oui · سِينٌ oui · شِينٌ oui · صَادٌ oui · ضَادٌ oui · طَاءٌ oui · ظَاءٌ oui · عَيْنٌ oui · غَيْنٌ oui · فَاءٌ oui · قَافٌ oui · كَافٌ oui · لَامٌ oui · مِيمٌ oui · نُونٌ oui · هَاءٌ oui · وَاوٌ oui · يَاءٌ oui · هَمْزَةٌ oui · أَلِفٌ مَقْصُورَةٌ NON · تَاءٌ مَرْبُوطَةٌ NON

## Exclusions (aucun fichier, par choix)

| Raison | Nombre | Exemples |
|---|---|---|
| morceau de mot qui commence par un soukoun | 2 | رْدٌ ; حْ |
| phrase : plus d'un mot, pas de son | 446 | أَلِفٌ، دَالٌ، ذَالٌ، رَاءٌ، زَايٌ، وَاوٌ ; أَلِفٌ، نُونٌ، وَاوٌ، دَالٌ ; دَالٌ، ذَالٌ، رَاءٌ، زَايٌ، وَاوٌ ; أَلِفٌ، دَالٌ، ذَالٌ ; رَاءٌ، زَايٌ، وَاوٌ ; بَابٌ دَارٌ  دَرْسٌ |
| phrase à trou | 39 | ___ هَٰذَا؟ ; هَٰذَا … ; هَٰذَا بَيْت___. ; هَٰذَا قَمِيص___. ; هَٰذَا ___. ; أَهَٰذَا…؟ مَنْ هَٰذَا؟ |
| rien à lire | 1 | ـ |
| schéma avec symboles | 1 | سَبْعَةٌ (7), ثَمَانِيَةٌ (8), تِسْعَةٌ (9), عَشَرَةٌ (10). |
| voyelles incomplètes, non lu | 13 | َ ; ُ ; ِ ; ْ ; ٌ ; ٍ |

Liste complète, texte par texte, avec les écrans : `docs/audits/MAD-011_inventaire.csv`.
