# active-memory handoff: MADINA — Mon arabe de Médine

**Handoff #4** · 2026-12-14 · Lineage: #1 (2026-12-06): relevé des 4 Tomes, appli MADINA construite (26 séances), Album d'essai, essai par 100 débutants simulés, corrections 1 à 4 publiées (`fe4308e`) ; #2 (2026-12-14): MAD-009 corrections A à E (`9de4849`), MAD-010 sans parole ni micro (`dcc118c`), corrections des points 1 à 4 du contre-audit d'Astra (`5bd85c7`), tout dans `main`, à auditer par Astra ; #3 (2026-12-14) : diagnostic Astra sur `de52398`, décision propriétaire audio intégré exclusif, MAD-011 P0 PRÊT ; #4 (2026-12-14) : MAD-011 livré par Claude Code (1 474 sons intégrés, lecteur exclusif, contrôle de couverture), À AUDITER par Astra.

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!")
6. First reply: at most 5 lines in French covering the goal, current state and next step. MAD-011 is delivered and À AUDITER: wait for Astra's counter-audit or the owner's instruction; when one arrives, start without asking for confirmation again. Ask only for a necessary decision (timbre, publication) when it becomes relevant.

## 1. Mission
- **Goal:** MADINA, application web installable (PWA) hors ligne pour apprendre l'arabe à partir des notions et du vocabulaire des quatre « Tomes de Médine » : leçons, exercices corrigés, quiz, répétition espacée.
- **Done looks like:** les 300 séances de 30 min construites, auditées par Astra et validées par le propriétaire, utilisables hors ligne sur Android et iPhone. La priorité actuelle va à la pédagogie et à l'audio avant toute nouvelle leçon.
- **Why it matters / context:** usage personnel d'abord ; publication possible plus tard, et seulement sur autorisation explicite.

## 2. About the user (as relevant to this work)
- Francophone, propriétaire du projet, ne code pas. Il apprend l'arabe avec l'appli.
- Il pilote deux IA : **Claude Code** (développement, tests, commits) et **Astra** (ChatGPT : cadrage des tâches, audits et contre-audits).
- Il relance par des commandes courtes : « MADINA — Synchronise main, lis AGENTS.md puis STATUS.md… », « Reprends ».
- Dépôt : `hichamelbasri3-rgb/tome-de-M-dine-app-`. Le travail se fait avec Claude Code dans un conteneur en ligne. Le dépôt est la mémoire commune.
- Il veut que le travail soit fait à la lettre et en entier, « sans rien oublier ni omettre ».

