# MAD-000 : répartit l'ancien CLAUDE.md (version de 8d7ba8f) dans les fichiers de référence,
# sans perte : chaque ligne non vide de l'ancien fichier va dans un seul fichier (contrôle en fin de script).
# Ne plus rejouer : depuis le commit suivant 7d4ffb2, les fichiers de référence évoluent seuls (le script les écraserait).
# Historique : python3 -I work/mad000_organiser.py (lit l'ancien CLAUDE.md dans git, réécrit les fichiers).
import pathlib
import subprocess
import sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
ANCIEN = subprocess.run(["git", "-C", str(RACINE), "show", "8d7ba8f:CLAUDE.md"],
                        capture_output=True, text=True, check=True).stdout.split("\n")


def L(a, b=None):
    """Lignes a à b (numérotées depuis 1) de l'ancien CLAUDE.md, telles quelles."""
    return "\n".join(ANCIEN[a - 1:(b or a)])


# Lignes volontairement non reprises telles quelles (remplacées, ou dépassées), avec la raison.
REMPLACEES = {
    1: "titre remplacé par celui de chaque fichier",
    3: "intertitre « Qui, quoi » : contenu réparti entre AGENTS.md et VISION.md",
    53: "« Décisions encore ouvertes » : reformulée dans DECISIONS.md (au 2 décembre 2026)",
    54: "idem",
    262: "« À trancher : durées, P13, généralisation » : tranché le 12 décembre 2026 (DECISIONS.md)",
    264: "intertitre de l'arbitrage : repris dans DECISIONS.md avec la date",
    **{n: "intertitre remplacé par un intertitre équivalent dans le fichier de destination" for n in (24, 56, 66, 82, 89, 161, 233, 244, 256, 272)},
    270: "« À trancher » B-005 et attente de fusion : mis à jour dans DECISIONS.md (fusion autorisée le 13 décembre 2026)",
}

FICHIERS = {}

FICHIERS["AGENTS.md"] = f"""# AGENTS.md : protocole permanent de collaboration (MADINA)

À lire au début de **chaque** intervention, par toute IA (Claude Code, Astra) et tout contributeur.
Adopté le 13 décembre 2026 (tâche MAD-000). Il ne remplace aucune règle : il dit où elles sont.

## Rôles
- **Propriétaire** : vision, arbitrages, validation finale ; seul à autoriser une fusion dans `main` ou une publication.
- **Astra** (ChatGPT) : stratégie, recherche, cahiers des charges, planification des tâches, audit indépendant (code, pédagogie, langue).
- **Claude Code** : développement, tests, branches et commits, documentation technique, transmission à Astra.
- **GitHub est la mémoire commune** : ce qui n'est pas dans le dépôt n'est pas acquis.

## Ordre de lecture en début d'intervention
1. Vérifier le dépôt, la branche et le dernier commit distant (`git fetch`, `git log -1 origin/<branche>`).
2. Lire ce fichier.
3. Lire `STATUS.md`.
4. Trouver la tâche dans `TASKS.md`.
5. Regarder les diffs utiles (`git diff <commit de référence>..HEAD -- <fichiers>`).
6. Ne lire que les fichiers nécessaires : `ARCHITECTURE.md` dit lequel ouvrir.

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
| `docs/` | Rapports détaillés (`docs/v2`, `docs/v4`), audits (`docs/audits`) |

## Le propriétaire
{L(4, 6)}
- Ne rien publier ni déployer sans son accord ; préserver les sauvegardes et les contenus sources privés.
- Obtenir son accord préalable pour toute dépense, souscription à une API ou transmission de données à un prestataire.

{L(15, 22)}
{L(125)}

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
- Une branche par évolution importante : `feat/MAD-012-…`, `fix/MAD-…`, `docs/MAD-…`, `audit/MAD-…`. Une branche imposée par l'environnement (par exemple `ccr-…`) peut tenir lieu de branche de tâche.
- Messages de commit liés aux tâches : `MAD-012 : …`.
- Pull request : modèle `.github/pull_request_template.md`.
- Après une modification postérieure à un audit, refaire les contrôles et relire le diff.
- **Fusion dans `main` et publication : seulement sur autorisation explicite du propriétaire.**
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
"""

