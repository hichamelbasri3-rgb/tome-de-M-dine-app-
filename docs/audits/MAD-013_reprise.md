# MAD-013 : fiche de reprise (à relire après une coupure)

## Ordre et décisions
`DECISIONS.md` (17 décembre 2026) et la fiche MAD-013 de `TASKS.md`.

## Fait (tout est dans `main`)
- `3084619`, `abd357c` : pistes à 7 positions, plus de son de phrase, `sons.py produire` / `ecoute`, Piper retiré, `voix.py` dans `scripts/`.
- Référence de production : liste « ʿayn » de F, seed 6606 (`docs/audits/MAD-013_reference.wav`, `TEXTE_PROD`).
- Interface (agent, fusionné) : fiches à 7 positions + bloc tanwīn/chadda, navigation Accueil / Alphabet / Séances / Révision / Profil, ×3 retiré, 14 exercices de phrase réécrits, 6 scripts morts retirés. Rapport `docs/audits/MAD-013_interface.md`.
- Crédits : VoxCPM2 (Apache 2.0) au lieu de Piper.
- Essai de ponctuation finale (rien, « . », « ، ») : aucun effet constant, non retenu.
- Règle de paire brève/longue alignée sur `verifier` (voyelle voisée, durée du son fini, marge 1,25) ; si aucune longue ne suffit, reprises de la brève et meilleure paire (`meilleure_paire`, testée dans `sons.py test`).
- Lettres : 387/387 en F. 10 paires encore refusées par `verifier` après reprises (L05.ii, L07.uu, L13.ii, L14.uu, L21.ii, L22.uu, L24.aa, L25.ii, L28.ii, et brèves L13/L21/L22/L24/L28) : à juger à l'oreille, échec écrit tel quel.

## En cours
- Lot `mots` (environ 592 sons), lancé par `scratchpad/mad013/chaine.sh`, journal `scratchpad/mad013/prod_mots.log`. Reprise après coupure : relancer la même commande (les sons déjà en F sont sautés).

## Ensuite
1. `verifier --rapport`, `ecoute`, contrôles de `ARCHITECTURE.md`.
2. `VERSION` dans `app/sw.js` ; `contexte/audio.md` (voix définitive, état) ; `STATUS.md` ; `CHANGELOG.md` ; `TASKS.md` (À AUDITER) ; relais ; `docs/audits/MAD-013_livraison.md`.
3. Transmission à Astra ; message au propriétaire avec quelques MP3 d'écoute.

Environnement (hors dépôt) : `/tmp/claude-0/s/352603352477/scratchpad/mad012/venv`, `…/modele`, `…/whisper`.
Commande : `cd …/mad012 && ./venv/bin/python /home/user/tome-de-M-dine-app-/scripts/sons.py produire --modele modele --whisper whisper --lot mots --originaux …/mad013/originaux`.
