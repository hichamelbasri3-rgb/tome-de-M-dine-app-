# MAD-009 et MAD-010 : fiche de reprise (pour Claude Code)

Fiche courte à relire après une coupure de contexte, à la place de l'historique de la conversation. Tenue à jour à chaque commit.

## Où on en est
- MAD-009 étapes 1 à 3 : faites (`f671cd2`, `fe8a7a1`, `289f6f9`). Contre-audit d'Astra : `MAD-009_contre_audit.md`.
- **Corrections A à E** (14 décembre 2026) : faites, commit `MAD-009 : corrections A à E…`. Compte rendu : `MAD-009_corrections.md`. Preuves : `preuves_MAD-009/corrections/` (`avant_*`, `apres_*`, `A_*`, `B_*`, `C_*`).
- **MAD-010** (silence : ni parole ni micro) : à faire dans un commit distinct, après A à E. Contenu : `work/v4/mad010_silence.py` (rejouable). Code : `exOral` silencieux (écouter, écrire, comparer), plus d'`enregistreur`, dialogues, séries, Retenir et cartes sans « dites / répétez ». Contrôle : `build_contenu.py` refuse les invitations à parler ; sonde micro dans la recette et `e2e.js`.
- Suite : transmission à Astra des deux diffs. Ne rien généraliser.

## Garde-fous
- Aucune publication, y compris la page d'essai privée, aucune dépense et aucun service externe sans accord.
- Aucune nouvelle leçon, aucune généralisation, aucune nouvelle piste sonore sans décision.
- MAD-002 validé : ne pas toucher au calendrier de B-005.
- La voix de synthèse reste « provisoire » tant qu'un arabophone ne l'a pas écoutée (MAD-004).
- La voix ClArTTS (`ar_JO-clartts-medium.onnx`, sha256 `51b34b7b…8a09`) n'est pas dans le dépôt. Pour la récupérer, voir `scripts/sons.py`.
- Les tests de navigateur lisent les fichiers servis en direct : ne pas modifier `app/` pendant qu'ils tournent.