FICHIERS["CLAUDE.md"] = """# CLAUDE.md : consignes propres à Claude Code (MADINA)

**Au début de chaque intervention, lire d'abord `AGENTS.md` (protocole permanent de collaboration), puis suivre son ordre de lecture : `STATUS.md`, la tâche dans `TASKS.md`, les diffs utiles, les seuls fichiers nécessaires.**

## Rôle
Développement, tests, branches et commits, documentation technique, transmission à Astra (format dans `AGENTS.md`).
Ne pas fusionner dans `main` ni publier (page d'essai dans Claude comprise) sans autorisation explicite du propriétaire.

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
4. Commit `MAD-xxx : …`, push sur la branche, puis message de transmission à Astra.

## Historique
Jusqu'au 13 décembre 2026, tout tenait dans ce fichier. Son contenu a été réparti sans perte par `work/mad000_organiser.py` ; l'ancienne version reste lisible : `git show 8d7ba8f:CLAUDE.md`.
"""

FICHIERS["VISION.md"] = f"""# VISION : MADINA, mon arabe de Médine

## En une phrase
Une application web installable (PWA), sobre et hors ligne, qui mène un francophone débutant complet jusqu'à la fin des quatre « Tomes de Médine », puis vers le niveau B2, avec un contenu entièrement original.

## Pour qui
- D'abord le propriétaire : francophone, il apprend l'arabe seul, sans professeur, en séances de 30 minutes environ.
- Ensuite, si le propriétaire le décide, d'autres débutants francophones (publication possible, non engagée).

## Ce que l'application est
{L(7, 13)}
- Une progression en **300 séances** (modules A à F et révisions R ; détail dans `DECISIONS.md` et `docs/programme_54_semaines.md`) :
  - A, l'alphabet ;
  - B à E, les quatre tomes ;
  - F, vers le B2 ;
  - R, des révisions et tests de fin de château.
- Une méthode : observer, appliquer avec aide, refaire seul, retrouver plus tard (`PEDAGOGY.md`).
- Cinq châteaux, un par niveau, et un certificat par château (sans valeur de diplôme).

## Ce que l'application n'est pas
- Pas un cours de religion : elle n'enseigne que l'arabe (décision du 5 décembre 2026).
- Pas une copie des livres : on n'en reprend que les notions et les mots (`AGENTS.md`, droit d'auteur).
- Pas de serveur, de compte, de classement ni de points : la progression reste sur l'appareil.
- Pas d'intelligence artificielle ni d'API dans l'application.
- Pas un diplôme ni un produit de l'Université islamique de Médine (application indépendante, non affiliée).

## Principes
1. **Originalité** : textes, exemples, exercices et dessins originaux ; tout mot vient du relevé des livres (`inventaire/`), sauf les mots « hors livre » du module F, signalés.
2. **Rigueur** :
   - voyelles complètes dans les fichiers ;
   - contrôle automatique de chaque séance ;
   - relecture humaine de l'arabe.
3. **Clarté** : explications classiques, sans métaphore ; vouvoiement ; observation exacte plutôt que compliment.
4. **Mémoire** : rappel actif, répétition espacée, erreurs reprises.
5. **Autonomie** : l'élève choisit son rythme ; un jour manqué décale la suite, rien n'est perdu.
6. **Sobriété** : charte MADINA (ivoire, vert pétrole, émeraude, or mat), aucun émoji, rien qui fasse « IA ».
7. **Respect des données** : rien ne quitte l'appareil ; sauvegarde et restauration par fichier.

## À quoi ressemble « fini »
- Les 300 séances construites, essayées et validées par le propriétaire.
- Utilisables hors ligne sur Android et iPhone.
- Arabe relu par un arabophone.
- Essai à dix personnes mené (`docs/protocole_essai_10.md`).
- Publication ensuite seulement, sur décision du propriétaire.

## Mesure du succès
- L'élève finit ses séances et revient (série de jours, jours d'étude tenus).
- La compétence centrale de chaque séance est réussie au quiz, puis retrouvée plus tard (Rappel, cartes).
- Aucune erreur de langue connue dans le contenu publié.
"""

