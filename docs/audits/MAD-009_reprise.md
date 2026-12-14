# MAD-009 et MAD-010 : fiche de reprise (pour Claude Code)

Fiche courte à relire après une coupure de contexte, à la place de l'historique de la conversation. Tenue à jour à chaque commit.

## Où on en est
- MAD-009 étapes 1 à 3 : faites (`f671cd2`, `fe8a7a1`, `289f6f9`). Contre-audit d'Astra : `MAD-009_contre_audit.md`.
- **Corrections A à E** (14 décembre 2026) : faites, commit `9de4849` (poussé). Compte rendu : `MAD-009_corrections.md`. Preuves : `preuves_MAD-009/corrections/` (`avant_*`, `apres_*`, `A_*`, `B_*`, `C_*`).
- **MAD-010** (silence) : livré, commit `MAD-010 : sans parole ni micro` (poussé). Compte rendu : `MAD-010_livraison.md`. Preuves : `preuves_MAD-009/mad010/` (`avant_*`, `apres_*`).
- **Contre-audit MAD-009/010** (`e115ae8`, points 1 à 4) : corrigé, compte rendu `MAD-009_010_corrections.md`, preuves `preuves_MAD-009/contre_audit2/` (`avant*`, `apres_*`). Vérification complète : `bash …/apres11.sh apres` (copie de `apres10.sh`, liste `contre_audit2/liste_cas.txt`).
- Suite : contre-audit d'Astra du diff des corrections. Ne rien généraliser.

## Garde-fous
- Aucune publication, y compris la page d'essai privée, aucune dépense et aucun service externe sans accord.
- Aucune nouvelle leçon, aucune généralisation, aucune nouvelle piste sonore sans décision.
- MAD-002 validé : ne pas toucher au calendrier de B-005.
- La voix de synthèse reste « provisoire » tant qu'un arabophone ne l'a pas écoutée (MAD-004).
- La voix ClArTTS (`ar_JO-clartts-medium.onnx`, sha256 `51b34b7b…8a09`) n'est pas dans le dépôt. Pour la récupérer, voir `scripts/sons.py`.
- Les tests de navigateur lisent les fichiers servis en direct : ne pas modifier `app/` pendant qu'ils tournent.
