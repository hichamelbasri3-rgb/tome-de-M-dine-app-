# CLAUDE.md : consignes propres à Claude Code (MADINA)

**Au début de chaque intervention, lire d'abord `AGENTS.md` (protocole permanent de collaboration), puis suivre son ordre de lecture : `STATUS.md`, la tâche dans `TASKS.md`, les diffs utiles, `contexte/INDEX.md` et les seules fiches des catégories de la tâche, puis les seuls fichiers nécessaires.**

**Fiches de contexte (consigne permanente du propriétaire, 14 décembre 2026) : à chaque étape, mettre à jour les fiches de `contexte/` des catégories touchées, dans le même commit que le changement. Ne jamais laisser une fiche en retard.**

## Rôle
Développement, tests, commits, documentation technique, transmission à Astra (format dans `AGENTS.md`).
Travailler et pousser directement dans `main` (décision du 13 décembre 2026). Ne rien publier (page d'essai dans Claude comprise) sans autorisation explicite du propriétaire.

## Où trouver quoi
- Contexte d'une catégorie (audio, séances, alphabet, révision, hors ligne, tests, collaboration) : `contexte/INDEX.md`.
- Règles impératives communes (droit d'auteur, propriétaire, Git) : `AGENTS.md`.
- Décisions qui font foi : `DECISIONS.md`.
- Écrire ou corriger une séance : `PEDAGOGY.md` (structure, guide, règles permanentes) puis `ARCHITECTURE.md` (formats, contrôles).
- Commandes, fichiers du code, quel fichier modifier : `ARCHITECTURE.md`.
- État présent et prochaine action : `STATUS.md`, `TASKS.md`.

## Avant de passer une tâche « À AUDITER »
1. Contrôles et tests de `ARCHITECTURE.md` (« Commandes ») : tous verts, ou échecs écrits tels quels.
2. Après toute modification de séance ou de code de l'appli : changer `VERSION` dans `app/sw.js`.
3. Mettre à jour la fiche de la tâche, `STATUS.md`, `CHANGELOG.md`, les fiches de `contexte/` touchées (et `ETAT` dans `scripts/bilan_seances.py` pour une séance).
4. Commit `MAD-xxx : …`, push sur `main`, puis message de transmission à Astra.

## Passage de relais (décision du propriétaire, 14 décembre 2026)
- Un seul relais à jour, dans `handoff/handoff-madina.md` (format active-memory).
- À chaque nouveau relais : supprimer l'ancien fichier, écrire le nouveau à sa place, commit et push dans `main`. Les anciennes versions restent dans l'historique Git.

## Historique
Jusqu'au 13 décembre 2026, tout tenait dans ce fichier. Son contenu a été réparti sans perte par `work/mad000_organiser.py` ; l'ancienne version reste lisible : `git show 8d7ba8f:CLAUDE.md`.

## Ultra-économie de jetons (consigne permanente du propriétaire, 13 décembre 2026)
Toujours active, jamais retirée. Contrôlée par Astra.
- Lire le strict nécessaire : recherche ciblée (grep, plages de lignes), jamais un gros fichier entier sans raison.
- Sorties de tests dans des fichiers ; n'afficher que le bilan et les échecs.
- Code minimal et complet : réutiliser l'existant, aucun ajout non demandé, aucun défaut toléré ; tests et contrôles de `ARCHITECTURE.md` toujours passés.
- Contexte transféré sur GitHub dès qu'il s'alourdit : fiche de reprise de la tâche en cours (ex. `docs/audits/MAD-009_reprise.md`), commits et push fréquents dans `main`. Après une coupure, relire la fiche plutôt que l'historique.
- Utiliser ruflo (décision du propriétaire, 15 décembre 2026 : « Dorénavant tu vas utiliser ruflo ») : installé dans le dépôt par `npx ruflo@3.88.0 init` (`.claude/`, `.claude-flow/`, `.mcp.json`, extensions ruflo-mods, ruflo-swarm, ruflo-console, ruflo-protector) ; ses agents et essaims remplacent l'ancienne règle « pas de sous-agent ». Ils restent soumis à l'économie de jetons et à toutes les règles de ce fichier et de `AGENTS.md` ; messages courts au propriétaire.
- Économiser ne dispense jamais d'une consigne : le travail est fait à la lettre et en entier.