FICHIERS["DECISIONS.md"] = f"""# DECISIONS : décisions du propriétaire

Statuts :
- **validé** : décidé par le propriétaire ; fait foi ;
- **proposé** : suggéré, non décidé ;
- **en attente** : à trancher par le propriétaire.

Journal détaillé des écarts V4 (J1 à J25) : `docs/v4/journal_decisions.md`. Paramètres validés le 2 décembre 2026 : `docs/proposition_parametres.md`.

## En attente
- **Durée de B-005** : estimée à 53 minutes après G4. Deux choix : deux jours, avec les points d'arrêt, ou un contenu allégé. Tâche MAD-002.
{L(252)}

## Proposé
- Suggestions de l'essai par 100 débutants, non tranchées : `CHANGELOG.md` (6 décembre 2026, « Restent proposés »).

## Validé

### Décisions de fond (2 au 5 décembre 2026)
{L(25, 51)}
- Décisions ouvertes au 2 décembre 2026 : aucune ; les quatre ont été tranchées ce jour-là.

### Décisions du 6 décembre 2026 (bilan des trois professeurs, `docs/bilan_pedagogique.md`)
{L(162, 169)}
- Longueur des séances du module B (essai par 100 débutants, estimée de 33 à 50 min) : tranchée le 12 décembre 2026 (ci-dessous).

### Arbitrage du 12 décembre 2026 (généralisation V4, G1 à G6)
{L(265, 267)}
- Les trois arbitrages que le protocole du 13 décembre 2026 dit « en attente » sont donc **déjà tranchés** :
  - durée de B-001 et B-006 : 35 à 40 min acceptées ;
  - mots de découverte des albums de l'alphabet, et P13 ;
  - généralisation V4 et dialogues de B-005.

  Seule reste la durée de B-005 (« En attente »).

### Décisions du 13 décembre 2026
- Fusion de la branche `ccr-ceb0d18e-now3g9` (V4, G1 à G6) dans `main` : **autorisée** par le propriétaire. Elle a été faite en avance rapide (`8d7ba8f`), sans force push. Rien n'est publié.
- Protocole permanent de collaboration inter-IA adopté (`AGENTS.md`). Rôles : propriétaire, Astra (ChatGPT), Claude Code.
- Attendre le retour de l'audit indépendant (MAD-001) avant de poursuivre la généralisation V4 (B-007 et la suite).
"""

FICHIERS["PEDAGOGY.md"] = f"""# PEDAGOGY : méthode pédagogique de MADINA

Référence unique pour écrire, corriger ou auditer une séance. Les rapports détaillés restent à leur place :
- démarche des livres et recherche : `docs/v4/architecture_pedagogique.md` (§3 démarche des préfaces, §5 références vérifiées) ;
- volets V4 : `docs/v4/architecture_pedagogique.md` ;
- compétences : `docs/v4/matrice_competences.md` ;
- exemples corrigés : `docs/v4/referentiel_exemples_corriges.md` ;
- audio : `docs/v4/referentiel_audio.md` ;
- langue : `docs/v4/validation_linguistique.md` ;
- ordres V2 : `docs/v2/rapport_v2.md` ;
- cahier : `docs/suivi_cahier.md`.

Statuts :
- **validé** : décidé par le propriétaire ;
- **appliqué** : en place et contrôlé par `build_contenu.py`, pas encore essayé par de vrais élèves ;
- **à tester** : choix de MADINA non démontré ;
- **en attente** : non fait.

## Vue d'ensemble
| Sujet | Où | Statut |
|---|---|---|
| Méthode du Dr V. Abdur Rahim, progression des quatre tomes (relevé des préfaces) | `docs/v4/architecture_pedagogique.md` §3 ; `docs/programme_54_semaines.md` | validé (programme) |
| Public : francophones débutants absolus, seuls, sans professeur | `VISION.md` ; adaptation : architecture pédagogique §3 | validé |
| Alphabet, prononciation, discrimination auditive, voyelles brèves et longues | séances A-001 à A-015 ; `app/content/fr/alphabet.json` ; « Son » ci-dessous | appliqué ; prononciation **à relire par un arabophone** |
| 3 exemples corrigés par notion (direct, variation, contraste) | « Format V4 » ci-dessous ; P01 | appliqué (26 séances, sauf R) |
| Exercices guidés, aides qui s'effacent, production autonome (« À vous de jouer »), corrections expliquées | « S'entraîner », « Correction », « Format V4 » | appliqué |
| Dialogues interactifs, inversion des rôles | B-005 (G2) ; `docs/v4/journal_decisions.md` | appliqué |
| Rappel actif, répétition espacée, maîtrise différée, difficultés indépendantes par compétence | `ARCHITECTURE.md` (moteur des cartes) ; P20 ; V27-V28 | appliqué ; durée réelle de rétention à tester |
| Albums, schémas de synthèse, trois niveaux de vocabulaire | « Format V4 » ; `DECISIONS.md` (12 décembre) ; `docs/v4/decouverte_alphabet.md` | appliqué |
| Validation linguistique et phonétique | `docs/v4/validation_linguistique.md` (696 pistes, aucune validée) | en attente |
| Références scientifiques | architecture pédagogique §5.1 (vérifiées dans OpenAlex) ; choix à tester §5.2 | à tester |
| Provenance et originalité | `AGENTS.md` (droit d'auteur) ; champ `releve`, marque ✎, « de moi » (`ARCHITECTURE.md`) | validé |

## Structure d'une séance
{L(99, 112)}

## Format V4 (pilotes, puis généralisé le 12 décembre 2026)
{L(259, 260)}
{L(268)}

## Guide de construction (6 décembre 2026)
{L(200, 210)}

{L(212, 231)}
"""

