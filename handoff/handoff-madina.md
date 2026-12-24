# active-memory handoff: MADINA — Mon arabe de Médine

> Mise à jour du 24 décembre 2026 (MAD-016) : `muse` est fusionnée dans `main`, le propriétaire a donné carte blanche dans `main`. Ce qui suit décrit l'état d'avant ; état présent : `STATUS.md` et `docs/audits/MAD-016_reprise.md`.

**Handoff #9** · 2026-12-24 · Lineage: #1 (2026-12-06) appli construite ; #2-#3 (2026-12-14) MAD-009, MAD-010, MAD-011 ; #4 (2026-12-14) MAD-011 livré ; #5 (2026-12-18) MAD-012 et MAD-013 ; #6 (2026-12-18) ergonomie MAD-013 ; #7 (2026-12-24) MAD-014 sur la branche `muse` (missions de correction sauf audio), À AUDITER, non fusionné ; #8 (2026-12-24) MAD-015 sur `muse` (propositions du « Document unique » sauf audio), À AUDITER ; #9 (2026-12-24) décisions du propriétaire appliquées : charge B à 8 cartes, aucune licence, intercalage P-03.

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!")
6. First reply: at most 5 lines in French covering the goal, current state and next step. MAD-013 is delivered and À AUDITER: wait for Astra's audit or the owner's instruction; when one arrives, start without asking for confirmation again, and carry it through as one project (no repeated progress messages).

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

14. (remplacé par MAD-013 : une seule voix, F, féminine) MAD-011 : une seule voix masculine neutre de fichiers intégrés préproduits, sans recours à la voix système, haut-parleur adjacent pour chaque cible pédagogique écoutable. Voir `DECISIONS.md`, `TASKS.md`.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1-9 | (relais n° 1) questions trop faciles, leçons longues, Album serré, métaphores, émojis, translittération de وَ, cours de religion, versets, relais non téléchargeable | toujours valables : voir `DECISIONS.md` et `PEDAGOGY.md` |
| 10 | MAD-010 livré en annonçant `VERSION` `mam-2026-12-14-mad010-1`, sans l'avoir changée dans `app/sw.js` : les installations existantes gardaient le micro (relevé par Astra) | changer réellement `VERSION` à chaque livraison et le prouver par le test `MAJ` |
| 11 | Point d'étape écrit avec des émojis | aucun émoji dans les réponses |
| 12 | Relais laissé à la racine, à côté d'anciens relais | « Fais le handoff dans github », puis un dossier `handoff/` avec un seul relais, l'ancien supprimé à chaque fois |
| 14 | Les sons ne sont présents que pour le pilote A-004 ; les boutons se masquent sans voix système | MAD-011 : couvrir réellement toutes les lettres et mots, puis les 26 séances et écrans existants ; fichiers intégrés exclusivement |
| 15 | Pendant MAD-011, catalogue et version du cache modifiés pendant que la recette tournait : échecs parasites (MAJ, MAD011 hors ligne 118/1 474) | ne rien changer pendant une passe de tests ; passe finale complète sur l'état stable |
| 16 | Pendant MAD-013, attentes et points d'étape répétés pendant la production des sons | « Arrête de tarder sur les tâches, exécute-les juste comme un projet et évite ainsi la perte de temps et le double travail » : mener la tâche d'un seul tenant, un seul message à la fin |
| 17 | Démos de voix en WAV 24 bits : « impossible d'ouvrir le fichier » | envoyer des MP3 d'écoute |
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
| Voix F (VoxCPM2, présentatrice) pour chaque lettre et chaque mot ; plus aucun son de phrase ; fiches de lettres à 7 positions puis tanwīn et chadda ; débit posé, jamais d'étirement | propriétaire, 17 décembre 2026 (`DECISIONS.md`, MAD-013) |
| Branche `muse` pour MAD-014 : aucune fusion dans `main`, aucune publication, aucun push forcé sans accord explicite du propriétaire | document « Missions de correction » du 24 décembre 2026 |
| MAD-014 : appliquer tout le document sauf l'audio (lot 2, 1.4, 1.5, 4.2, doublon طُلّاب) ; direction artistique 1 « Manuscrit contemporain » et révisions (a)+(b) appliquées | propriétaire, 24 décembre 2026 : « Applique ce que muse a dit sauf pour les audio » |
| MAD-015 : appliquer les propositions du « Document unique » hors audio et hors décisions réservées (P-02, P-03, P-05, P-06, P-08, P-09, P-11, P-13) | document reçu le 24 décembre 2026, règle « sauf audio » maintenue |
| Les autres décisions (charte, plan de 300 séances, révision à 4 boutons, paliers de voyelles…) | `DECISIONS.md`, inchangées |

