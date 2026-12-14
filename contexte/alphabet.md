# Contexte : alphabet (fiches des lettres)

## Règles
- 29 fiches (28 lettres et la hamza) dans `app/content/fr/alphabet.json` : `lettre`, `nom`, `nom_ar`, formes, `mots` (`place`, `ar`, `fr`, `i` = indice de la lettre étudiée dans `ar`, à recalculer si le mot change), `confusions`.
- Progression d'écoute : nom > brèves > longues > soukoun > tanwīn > chadda ; cas propres à ا (بَا, تَا, سَا) et ء (أَ, أُ, إِ ; بَأْ, سَأْ) : `pistes_lettre` dans `scripts/sons.py` = pistes de `app/app.js`.
- Mots de découverte (lettre pas encore apprise) : son et sens sur demande, jamais notés (G1b, `DECISIONS.md`).
- Formes nues : on entend le nom de la lettre ; ة et ى ont leur nom propre (`FORMES` dans `app.js` et `sons.py`).
- Prononciations des sons proches : « à relire » par un arabophone.

## Où lire
- `PEDAGOGY.md` (ligne « Alphabet, prononciation… »), `docs/v4/decouverte_alphabet.md`, `ARCHITECTURE.md` (« Écrans, charte et moteur »).

## Tests
- `node tests/recette.js V4lettres` ; `MAD011` (29 fiches cliquées) ; captures : `work/mad011_captures.js`.

## État (14 décembre 2026)
- 521 cibles sonores sur les 29 fiches, toutes avec fichier ; ids `L01.nom` … `L29.*`.