FICHIERS["ARCHITECTURE.md"] = f"""# ARCHITECTURE : code, données et commandes de MADINA

## Technologies
- Application web installable (PWA) en HTML, CSS et JavaScript, **sans outil de construction ni dépendance d'exécution**.
- Polices intégrées (SIL OFL) et icônes Tabler (MIT).
- Contenu en JSON (`app/content/fr/`), contrôlé et indexé par Python 3 (bibliothèque standard).
- Tests :
  - `node --test` (unitaires) ;
  - Playwright et Chromium, déjà installés dans l'environnement de Claude Code (recette, essais complets, affichage, captures).
- Aucun serveur, aucune API : tout l'état est dans le navigateur (`localStorage`).

## Arborescence
| Dossier | Rôle |
|---|---|
| `app/` | L'application servie telle quelle |
| `app/content/fr/` | Contenu : `seances/`, `epreuves/`, `alphabet.json`, `grammaire.json`, `hors_livre.json` ; `index.json` et `mots.json` sont générés |
| `inventaire/` | Relevé des quatre tomes : fiches JSON, banque de mots (source des mots admis) |
| `scripts/` | Contrôles et générateurs : `build_contenu.py`, `check_fiches.py`, `build_bank.py`, `test_v4.py`, `test_profils.py`, `bilan_seances.py`, `duree.py`, `build_icones.py`, `zoom.py`, `pairs.py`, `autonomie.py` |
| `tests/` | Navigateur : `recette.js`, `e2e.js`, `affichage.js`, `captures.js`, `captures_pilotes.js`, `fixtures/` |
| `work/` | Scripts de travail rejouables : `work/cahier/`, `work/v4/`, outils du relevé |
| `docs/` | Rapports et preuves (`docs/v2`, `docs/v4`), audits (`docs/audits`) |

## Fichiers principaux de l'application
| Fichier | Rôle |
|---|---|
| `app/index.html` | Page unique, charge les scripts |
| `app/app.js` | Écrans, navigation (table `ESPACES`), séances, révisions R (`composerRevision`), état et sauvegarde |
| `app/logic.js` | Calculs sans écran : cartes (`reviser`), calendrier (`planifier`), série, translittération, comparaison des réponses, migrations, agenda `.ics` ; testé par `app/*.test.mjs` |
| `app/sw.js` | Service worker : hors ligne, cache `VERSION` (à changer à chaque mise à jour), cache `madina-rappel` |
| `app/style.css` | Charte MADINA, thèmes clair et sombre, taille de l'arabe |
| `app/chateaux.js`, `app/dessins.js`, `app/icones.js` | Dessins SVG originaux ; `icones.js` est généré par `scripts/build_icones.py` |

## Données sur l'appareil
- État dans `localStorage`, clé `mam_v1` (`etatVide()` dans `app/app.js`) :
  - profil, réglages, séances (tentatives, verdict) ;
  - cartes (boîte, échéance), erreurs, raisons par compétence ;
  - tests, série, séance en cours.
- Copies de secours :
  - `mam_v1_illisible` : état illisible gardé, exportable ;
  - `mam_v1_avant_import` : état d'avant une restauration.
- Sauvegarde et restauration : `exporter()` et `importer()` dans `app/app.js` (fichier JSON, rubriques contrôlées à l'import).
- `navigator.storage.persist()` est demandé.
- Migrations : `completer()` dans `app/app.js`.
  - Elle complète toute sauvegarde chargée ou importée sans rien perdre : jours d'étude, délais, cartes « acquises », séances au format 2, raisons par compétence.
  - Toute nouvelle rubrique y passe.

## Hors ligne
- `app/sw.js` met en cache les fichiers de l'appli sous `VERSION`.
- Une mise à jour est refusée si un fichier manque.
- Les anciens caches `mam-*` sont effacés.

## Quel fichier modifier pour…
| Besoin | Fichier |
|---|---|
| Une séance (texte, exercices, quiz) | `app/content/fr/seances/<id>.json`, de préférence par un script rejouable dans `work/` ; puis `build_contenu.py` et `VERSION` |
| Une règle de contrôle du contenu | `scripts/build_contenu.py` (+ un cas refusé dans `scripts/test_v4.py` ou `test_profils.py`) |
| Un calcul (cartes, calendrier, série, comparaison) | `app/logic.js` (+ test dans `app/*.test.mjs`) |
| Un écran, un parcours, une sauvegarde | `app/app.js` (+ cas dans `tests/recette.js`) |
| L'apparence | `app/style.css` (+ `node tests/affichage.js`) |
| Un dessin d'album | `app/dessins.js` (sans être vivant) |
| Le hors-ligne | `app/sw.js` |
| Le relevé des livres | `inventaire/` (+ `scripts/check_fiches.py`, `build_bank.py`) |

## Commandes
| Contrôle | Commande | Attendu |
|---|---|---|
| Contenu | `python3 -I scripts/build_contenu.py` | `problemes: aucun` |
| Défauts provoqués V4 | `python3 -I scripts/test_v4.py` | 0 échec |
| Refus par type de séance | `python3 -I scripts/test_profils.py` | 0 échec |
| Unitaires | `node --test app/*.test.mjs` | 0 échec |
| Serveur local | `(cd app && python3 -m http.server 8765)` | pour les essais suivants |
| Recette | `node tests/recette.js` (T01-T20) ; `node tests/recette.js <cas>` (V…, L…, V4…, G5revision) | tout réussi |
| Affichage | `node tests/affichage.js` (`SEANCES=` pour les albums) | 0 défaut |
| Essai complet | `node tests/e2e.js` ; `TELEPHONE="iPhone SE" node tests/e2e.js` | FIN sans erreur |
| Captures | `node tests/captures.js <dossier> [noms]` ; `IDS=… ETIQUETTE=… node tests/captures_pilotes.js` | images |
| Bilan par séance | `python3 -I scripts/bilan_seances.py` | `docs/bilan_seances.md` |

## Limites connues
- Non vérifiable dans l'environnement de Claude Code : Safari, vrais téléphones, voix arabes, lecteur d'écran, vrai changement de jour, essai à dix personnes.
- Pas d'intégration continue (GitHub Actions) : tâche MAD-003.

## Le relevé (`inventaire/`), état au 2 décembre 2026
{L(57, 64)}

## Format d'une fiche du relevé (JSON)
{L(67, 80)}

## Outils du relevé
{L(83, 87)}

## Application : fichiers, séances, formats
{L(90, 98)}
{L(113, 124)}

## Écrans, charte et moteur
{L(126, 159)}

## Fonctions construites le 6 décembre 2026
{L(171, 198)}

## Identifiants, compétences, contrôles (cahier, V4)
{L(247, 249)}
{L(253, 254)}
{L(261)}
"""