## 7. Changed / rejected
- `mam-2026-12-14-mad010-1` (annoncé, jamais appliqué) → `mam-2026-12-14-mad010-2` → `mam-2026-12-14-mad011-2` (MAD-011 ; `mad011-1` au commit `85c32f6`).
- Test « aucune lettre nue écoutable » (MAD-009) → « lettre nue touchée = son nom » (MAD-011).
- رِيالٌ → رِيَالٌ (fiche ا, voyelle manquante).
- « Je l'ai écouté : je l'écris de mémoire » → « Masquer le modèle et écrire de mémoire » ; consignes « écoutez » → « écoutez ou lisez » (A-008, B-001, B-004, B-005).
- Enregistreur, « M'enregistrer », « Comparer avec ma voix », autoévaluation de prononciation → supprimés (MAD-010).
- Retenir « à dire » → « Se rappeler de mémoire » ; cartes `fr-ar-oral` retrouvées de mémoire (clé historique `prononciation` gardée pour les anciens profils).
- ❌ Ajouter des skills : aucun nouveau n'a été jugé utile ; le propriétaire pourrait plutôt désinstaller les modules sans rapport.
- Piper ClArTTS (voix d'homme) → voix F (MAD-013) ; sons de phrase → supprimés ; bouton ×3 → retiré ; navigation → Accueil / Alphabet / Séances / Révision / Profil.
- ❌ Ponctuation finale pour allonger les voyelles longues (essayée, sans effet constant).
- ❌ Recours à la voix de synthèse du téléphone (ancienne décision remplacée par MAD-011).
- ❌ Publication ou mise à jour de la page d'essai sans accord explicite.

## 8. Data & facts (exact)
| Élément | Valeur |
|---|---|
| Séances | 26 : A-001 à A-015, B-001 à B-006, R-001 à R-005 |
| `VERSION` du service worker | `main` : `mam-2026-12-18-mad013-2` ; `muse` : `mam-2026-12-24-mad015-3` |
| MAD-015 (`muse`) | reprise `docs/audits/MAD-015_reprise.md` ; tests `app/mad015.test.mjs`, cas recette `MAD015` |
| Commits MAD-014 (`muse`) | `404368c` patch, `9e8987f` lot 1, `754c1cd` lot 3, `d23ac61` lot 4, `0bf659c` lot 5, puis lot 6 ; reprise `docs/audits/MAD-014_reprise.md` |
| Chiffres d'état | générés par `python3 -I scripts/chiffres.py` (bloc de STATUS.md) : 21 séances + 5 R sur 300 ; 822 fichiers pour 824 cibles ; 157 douteux ; 0 validé |
| Commits MAD-013 | depuis `cb54580` (cadrage) ; interface `9c255df` (agent, fusionné) ; voir `git log` |
| Sons | 979 cibles (lettres 387, mots 592), 979 fichiers F (17 Mo, MP3 44,1 kHz 96 kb/s) ; 504 exclusions justifiées ; 89 douteux ; 0 écouté ni approuvé par un humain |
| Voix | F : VoxCPM2 (`openbmb/VoxCPM2`, révision `7936080b41163874f38610f46f438e2c0757f9fd`, Apache 2.0), clonée sur `docs/audits/MAD-013_reference.wav` (seed 6606), 30 étapes, cfg 2,0, studio −18 dBFS ; seeds 6606 à 6615 |
| `verifier` | 13 refus brève/longue sur 10 paires de lettres : L05.ii, L07.uu, L13.ii, L14.uu, L21.ii, L25.ii, L28.ii ; L13.a, L13.i, L21.i, L22.u, L24.a, L28.i |
| Tests (MAD-013, état livré) | voir `docs/audits/MAD-013_livraison.md` § 3 |
| Environnement de synthèse (hors dépôt, perdu si le conteneur est remplacé) | `/tmp/claude-0/s/352603352477/scratchpad/mad012/` : `venv`, `modele`, `whisper` |
| Page d'essai privée `muse` | https://claude.ai/artifact/A9BtBxm4G9ZvSJK46ioT9e, créée le 24 décembre 2026 sur demande (version `1798122762-b317`, commit `a8832fa`, mise à jour le 24 décembre 2026 avec accord (« je veux voir muse »)) |
| Page d'essai privée `main` | https://claude.ai/artifact/Nq4RkwGKUMgqK3HTuJiuiQ, dernière mise à jour le 14 décembre 2026 (sons Piper) ; non mise à jour depuis, faute d'autorisation |

## 9. People, terms & names
- **People :** le propriétaire ; Astra (ChatGPT, auditeur) ; Claude Code.
- **Terms :** « séance » = 30 min de l'appli ; « château » = niveau (A sable, B bois, C pierre, D or, E lumière) ; F1 = règle d'écoute jugée ; « transmission à Astra » = message au format de `AGENTS.md`.
- **Fichiers de pilotage :** `AGENTS.md`, `CLAUDE.md`, `STATUS.md`, `TASKS.md`, `DECISIONS.md`, `PEDAGOGY.md`, `ARCHITECTURE.md`, `CHANGELOG.md`, `ROADMAP.md`, `VISION.md`.
- **Relais :** `handoff/handoff-madina.md` (seul fichier du dossier).
- **MAD-011 :** diagnostic `docs/audits/MAD-011_diagnostic_audio.md` ; livraison `docs/audits/MAD-011_livraison.md` ; inventaire `MAD-011_inventaire.csv` ; couverture `MAD-011_couverture.md` ; échantillon `MAD-011_echantillon/` ; reprise `MAD-011_reprise.md` ; preuves `preuves_MAD-011/`.
- **Commandes sons :** `python3 -I scripts/sons.py inventaire | verifier --rapport | ecoute | test` ; `venv/bin/python scripts/sons.py produire --modele <VoxCPM2> --whisper <faster-whisper> --lot lettres|mots [--refaire id,…]` ; `python3 -I scripts/test_sons.py`.
- **MAD-013 :** livraison `docs/audits/MAD-013_livraison.md` ; interface `MAD-013_interface.md` ; écoute `MAD-013_ecoute.html` ; reprise `MAD-013_reprise.md`.
- **Comptes rendus :** `docs/audits/MAD-009_corrections.md`, `MAD-010_livraison.md`, `MAD-009_010_corrections.md` ; fiche de reprise `docs/audits/MAD-009_reprise.md`.
- **Tests :** `tests/recette.js` (dont `MAJ`, `ORAL_memoire`, `DIALOGUE_changement`, `B_avis`, `MAD010silence`), `tests/e2e.js`, liste complète `docs/audits/preuves_MAD-009/contre_audit2/liste_cas.txt`. Serveur local : `(cd app && python3 -m http.server 8765)`.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| MAD-015 | À AUDITER | branche `muse` | protection, journal, mémoire, export Anki, entraînement des lettres, variantes, charge B à 8 cartes (bloquant), intercalage dans « S'entraîner » |
| MAD-014 | À AUDITER | branche `muse` | missions de correction sauf audio ; rouges attendus nommés : build (2 lignes ة/ى), cas MAD011, e2e « sons indisponibles [ى, ة] » |
| MAD-013 | À AUDITER | `main` | fiches à 7 positions, navigation simplifiée ; synthèse arrêtée : le propriétaire enregistre les 822 sons (`docs/audits/MAD-013_a_enregistrer.html`) ; ergonomie revue (accueil, fiches, « à venir ») ; cache `mam-2026-12-18-mad013-ux` |
| MAD-012 | À AUDITER | `main` | étude des voix ; F choisie le 17 décembre 2026 |
| MAD-011 | À AUDITER | `main` | contre-audit d'Astra attendu (voix remplacée par MAD-013) |
| MAD-001, MAD-002 | VALIDÉ | `TASKS.md` | ne pas y toucher |
| MAD-009, MAD-010 | À AUDITER | `5bd85c7` | contre-audit d'Astra attendu |
| MAD-000 | À AUDITER | `TASKS.md` | organisation du dépôt |
| MAD-004 | BLOQUÉ | — | il faut un relecteur arabophone pour les 979 sons (`MAD-013_ecoute.html`, `sons.py valider`) |
| MAD-005, MAD-006 (B-007), MAD-007 | BLOQUÉ | — | essai à dix ; généralisation ; publication |
| MAD-003, MAD-008 | À CADRER | — | par Astra |

## 11. Next steps
0. **Propriétaire :** répondre aux questions MAD-014 (§ 12) et décider de la fusion de `muse` dans `main` ; Astra audite MAD-014.
1. **Propriétaire :** enregistrer les 17 parties (une prise par élément, 2 s de silence ; erreur : 5 s puis on répète). **Claude Code** à réception : découper, nettoyer, `sons.py importer`, contrôles, `VERSION` (plan : `docs/audits/MAD-013_reprise.md`).
2. **Astra :** audit de MAD-013 (`docs/audits/MAD-013_livraison.md`, critères C1 à C4 de `TASKS.md`) ; contre-audits MAD-011 et MAD-009/010 toujours ouverts.
3. **Claude Code :** corriger ce qu'Astra relève, d'un seul tenant (reproduire, test, passe complète, `VERSION`, relais, transmission).
4. Ne lancer aucune nouvelle séance (dont B-007), ni MAD-008, ni MAD-005 avant les validations ; aucune publication ni mise à jour de la page privée sans accord.

## 12. Open questions ⚠️
- MAD-015 : décidé le 24 déc. (charge B à 8 cartes, aucune licence, intercalage : règle choisie par Claude Code). Reste au propriétaire, après essai de la page `muse` : émojis, cap, fusion dans `main`. Ajouts arabes (B-005 féminin, tanwīn) : relecture arabophone avant toute fusion.
- MAD-014 (propriétaire) : émojis du contenu (≈ 250) ; intercalage (règle 1/5 ou règle réécrite) ; cap (usage perso ou publication, lot 7) ; lot 8 (rythme) ; direction artistique à confirmer sur vrai téléphone ; fusion de `muse`. Relecture arabophone avant fusion : formes au féminin de B-005, tanwīn des formules (A-004).
- 10 paires brève/longue de lettres et 89 sons douteux : jugement à l'oreille (MAD-004) ; si une faute est confirmée, enregistrement humain (`sons.py importer`) plutôt que nouvelles seeds.
- Page d'essai privée : mise à jour le 18 décembre 2026 (version `1797636224-e25b`) ; prochaine mise à jour seulement sur autorisation.

## 13. Re-attach checklist
- Avec Claude Code sur le dépôt : rien à joindre ; `main` pour l'état stable, `muse` pour MAD-014 (`docs/audits/MAD-014_reprise.md`). Lire `AGENTS.md`, `STATUS.md`, MAD-013 dans `TASKS.md`, puis `docs/audits/MAD-013_livraison.md`.
- [ ] Hors du dépôt (autre IA) : joindre `AGENTS.md`, `STATUS.md`, `TASKS.md` et `docs/audits/MAD-013_livraison.md`.

---
<sub>Relais n° 8 · remplace le n° 7, conservé dans l'historique Git · 13 sections</sub>