## 3. Style & communication
- **Language:** réponses en français, simples, sans jargon informatique.
- **Tone:** clair, posé, professionnel ; honnête sur les erreurs.
- **Reply length:** courte ; le détail est dans le dépôt. Un court point d'étape pendant les longs travaux.
- **Formatting:** listes et petits tableaux ; **aucun émoji**, ni dans les réponses ni dans l'appli ; pas de métaphores.
- **Working style:**
  - Proposer, puis laisser le propriétaire trancher.
  - Tester avant d'annoncer « fait ». Dire ce qui n'a pas pu être vérifié (Safari, vrai téléphone, lecteur d'écran, vraie voix).
  - Finir chaque réponse de travail par une ou deux lignes : ce qui n'a pas été vérifié et le risque à connaître (mode ponytail).
- **Skills (demande du 14 décembre 2026) :**
  - « utilise seulement ceux qui sont pertinents et utilise les bien » ;
  - toujours actifs : **ponytail** (le moins de code possible, mais complet) et **unslop** (textes sans tics de machine, principes appliqués au français) ;
  - selon la tâche : `education-agent-skills` (séances), `dualkit` (arabe et français, écriture de droite à gauche), `vectorlab-ux-skills` (relecture d'écran), `superpowers` (vérification, recherche de panne) ;
  - ne pas utiliser les autres.
- **Avoid:** le jargon, les réponses longues, ce qui « fait IA », les émojis, les invitations à parler dans l'appli.

## 4. Hard rules (word for word)
1. « Au début de chaque intervention, lire d'abord `AGENTS.md` (protocole permanent de collaboration), puis suivre son ordre de lecture : `STATUS.md`, la tâche dans `TASKS.md`, les diffs utiles, les seuls fichiers nécessaires. » (`CLAUDE.md`)
2. « Travailler et pousser directement dans `main` (décision du 13 décembre 2026). » « jamais de force push ».
3. « Ne rien publier (page d'essai dans Claude comprise) sans autorisation explicite du propriétaire. »
4. Aucune nouvelle leçon, dépense ou publication. Le propriétaire autorise explicitement l'extension audio MAD-011 aux 26 séances existantes, pas la généralisation des leçons.
5. Avant de passer une tâche « À AUDITER » :
   - contrôles et tests de `ARCHITECTURE.md` tous verts, ou échecs écrits tels quels ;
   - changer `VERSION` dans `app/sw.js` après toute modification de séance ou de code ;
   - mettre à jour la fiche `TASKS.md`, `STATUS.md` (60 lignes au plus), `CHANGELOG.md`, et `ETAT` dans `scripts/bilan_seances.py` pour une séance ;
   - commit `MAD-xxx : …`, push sur `main`, puis message de transmission à Astra (format de `AGENTS.md`).
6. Reproduire chaque anomalie avant correction, ajouter un test de non-régression, vérifier la version finale.
7. « Ultra-économie de jetons » (`CLAUDE.md`) :
   - lire le strict nécessaire (recherche ciblée) ;
   - sorties de tests dans des fichiers, n'afficher que le bilan ;
   - fiche de reprise tenue à jour (pour MAD-011 : `docs/audits/MAD-011_reprise.md`, si nécessaire) ;
   - utiliser ruflo (décision du 15 décembre 2026 ; remplace « pas de sous-agent ») ;
   - messages courts au propriétaire.
8. « Tout le contenu de l'application doit être **original**. Des livres, on ne reprend que les notions et les mots. » Ne jamais recopier Coran, hadith, du'a, poésie, ni les phrases d'exemple des livres.
9. « **Aucune référence de verset dans l'application**. » « Les PDF sources ne vont jamais dans un dépôt public. »
10. MAD-010 (décision du 14 décembre 2026) : l'élève écoute l'arabe et répond en silence. Ni micro, ni enregistrement, ni invitation à parler ; écoute et modèles audio gardés.
11. Modifier un JSON contenant de l'arabe par un petit script Python lancé avec `-I`, de préférence rejouable dans `work/`.
12. Ne jamais divulguer l'adresse e-mail ni les données personnelles du propriétaire à un service extérieur.
13. « Créer un dossier handoff dans github que tu updatera. Chaque fois que tu le fais en supprimant l'ancien et en refaisant le nouveau » : un seul relais, `handoff/handoff-madina.md`, remplacé à chaque fois, puis commit et push dans `main` (règle aussi dans `CLAUDE.md`).

15. Fiches de contexte (consigne du propriétaire, 14 décembre 2026) : lire `contexte/INDEX.md` puis les seules fiches utiles ; à chaque étape, mettre à jour les fiches des catégories touchées, dans le même commit. La consigne « au-delà de 70 % de la fenêtre de contexte » a été perdue lors d'un résumé : la faire reformuler par le propriétaire.

14. MAD-011 : une seule voix masculine neutre de fichiers intégrés préproduits, sans recours à la voix système, haut-parleur adjacent pour chaque cible pédagogique écoutable. Voir `DECISIONS.md`, `TASKS.md`.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1-9 | (relais n° 1) questions trop faciles, leçons longues, Album serré, métaphores, émojis, translittération de وَ, cours de religion, versets, relais non téléchargeable | toujours valables : voir `DECISIONS.md` et `PEDAGOGY.md` |
| 10 | MAD-010 livré en annonçant `VERSION` `mam-2026-12-14-mad010-1`, sans l'avoir changée dans `app/sw.js` : les installations existantes gardaient le micro (relevé par Astra) | changer réellement `VERSION` à chaque livraison et le prouver par le test `MAJ` |
| 11 | Point d'étape écrit avec des émojis | aucun émoji dans les réponses |
| 12 | Relais laissé à la racine, à côté d'anciens relais | « Fais le handoff dans github », puis un dossier `handoff/` avec un seul relais, l'ancien supprimé à chaque fois |
| 14 | Les sons ne sont présents que pour le pilote A-004 ; les boutons se masquent sans voix système | MAD-011 : couvrir réellement toutes les lettres et mots, puis les 26 séances et écrans existants ; fichiers intégrés exclusivement |
| 15 | Pendant MAD-011, catalogue et version du cache modifiés pendant que la recette tournait : échecs parasites (MAJ, MAD011 hors ligne 118/1 474) | ne rien changer pendant une passe de tests ; passe finale complète sur l'état stable |
| 13 | Script de travail `work/v4/mad010_silence.py` glissé par erreur dans le commit MAD-009 (retiré avant le push) | un commit par tâche, contenu vérifié avant le push |

## 6. Decisions
| Decision | Why |
|---|---|
| Travail direct dans `main` ; Astra audite, Claude Code corrige | décision du 13 décembre 2026 (`AGENTS.md`) |
| Parcours sans parole ni micro (MAD-010) ; exercices de forme `oral` : écouter ou lire le modèle, « Masquer le modèle et écrire de mémoire », écrire, comparer, s'autoévaluer sans crédit | décision du 14 décembre 2026 et contre-audit |
| Une écoute ne compte que si le son est allé au bout avant la réponse ; décision figée au premier envoi (F1) | MAD-001, validé |
| B-005 en deux jours (≈ 23 puis 30 min) | MAD-002, validé |
| 29 modèles sonores A-004 (synthèse ClArTTS, un locuteur homme), « provisoires » jusqu'à l'écoute d'un arabophone | MAD-009 et MAD-004 |
| Audio intégré exclusif, masculin neutre, aucun repli sur la voix système ; contrôle de couverture avant chaque livraison | propriétaire, MAD-011 |
| Lettre seule ou liste de lettres : on entend leur nom ; mot coupé par la tatouil : le mot entier ; jamais de consonne nue | fiche MAD-011 (formes nues) ; `aJouer` (app.js) = `jouable` (sons.py) |
| Fichiers du service worker téléchargés à neuf à l'installation (`cache: 'reload'`) | sinon le cache du navigateur redonne l'ancien code |
| Les autres décisions (charte, plan de 300 séances, révision à 4 boutons, paliers de voyelles…) | `DECISIONS.md`, inchangées |

## 7. Changed / rejected
- `mam-2026-12-14-mad010-1` (annoncé, jamais appliqué) → `mam-2026-12-14-mad010-2` → `mam-2026-12-14-mad011-2` (MAD-011 ; `mad011-1` au commit `85c32f6`).
- Test « aucune lettre nue écoutable » (MAD-009) → « lettre nue touchée = son nom » (MAD-011).
- رِيالٌ → رِيَالٌ (fiche ا, voyelle manquante).
- « Je l'ai écouté : je l'écris de mémoire » → « Masquer le modèle et écrire de mémoire » ; consignes « écoutez » → « écoutez ou lisez » (A-008, B-001, B-004, B-005).
- Enregistreur, « M'enregistrer », « Comparer avec ma voix », autoévaluation de prononciation → supprimés (MAD-010).
- Retenir « à dire » → « Se rappeler de mémoire » ; cartes `fr-ar-oral` retrouvées de mémoire (clé historique `prononciation` gardée pour les anciens profils).
- ❌ Ajouter des skills : aucun nouveau n'a été jugé utile ; le propriétaire pourrait plutôt désinstaller les modules sans rapport.
- ❌ Recours à la voix de synthèse du téléphone (ancienne décision remplacée par MAD-011).
- ❌ Publication ou mise à jour de la page d'essai sans accord explicite.

## 8. Data & facts (exact)
| Élément | Valeur |
|---|---|
| Séances | 26 : A-001 à A-015, B-001 à B-006, R-001 à R-005 |
| `VERSION` du service worker | `mam-2026-12-14-mad011-2` |
| Commits MAD-011 | `aebb31b` (inventaire, échantillon), `0b79fd0` (1 363 sons), `85c32f6` (lecteur exclusif), `59752d2` (mots des fiches, ذَ, رِيَالٌ), `3f99b05` (contrôles, cache, tests, documents), puis clôture |
| Commits antérieurs | `9de4849` (MAD-009 A à E), `dcc118c` (MAD-010), `e115ae8` (contre-audit d'Astra), `5bd85c7` (corrections 1 à 4) |
| Sons | 1 474 cibles, 1 474 fichiers (17 Mo, 22,05 kHz, 48 kb/s ; 29 anciens de MAD-009 gardés) ; 61 exclusions justifiées ; 0 écouté ni approuvé par un humain |
| Voix | Piper `ar_JO-clartts-medium`, sha256 `51b34b7b88800a6c76ec6e7ea9a6f968b7c8a76803ca7cf4410b0fc801bc8a09`, `length_scale` 1,15 ; brève 0,15 s, longue 0,34 s sur les syllabes isolées ; modèle à retélécharger hors dépôt pour `fabriquer` |
| Tests (MAD-011, état livré) | voir `docs/audits/MAD-011_livraison.md` § 4 |
| Tests (version `5bd85c7`) | unitaires 76/76 ; recette T01-T20 20/20 ; 53/53 cas nommés ; contenu « problemes: aucun » ; essais complets ordinateur et iPhone SE simulé : 26 séances, 0 appel au micro, 0 erreur console |
| MAD-010 | 37 textes changés dans 13 séances, puis 7 consignes « écoutez ou lisez » |
| Page d'essai privée | https://claude.ai/artifact/Nq4RkwGKUMgqK3HTuJiuiQ, mise à jour le 14 décembre 2026 sur `22b6d9c` (version `1797285303-62f8`), avec les 1 474 sons regroupés (`work/page_essai/construire.py`) ; privée |

## 9. People, terms & names
- **People :** le propriétaire ; Astra (ChatGPT, auditeur) ; Claude Code.
- **Terms :** « séance » = 30 min de l'appli ; « château » = niveau (A sable, B bois, C pierre, D or, E lumière) ; F1 = règle d'écoute jugée ; « transmission à Astra » = message au format de `AGENTS.md`.
- **Fichiers de pilotage :** `AGENTS.md`, `CLAUDE.md`, `STATUS.md`, `TASKS.md`, `DECISIONS.md`, `PEDAGOGY.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, `ROADMAP.md`, `VISION.md`.
- **Relais :** `handoff/handoff-madina.md` (seul fichier du dossier).
- **MAD-011 :** diagnostic `docs/audits/MAD-011_diagnostic_audio.md` ; livraison `docs/audits/MAD-011_livraison.md` ; inventaire `MAD-011_inventaire.csv` ; couverture `MAD-011_couverture.md` ; échantillon `MAD-011_echantillon/` ; reprise `MAD-011_reprise.md` ; preuves `preuves_MAD-011/`.
- **Commandes sons :** `python3 -I scripts/sons.py inventaire | fabriquer --modele <onnx> [--refaire id,…] | verifier --rapport | test` ; `python3 -I scripts/test_sons.py`.
- **Comptes rendus :** `docs/audits/MAD-009_corrections.md`, `MAD-010_livraison.md`, `MAD-009_010_corrections.md` ; fiche de reprise `docs/audits/MAD-009_reprise.md`.
- **Tests :** `tests/recette.js` (dont `MAJ`, `ORAL_memoire`, `DIALOGUE_changement`, `B_avis`, `MAD010silence`), `tests/e2e.js`, liste complète `docs/audits/preuves_MAD-009/contre_audit2/liste_cas.txt`. Serveur local : `(cd app && python3 -m http.server 8765)`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| MAD-012 | À AUDITER | `main` | six voix VoxCPM2 (`docs/audits/MAD-012_livraison.md`) ; E (homme) et F (femme) « studio » du 16 décembre ; F jugée bien ; essai F alphabet + 22 mots dans `MAD-012_voix/essai_F/` ; propriétaire décide s'il poursuit avec F |
| MAD-011 | À AUDITER | `main` | Astra contre-audite ; voix Piper rejetée par le propriétaire (MAD-012) |
| MAD-001, MAD-002 | VALIDÉ | `TASKS.md` | ne pas y toucher |
| MAD-009, MAD-010 | À AUDITER | `5bd85c7` | contre-audit d'Astra attendu |
| MAD-000 | À AUDITER | `TASKS.md` | organisation du dépôt |
| MAD-004 | BLOQUÉ | — | il faut un relecteur arabophone pour les 1 474 sons (`sons.py valider`) |
| MAD-005, MAD-006 (B-007), MAD-007 | BLOQUÉ | — | essai à dix ; généralisation ; publication |
| MAD-003, MAD-008 | À CADRER | — | par Astra |

## 11. Next steps
1. **Next action (Astra) :** contre-audit de MAD-011 à partir de `docs/audits/MAD-011_livraison.md` (critères C1 à C6 de `TASKS.md`) ; contre-audit MAD-009/010 toujours ouvert.
2. **Claude Code :** attendre le contre-audit ; corriger ce qu'Astra relève (reproduire, test de non-régression, passe complète, `VERSION`, relais, transmission). Ne pas changer la voix sans accord.
3. Propriétaire : écouter les voix MAD-012 (`docs/audits/MAD-012_voix/demo_voix_*.wav`, `comparer.html`) et choisir ; essai sur son téléphone (Safari, iPhone, Android non testés).
4. Ne lancer aucune nouvelle séance (dont B-007), ni MAD-008, ni essai MAD-005 avant les validations prévues ; aucune publication ni actualisation de la page privée sans accord.

## 12. Open questions ⚠️
- Page d'essai privée : mise à jour faite le 14 décembre 2026 à la demande du propriétaire ; retour de son test sur téléphone attendu. Toute nouvelle mise à jour : nouvel accord. Timbre Piper rejeté ; choix entre les voix MAD-012 attendu. Prononciations : à écouter par un arabophone (MAD-004).
- Questions du relais n° 1 (séances du module B trop longues, A-001 et A-003, 18 fiches d'Album, B-006 comparée au PDF) : leur suite est à vérifier dans `DECISIONS.md` et `TASKS.md` ; ce relais ne le sait pas.

## 13. Re-attach checklist
- Avec Claude Code sur le dépôt : rien à joindre, tout est dans `main`. Lire `AGENTS.md`, `STATUS.md`, MAD-011 dans `TASKS.md`, puis `docs/audits/MAD-011_livraison.md`.
- [ ] Hors du dépôt (autre IA) : joindre `AGENTS.md`, `STATUS.md`, `TASKS.md` et `docs/audits/MAD-011_livraison.md`.

---
<sub>Relais n° 4 · remplace le n° 3, conservé dans l'historique Git · 13 sections</sub>