FICHIERS["CHANGELOG.md"] = f"""# CHANGELOG : historique de MADINA

Du plus récent au plus ancien. Détails et preuves dans `docs/`.

## 13 décembre 2026
- **Fusion** de la branche `ccr-ceb0d18e-now3g9` dans `main`, autorisée par le propriétaire. Avance rapide de `cd1f726` à `8d7ba8f`, sans force push. Rien n'est publié.
- **MAD-000** : organisation du dépôt selon le protocole inter-IA. Fichiers créés :
  - `AGENTS.md`, `VISION.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `TASKS.md`, `STATUS.md`, `CHANGELOG.md`, `PEDAGOGY.md`, `DECISIONS.md` ;
  - `docs/audits/` et le modèle de pull request.

  CLAUDE.md est allégé ; son contenu est réparti sans perte par `work/mad000_organiser.py`. Le code de l'appli n'a pas changé.

## 12 décembre 2026 : arbitrage et généralisation V4 (G1 à G6)
{L(269)}
- Commits : G3 lot 3 `88f31c7`, G4 et G5 `8c94fcb`, G6 `8d7ba8f`.

## 7 au 12 décembre 2026 : ordres V4
{L(257, 258)}
- Fusionné dans `main` le 13 décembre 2026.

## 6 décembre 2026 : cahier de correction et de conception (lots 0 à 6)
{L(245, 246)}
{L(250, 251)}

## 6 décembre 2026 : essai par 100 débutants simulés
{L(234, 242)}

## 2 au 6 décembre 2026
- Relevé des quatre tomes terminé (2 décembre 2026) ; application pilote construite (2 décembre 2026).
- Bilan des trois professeurs (6 décembre 2026) : module F, voyelles retirées peu à peu, six nouvelles formes d'exercice (`DECISIONS.md`, `ARCHITECTURE.md`).
- Ordres V2, lots 1 à 4 : `docs/v2/rapport_v2.md`.
"""

