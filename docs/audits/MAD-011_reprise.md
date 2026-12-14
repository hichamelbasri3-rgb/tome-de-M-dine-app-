# MAD-011 — fiche de reprise (Claude Code)

À relire après une coupure, avant l'historique.

## Lots (ordre de TASKS.md)
1. Inventaire et voix : convertisseur étendu (ة, article, wasl, ى, آ), `scripts/sons.py inventaire`, échantillon.
2. Alphabet et A-001 à A-015 : production.
3. B, R, Lexique, écrans communs : production + lecteur exclusif (plus de speechSynthesis).
4. Contrôles, cache (liste depuis sons.json), tests, documents, VERSION, relais.

## Environnement
- Voix : `pip install piper-tts numpy` ; modèle `ar_JO-clartts-medium.onnx` (sha256 51b34b7b…) téléchargé dans le dossier temporaire de la session (non versionné).

## État
- Lot 1 (inventaire, convertisseur, échantillon) : fait.
- Production : 1 363 fichiers en une passe (alphabet, A, B, R, Lexique), `verifier` vert.
- Lot 3 : lecteur exclusif fait (commit 85c32f6) ; lettres et listes de lettres lues par leur nom (`aJouer` / `jouable`) : 1 440 fichiers.
- Lot 4 en cours : cache (sw.js, 206) fait ; `scripts/test_sons.py` 0 échec ; ARCHITECTURE et PEDAGOGY à jour ; référentiel audio régénéré.
- Reste : cas nommés de la recette (liste_cas.txt), `MAD011`, `MAJ` depuis 9de4849 et 5bd85c7, e2e bureau et iPhone SE, affichage ;
  puis `MAD-011_livraison.md`, TASKS, STATUS, CHANGELOG, VERSION, relais, transmission.
- Captures avant/après : `node work/mad011_captures.js <url> docs/audits/preuves_MAD-011/captures <avant|apres>` (avant = 5bd85c7 servi à part).
