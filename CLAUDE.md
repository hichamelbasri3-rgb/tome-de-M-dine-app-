# CLAUDE.md : consignes propres à Claude Code (MADINA)

**Au début de chaque intervention, lire d'abord `AGENTS.md` (protocole permanent de collaboration), puis suivre son ordre de lecture : `STATUS.md`, la tâche dans `TASKS.md`, les diffs utiles, les seuls fichiers nécessaires.**

## Rôle
Développement, tests, commits, documentation technique, transmission à Astra (format dans `AGENTS.md`).
Travailler et pousser directement dans `main` (décision du 13 décembre 2026). Ne rien publier (page d'essai dans Claude comprise) sans autorisation explicite du propriétaire.

## Où trouver quoi
- Règles impératives communes (droit d'auteur, propriétaire, Git) : `AGENTS.md`.
- Décisions qui font foi : `DECISIONS.md`.
- Écrire ou corriger une séance : `PEDAGOGY.md` (structure, guide, règles permanentes) puis `ARCHITECTURE.md` (formats, contrôles).
- Commandes, fichiers du code, quel fichier modifier : `ARCHITECTURE.md`.
- État présent et prochaine action : `STATUS.md`, `TASKS.md`.

## Avant de passer une tâche « À AUDITER »
1. Contrôles et tests de `ARCHITECTURE.md` (« Commandes ») : tous verts, ou échecs écrits tels quels.
2. Après toute modification de séance ou de code de l'appli : changer `VERSION` dans `app/sw.js`.
3. Mettre à jour la fiche de la tâche, `STATUS.md`, `CHANGELOG.md` (et `ETAT` dans `scripts/bilan_seances.py` pour une séance).
4. Commit `MAD-xxx : …`, push sur `main`, puis message de transmission à Astra.

## Historique
Jusqu'au 13 décembre 2026, tout tenait dans ce fichier. Son contenu a été réparti sans perte par `work/mad000_organiser.py` ; l'ancienne version reste lisible : `git show 8d7ba8f:CLAUDE.md`.