FICHIERS["ROADMAP.md"] = f"""# ROADMAP : étapes de MADINA

Les étapes après l'audit sont **provisoires** : Astra les cadre (en fiches de `TASKS.md`) après le retour de MAD-001.

## Fait
- Relevé des quatre tomes (2 décembre 2026).
- Application pilote, ordres V2, cahier de correction, ordres V4.
- Généralisation V4 aux 26 séances construites (12 décembre 2026).
- Fusion dans `main` (13 décembre 2026).

## Maintenant
1. MAD-001 : audit indépendant des cinq pilotes et de B-005 (Astra).
2. MAD-002 : durée de B-005 (propriétaire).
3. MAD-000 : audit de l'organisation du dépôt (Astra).

## Ensuite (provisoire, à cadrer par Astra)
1. Corriger les points de l'audit MAD-001, avec tests de non-régression.
2. Relecture par un arabophone :
   - points « à relire » ;
   - 696 pistes audio ;
   - 167 segments nouveaux (MAD-004).
3. Essai par le propriétaire des séances V4, puis essai à dix personnes (`docs/protocole_essai_10.md`, MAD-005).
4. Reprendre la généralisation : B-007 puis la suite du module B, avec le guide de `PEDAGOGY.md` (MAD-006, bloqué par MAD-001).
5. Modules C, D, E, F et les révisions R qui en dépendent.
6. Intégration continue gratuite, si le propriétaire l'accepte (MAD-003).
7. Mise à jour de la page d'essai dans Claude, puis publication : seulement sur autorisation (MAD-007).
8. Logo définitif (tampon des certificats, icône).

## Liste historique « Prochaine étape suggérée » (CLAUDE.md jusqu'au 13 décembre 2026)
{L(273, 279)}
"""

