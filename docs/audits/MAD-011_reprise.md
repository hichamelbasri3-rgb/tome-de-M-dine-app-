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
- Lot 3 : lecteur exclusif (`app/lecteur.js`, `app/app.js`) en cours ; puis cache, tests, documents.
