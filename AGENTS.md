# AGENTS.md : protocole permanent de collaboration (MADINA)

À lire au début de **chaque** intervention, par toute IA (Claude Code, Astra) et tout contributeur.
Adopté le 13 décembre 2026 (tâche MAD-000). Il ne remplace aucune règle : il dit où elles sont.

## Rôles
- **Propriétaire** : vision, arbitrages, validation finale ; seul à autoriser une publication (mise en ligne, page d'essai dans Claude).
- **Astra** (ChatGPT) : stratégie, recherche, cahiers des charges, planification des tâches, audit indépendant (code, pédagogie, langue).
- **Claude Code** : développement, tests, commits dans `main`, documentation technique, transmission à Astra.
- **GitHub est la mémoire commune** : ce qui n'est pas dans le dépôt n'est pas acquis.

## Ordre de lecture en début d'intervention
1. Vérifier le dépôt, la branche et le dernier commit distant (`git fetch`, `git log -1 origin/main`).
2. Lire ce fichier.
3. Lire `STATUS.md`.
4. Trouver la tâche dans `TASKS.md`.
5. Regarder les diffs utiles (`git diff <commit de référence>..HEAD -- <fichiers>`).
6. Lire `contexte/INDEX.md`, puis **seulement** les fiches des catégories de la tâche (plusieurs si besoin).
7. Ne lire que les autres fichiers nécessaires : la fiche, ou `ARCHITECTURE.md`, dit lequel ouvrir.

**Fiches de contexte (consigne permanente du propriétaire, 14 décembre 2026)** : à **chaque étape** d'une tâche, mettre à jour les fiches de `contexte/` des catégories touchées, dans le même commit que le changement. Une fiche ne recopie pas les grands fichiers : elle dit ce qui est propre au sujet et y renvoie. Une fiche fausse ou en retard est un défaut à corriger aussitôt.

Économie de jetons :
- ne pas relire un fichier déjà lu dans la séance, ni l'historique (`CHANGELOG.md`, `docs/`) sans besoin précis ;
- ne pas redire le contexte au propriétaire : réponses courtes, le détail est dans le dépôt ;
- en fin de tâche, mettre `STATUS.md`, la fiche de `TASKS.md` et les fiches de `contexte/` touchées à jour : la séance suivante doit pouvoir repartir de là seulement ;
- le propriétaire relance par une commande courte (fin de ce fichier).

L'économie de jetons ne réduit jamais la rigueur pédagogique, la qualité du code, les contrôles ni la sécurité des données.

## Une information, une seule place
| Fichier | Contenu |
|---|---|
| `VISION.md` | Pourquoi, pour qui, ce que l'application est et n'est pas |
| `STATUS.md` | État présent (60 lignes au plus) |
| `TASKS.md` | Tâches MAD-xxx, fiches, statuts |
| `ROADMAP.md` | Étapes à venir, provisoires tant qu'Astra ne les a pas cadrées |
| `DECISIONS.md` | Décisions du propriétaire : validées, proposées, en attente |
| `PEDAGOGY.md` | Méthode, structure d'une séance, règles de rédaction |
| `ARCHITECTURE.md` | Code, données, formats, commandes, quel fichier modifier |
| `CHANGELOG.md` | Historique des livraisons |
| `CLAUDE.md` | Consignes propres à Claude Code |
| `contexte/` | Une fiche courte par catégorie (audio, séances, alphabet, révision, hors ligne, tests, collaboration) ; index `contexte/INDEX.md` |
| `docs/` | Rapports détaillés (`docs/v2`, `docs/v4`), audits (`docs/audits`) |

## Le propriétaire
- L'utilisateur est français et ne code pas. Réponds en français, simplement, sans jargon.
- Il aime avancer bien plutôt que vite : « sans rien oublier ni omettre ».
- Pendant un long travail, envoie un court « point d'étape » à chaque étape importante.
- Ne rien publier ni déployer sans son accord ; préserver les sauvegardes et les contenus sources privés.
- Obtenir son accord préalable pour toute dépense, souscription à une API ou transmission de données à un prestataire.

## Règle de droit d'auteur (impérative)
- Tout le contenu de l'application doit être **original**. Des livres, on ne reprend que les notions et les mots.
- Ne jamais recopier les textes suivants :
  - Coran, hadith, du'a, poésie ;
  - phrases d'exemple ou textes de lecture des livres.
- Pour les versets, on ne garde que les références imprimées, et seulement dans le relevé (`inventaire/`).
- **Aucune référence de verset dans l'application** (décision du 5 décembre 2026) : ni sourate ni numéro dans les séances. `scripts/build_contenu.py` refuse les mots « verset », « sourate », آية et سورة (séances et `alphabet.json`). A-013 garde son renvoi au mushaf pour la Fātiḥa, sans texte ni numéro.
- Les PDF sources ne vont jamais dans un dépôt public.
  - séances d'écriture seulement : carte de lettre `{"ar": "ب", "cat": "lettre", "fr": ...}` ; lettres seules et syllabes de 2 lettres admises hors relevé.

## Tâches
- Identifiant `MAD-001`, `MAD-002`… ; fiche modèle en tête de `TASKS.md`.
- Priorités : **P0** bloquant ou sécurité des données · **P1** nécessaire à la prochaine étape · **P2** utile · **P3** confort.
- Statuts : À CADRER, PRÊT, EN COURS, À AUDITER, À CORRIGER, À VALIDER, VALIDÉ, TERMINÉ, BLOQUÉ.
- Un seul rédacteur par tâche (« Responsable actuel »).
- Cycle :
  1. Astra cadre la tâche (PRÊT).
  2. Claude développe (EN COURS), teste, documente, puis passe la tâche À AUDITER, prochain intervenant Astra.
  3. Astra audite : À CORRIGER, ou VALIDÉ, ou À VALIDER (propriétaire).
  4. Claude corrige et ajoute un test de non-régression.
  5. Le propriétaire valide.
- Une tâche finie est résumée dans `CHANGELOG.md`, puis retirée de `TASKS.md` (taille raisonnable).

## Règles Git
- Commencer par vérifier le distant (`git fetch`) ; ne jamais écraser un travail : **jamais de force push**.
- Depuis le 13 décembre 2026, tout le travail se fait **directement dans `main`** (décision du propriétaire). Claude Code et Astra travaillent sur `main`, y compris pour les audits et contre-audits.
- Messages de commit liés aux tâches : `MAD-012 : …`.
- Pull request : modèle `.github/pull_request_template.md`.
- Après une modification postérieure à un audit, refaire les contrôles et relire le diff.
- **Publication (mise en ligne, page d'essai dans Claude) : seulement sur autorisation explicite du propriétaire.**
- GitHub Actions : rien n'est activé ; aucune dépense sans accord (tâche MAD-003).

## Transmission à Astra (une quinzaine de lignes)
```
MADINA — Transmission à Astra
Tâche :
Branche :
Commit :
Pull Request :
Statut :
Modifications principales :
Tests réussis :
Tests en échec :
Limites :
Rapport :
Prochaine action :
```

## Commandes courtes
- « MADINA — Reprends la prochaine tâche PRÊT. »
- « MADINA — Audite la tâche MAD-xxx. »
- « MADINA — Corrige les points de l'audit MAD-xxx. »
- « MADINA — Fais le point (STATUS). »