FICHIERS["STATUS.md"] = """# STATUS : état de MADINA

- Dernière mise à jour : 13 décembre 2026 (Claude Code, MAD-000).
- Version : V4 généralisée (G1 à G6) ; service worker `mam-2026-12-12-g4-1`.
- Branche active : `ccr-ceb0d18e-now3g9` (travail) ; `main` contient la V4 depuis le 13 décembre 2026.
- Dernier commit fonctionnel : `8d7ba8f` (G6 ; `main` avancé jusqu'à lui).
- Dernier commit audité : aucun (premier audit indépendant : MAD-001).

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai dans Claude non mise à jour.
- La généralisation (B-007 et la suite) attend l'audit MAD-001.

## Dernière livraison
- G1 à G6 (12 décembre 2026) ; fusion dans `main` (13 décembre 2026).
- MAD-000 : organisation du dépôt (13 décembre 2026, à auditer).

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâche active
MAD-001 : audit indépendant des cinq pilotes (A-001, A-002, A-004, B-001, B-006) et de B-005, par Astra (À AUDITER).

## Prochaines priorités
1. MAD-001 : audit (Astra).
2. MAD-002 : durée de B-005 (propriétaire).
3. MAD-000 : audit de l'organisation (Astra).

## Tests (sur `8d7ba8f`, preuves dans `docs/v4/preuves/g6_*`)
- **Réussis** :
  - contenu : aucun problème, 26 séances ;
  - défauts provoqués V4 : 37 cas conformes ; profils : 0 échec ;
  - unitaires : 61 sur 61 ; recette T01-T20 : 20 sur 20 ; 33 démonstrations nommées ;
  - affichage : 352 cas, 0 défaut ;
  - essais complets ordinateur et iPhone SE simulé (Chromium) sans erreur.
- **Échecs** : aucun.
- **Non exécutés** : Safari, vrais téléphones, voix arabes, lecteur d'écran, vrai changement de jour.
- **Validations humaines restantes** :
  - essai des séances par le propriétaire ;
  - relecture par un arabophone (696 pistes audio, 167 segments nouveaux, prononciations « à relire ») ;
  - essai à dix personnes.

## Décisions en attente
- Durée de B-005 : 53 minutes estimées (MAD-002).
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et la suite : attendre le retour de l'audit MAD-001 (décision du 13 décembre 2026).

## Documents utiles
`TASKS.md` (fiche MAD-001), `docs/v4/rapport_tests.md`, `docs/v4/tableau_seances.md`, `docs/v4/journal_decisions.md`.

## Prochain intervenant
Astra.

## Prochaine action exacte
Astra audite MAD-001, selon sa fiche dans `TASKS.md`, et dépose le rapport dans `docs/audits/MAD-001_audit_pilotes.md`.
"""


def ecrire():
    for nom, texte in FICHIERS.items():
        (RACINE / nom).write_text(texte.rstrip("\n") + "\n", encoding="utf-8")


def controler():
    """Chaque ligne non vide de l'ancien CLAUDE.md : soit reprise dans exactement un fichier, soit listée dans REMPLACEES."""
    textes = {n: t.split("\n") for n, t in FICHIERS.items()}
    defauts = []
    for i, ligne in enumerate(ANCIEN, 1):
        if not ligne.strip() or i in REMPLACEES:
            continue
        ou = [n for n, t in textes.items() if ligne in t]
        # les lignes de tableau ou de code peuvent se répéter (« |---|---| », « ``` ») : on ne vérifie que leur présence
        repetable = ligne.strip() in ("```", "|---|---|") or ANCIEN.count(ligne) > 1
        if not ou or (len(ou) > 1 and not repetable):
            defauts.append((i, ou, ligne[:80]))
    tailles = {n: len(t) for n, t in textes.items()}
    if tailles["AGENTS.md"] > 120:
        defauts.append(("AGENTS.md trop long", tailles["AGENTS.md"]))
    if tailles["STATUS.md"] > 60:
        defauts.append(("STATUS.md trop long", tailles["STATUS.md"]))
    print("tailles :", tailles)
    print("lignes reprises :", sum(1 for x in ANCIEN if x.strip()) - len(REMPLACEES), "/ remplacées :", len(REMPLACEES))
    for d in defauts:
        print("DEFAUT", d)
    return not defauts


if __name__ == "__main__":
    ok = controler()
    if not ok:
        sys.exit(1)
    ecrire()
    print("fichiers écrits :", ", ".join(FICHIERS))
