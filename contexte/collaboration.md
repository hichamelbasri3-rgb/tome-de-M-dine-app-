# Contexte : collaboration, consignes du propriétaire

## Consignes du propriétaire (toujours actives)
- Français simple, sans jargon, sans émoji ni métaphore ; réponses courtes ; point d'étape pendant les longs travaux ; finir par ce qui n'a pas été vérifié et le risque.
- Travail et push directement dans `main` ; jamais de force push ; commits `MAD-xxx : …`.
- Rien publier (page d'essai Claude comprise), aucune dépense, aucun envoi de données à un prestataire sans accord.
- Ne jamais divulguer l'e-mail ni les données personnelles du propriétaire.
- Ultra-économie de jetons (`CLAUDE.md`) ; utiliser ruflo (15 décembre 2026, remplace « pas de sous-agent »).
- **Fiches de contexte** (14 décembre 2026) : lire `contexte/INDEX.md` puis les seules fiches utiles ; les mettre à jour à chaque étape.
- Consigne « au-delà de 70 % de la fenêtre de contexte » : perdue lors d'un résumé automatique de la conversation, **à faire reformuler par le propriétaire** puis inscrire ici.

## Fin de tâche (avant « À AUDITER »)
- Liste exacte : `CLAUDE.md` (« Avant de passer une tâche À AUDITER ») ; mettre aussi à jour les fiches de `contexte/` touchées.
- Transmission à Astra : format de `AGENTS.md` (« Transmission à Astra »).
- Relais unique `handoff/handoff-madina.md` : remplacer l'ancien, commit et push dans `main`.
- Fiche de reprise de la tâche en cours (ex. `docs/audits/MAD-011_reprise.md`) quand le contexte s'alourdit.

## Rôles
- Astra (ChatGPT) cadre et audite ; Claude Code développe, teste, documente ; le propriétaire valide (`AGENTS.md`, « Rôles »).

## État (14 décembre 2026)
- MAD-012 À AUDITER (choix de voix par le propriétaire, audit Astra) ; MAD-011 À AUDITER (Astra) ; MAD-009/010 À AUDITER ; MAD-004, MAD-005, MAD-006 bloqués ; MAD-007 bloqué pour toute mise en ligne (page d'essai privée mise à jour sur `22b6d9c` à la demande du propriétaire, version `1797285303-62f8`) ; MAD-003, MAD-008 à cadrer.

## État (24 décembre 2026, MAD-014)
- Travail sur la branche `muse` (document « Missions de correction » du 24 décembre, ordre du propriétaire : tout sauf l'audio) ; aucune fusion dans `main`, aucune publication, aucun push forcé sans accord explicite du propriétaire. Reprise : `docs/audits/MAD-014_reprise.md`.
- MAD-016 : agents en copies de travail séparées (un propriétaire par fichier), fusionnées puis vérifiées par l'agent principal.
