# MAD-013 : fiche de reprise (à relire après une coupure)

## Ordre et décisions
`DECISIONS.md` (17 décembre 2026) et la fiche MAD-013 de `TASKS.md`.

## Fait
- `3084619` :
  - pistes des lettres à 7 positions (`pistes_lettre`) ;
  - plus de son pour un texte de plus d'un mot (`exclusion`) ;
  - 499 sons sans cible retirés ;
  - `test_sons.py` adapté.
- `abd357c` :
  - `scripts/sons.py produire` : voix F, contrôles `defauts`, jusqu'à 5 seeds (10 pour une paire brève / longue), studio, MP3 44,1 kHz 96 kb/s ;
  - `scripts/sons.py ecoute` → `docs/audits/MAD-013_ecoute.html` ;
  - chaîne Piper et étirement des voyelles retirés ;
  - `voix.py` déplacé dans `scripts/`.
- Essai de débit (`scratchpad/mad013/debit`) : la référence « liste » (M1) donne un timbre plus régulier que le paragraphe (M0) et plus de mots reconnus. Elle n'est pas plus lente. Le ع est faible dans les deux.

## En cours
- Choix de la référence de production : 2 listes (`ds`, `ain`) × seeds 6606 et 6607 (`scratchpad/mad013/ref`).
  - Ensuite : copier la gagnante en `docs/audits/MAD-013_reference.wav` et fixer `TEXTE_PROD` dans `sons.py`.
- Agent « interface » (worktree `.claude/worktrees/agent-…`, branche à fusionner dans `main`) :
  - `app.js` : `aJouer` (آ), pas de commande de son sur une phrase, exercices à consigne sonore de phrase ;
  - fiches à 7 positions, navigation, rangement, tests.

## Ensuite
1. `venv/bin/python -I scripts/sons.py produire --modele …/modele --whisper …/whisper --lot lettres --originaux …/originaux`, puis contrôles, commit et push.
2. Puis `--lot mots`.
3. Ensuite :
   - `ecoute` ;
   - ajuster `RAPPORT_MIN` sur les mesures ;
   - `VERSION` dans `app/sw.js` ;
   - fiches `contexte/`, `STATUS.md`, `CHANGELOG.md`, relais ;
   - transmission à Astra.

Environnement (hors dépôt) : `/tmp/claude-0/s/352603352477/scratchpad/mad012/venv`, `…/modele`, `…/whisper`.
