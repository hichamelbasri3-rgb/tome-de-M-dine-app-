# Contexte : alphabet (fiches des lettres)

## Règles
- 29 fiches (28 lettres et la hamza) dans `app/content/fr/alphabet.json` : `lettre`, `nom`, `nom_ar`, formes, `mots` (`place`, `ar`, `fr`, `i` = indice de la lettre étudiée dans `ar`, à recalculer si le mot change), `confusions`.
- Bloc « Écouter » (MAD-013) : le nom, puis **les 7 positions** (rangée َ ُ ِ, rangée des longues, soukoun أَ…ْ) ; rien d'autre (tanwīn et chadda retirés le 18 décembre 2026) ; ا : بَا تَا سَا (l'alif allonge le son a) ; ء : أَ أُ إِ ; آ أُو إِي ; بَأْ. `pistes_lettre` (`scripts/sons.py`) = `pistesLettre` (`app/logic.js`), vérifié par `app/lettres.test.mjs`.
- Présentation (18 décembre 2026) : grande lettre en tête (`ar … 'grand geant'`), 4 formes, puis tout de suite « Écouter » (`pistesLettre` dans `blocFormes`, et dans la fiche ء), puis les explications.
- Chaque case se touche pour écouter (`caseSon` dans `app.js`, 44 px, clavier, nom accessible) ; plus de lent ni de ×3 sur la fiche ; la série « Son » des séances reprend les 7 positions.
- Mots de découverte (lettre pas encore apprise) : son et sens sur demande, jamais notés (G1b, `DECISIONS.md`).
- Formes nues : on entend le nom de la lettre ; ة et ى ont leur nom propre (`FORMES` dans `app.js` et `sons.py`).
- Prononciations des sons proches : « à relire » par un arabophone.

## Où lire
- `PEDAGOGY.md` (ligne « Alphabet, prononciation… »), `docs/v4/decouverte_alphabet.md`, `ARCHITECTURE.md` (« Écrans, charte et moteur »).

## Tests
- `node tests/recette.js V4lettres` ; `MAD011` (29 fiches cliquées) ; `MAD013` (ordre exact des cases, ا, ء, accessibilité) ; captures : `work/mad011_captures.js`.

## État (17 décembre 2026, MAD-013)
- Fiches à 7 positions dans l'appli ; ids `L01.nom` … `L29.*` ; 4 sons de la fiche ء à produire (`L29.aa`, `L29.uu`, `L29.ii`, `L29.as`) : un son manquant s'affiche « à venir » (« indisponible » seulement si le chargement échoue). Le propriétaire enregistre tous les sons (`docs/audits/MAD-013_a_enregistrer.html`).
- Branche `muse` (MAD-014 lot 5, 24 décembre 2026) : grille en filets ; les 6 lettres qui ne s'attachent pas à la suivante (ا د ذ ر ز و) ont un cadre intérieur en pointillés (`.tuile-lettre.non-liee`), légende « Cadre en pointillés » sous la grille.
- MAD-015 (branche `muse`) : « S'entraîner sur les lettres » (`#/lettres`, P-06) : 10 questions, son → lettre, lettre → nom, nom → forme, syllabe vérifiée à l'écoute ; tirage pondéré par `etat.lettres` (erreur du jour ×5) ; un mode à son n'est tiré que si le son existe.
- MAD-016 : fiche de lettre repliée (lettre, formes, nom, voyelles brèves d'abord) ; accents des mots rétablis ; `confusions.forme` ne contient plus que des lettres vraiment proches (`work/mad016_alphabet.py`).
