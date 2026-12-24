# MAD-016 : reprise

## Fait
- Contenu A : `work/mad016_seances_a.py`, puis `work/mad016_retouches.py`, `work/mad016_ponctuation.py` (à ne lancer qu'une fois) ; alphabet : `work/mad016_alphabet.py`.
- Contenu B, grammaire, EPR-A : relus en entier, corrigés directement (commit de fusion « relecture des séances B »).
- Contrôle : `work/mad016_lettres.py [séance]` liste les mots sans la lettre étudiée ; `scripts/test_v4.py` refuse un mot sans ب dans A-001.
- Régénérer `index.json` et `mots.json` malgré les sons ة et ى manquants : `python3 -I work/mad016_generer.py` (le contrôle réel reste `build_contenu.py`).
- Séance en écrans : `ecransLecon` et `parPaquets` dans `app/logic.js`, style « MAD-016 séance » ; autres écrans : style « MAD-016 écrans ».

## À faire confirmer par un arabophone
1. مُسَافَرَةٌ donné comme nom d'action de سَافَرَ (tableau de grammaire).
2. مَنْ réservé aux personnes, مَا pour les animaux : simplification de débutant.
3. Sens donnés aux formes II à X, surtout V et VII.
4. Formes au féminin de B-005 (déjà signalé en MAD-014) et prononciation des sons (MAD-004).

## Restes connus
- Sons ة et ى à enregistrer par le propriétaire.
- Safari, vrai iPhone et lecteur d'écran non essayés.
- Ma semaine numérote les révisions 71 à 75, Séances 22 à 25.
- La réponse de la devinette de B-003 se lit dans le titre (non comptée).
