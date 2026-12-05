# active-memory handoff: Mon arabe de Médine

**Handoff #1** · 2026-12-05 · Lineage: #1 (2026-12-05): lot 1 des 5 experts, réponses 1-8 de l'utilisateur (cartes, frein, translittération au quiz, à consolider, thème), voix du téléphone, refonte complète du design « encre et lapis », contrôle par agent, essais sur téléphones simulés, correction « allāhi ».

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!").
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** application web installable (PWA) « Mon arabe de Médine », fondée sur les quatre Tomes de Médine : leçons, exercices et corrigés, quiz, répétition espacée. Sans API ni IA ; progression gardée sur l'appareil.
- **Done looks like:** l'utilisateur l'utilise sur son téléphone au quotidien et elle « marche parfaitement » ; les 395 séances du programme sont construites au fil du temps.
- **Why it matters / context:** usage personnel d'abord, publication possible ensuite. Dernière priorité exprimée : « Le plus important c'est que l'appli marche parfaitement sur téléphone ».

## 2. About the user (as relevant to this work)
- Français, ne code pas. Apprend l'arabe avec les Tomes de Médine.
- Veut avancer « sans rien oublier ni omettre » : bien plutôt que vite.
- Utilise Android et iPhone (« les 2 »).
- Inspiré par Anki pour la répétition espacée et la voix.

## 3. Style & communication
- **Language:** français, simple, sans jargon technique.
- **Tone:** sobre, clair, honnête sur ce qui n'est pas vérifié.
- **Reply length:** court ; un « point d'étape » bref à chaque étape importante d'un long travail.
- **Formatting:** titres courts, listes, tableaux si utiles ; captures d'écran envoyées (SendUserFile) pour montrer le rendu.
- **Working style:** faire le travail jusqu'au bout, le contrôler (tests, essai complet, agent de contrôle), puis commit + push, puis republier la page d'essai ; finir par ce qui n'a pas été vérifié.
- **Avoid:** jargon, émojis dans l'appli, tout ce qui « ressemble trop à de l'IA », images et métaphores dans les explications.

## 4. Hard rules (word for word)
1. Les règles complètes du projet sont dans `CLAUDE.md` à la racine du dépôt (chargé automatiquement) : elles font foi.
2. « Tout le contenu de l'application doit être **original**. Des livres, on ne reprend que les notions et les mots. »
3. « Ne jamais recopier les textes suivants : Coran, hadith, du'a, poésie ; phrases d'exemple ou textes de lecture des livres. » « Pour les versets, on ne garde que les références imprimées. »
4. « Les PDF sources ne vont jamais dans un dépôt public. »
5. « Pas d'API, pas d'IA dans l'application. »
6. « Motivation sobre : progression et série de jours, sans points ni classements. »
7. « harakat complets sur chaque lettre (fatha devant l'alif de prolongation comprise ; seules les lettres de prolongation et le lam solaire de l'article en sont dispensés) ».
8. « On n'invente jamais un mot : une entrée = un mot imprimé dans le livre. »
9. « Toutes les séances sont libres d'accès ».
10. « Rédaction : explications classiques » : pas d'images ni de métaphores ; décrire les lettres par leur corps, leurs points, leur place sur la ligne.
11. Git : ne pas créer de PR sans demande ; aucun identifiant de modèle dans les commits ; terminer chaque message de commit par :
    `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
    `Claude-Session: https://claude.ai/code/session_01Vdzv4JjeXH4Jf6xYvbXxoL`
12. Pousser sur la branche `ccr-55889c7e-1k0pz4` ET sur `main` (autorisé par l'utilisateur). Ne pas contourner l'action GitHub Pages bloquée.
13. Ne jamais partager l'adresse e-mail de l'utilisateur.
14. L'utilisateur veut « un agent qui fait du cheking avec toi » : faire relire le travail par un agent de contrôle avant de conclure.
15. Après toute modification de séance : `python3 -I scripts/build_contenu.py` (attendu « problemes: aucun »), puis changer `VERSION` dans `app/sw.js`.
16. Modifier un JSON contenant de l'arabe par un petit script Python, pas par édition texte ; lancer Python avec `-I`.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Design jaune et noir, émojis, châteaux simples | « modifie drastiquement cela, car là ça ressemble trop a de l'IA » ; « qlqch de vibrant, assez minimaliste mais structurer et grand et fluide » ; « chaque interaction ou réponses ou autre doit avoir des transitions fluides et stylisée » ; « Rien de trop extravagant mais quand même assez classe » |
| 2 | Proposait que les mots « acquis » ne soient revus que tous les 6 mois / sortent des révisions | « non les revoir bien avant le but c'est un peu dans le genre de anki d'avoir un rappel progressif » → la boîte 6 revient tous les 90 jours, aucun mot ne sort |
| 3 | Proposait de masquer la translittération au quiz dès le Tome 1 | « propose de l'enlever dans le menu des options » → réglage `translitQuiz` |
| 4 | Mode sombre automatique seulement | « le mode sombre doit être performant et classique et doit pouvoir être enlever si besoin par l'utilisateur » → thème Automatique / Clair / Sombre |
| 5 | Explications avec images et métaphores (« barque », « angle », « coupe ») | explications classiques (5 décembre 2026) |
| 6 | Séances verrouillées dans l'ordre | toutes les séances libres d'accès (5 décembre 2026) |
| 7 | Translittération « al-lahi » pour اللَّهِ | « allāhi », « lillāhi », « wallāhu » (corrigé) |
| 8 | Bouton « Maximale » débordant à 320 px dans Réglages | corrigé (téléphone d'abord) |

## 6. Decisions
| Decision | Why |
|---|---|
| 4 boutons de notation (À revoir / Difficile / Bien / Facile) | réponse « 1 quatre » |
| Rappel d'une séance limité à 20 cartes | réponse « 2 oui » |
| Frein des mots nouveaux en cas de retard | réponse « 3 oui » |
| Boîte 6 (`ACQUIS = 6`) revient tous les 90 jours ; aucun mot ne sort | réponse 4 (comme Anki) |
| Translittération au quiz = case dans Réglages → Affichage, cochée par défaut | réponse 5 |
| Mention « À consolider » sous 80 % (bilan, Cartes, Progrès) | réponse « 6 oui » |
| Thème Automatique / Clair / Sombre ; « Clair » = jamais de sombre | réponse 7 |
| Android ET iPhone | réponse « 8 les 2 » |
| Voix = synthèse vocale du téléphone (option 1, comme Anki), pas d'enregistrements | « je pense toutefois que l'option 1 est meilleure » |
| Design « encre et lapis » (voir section 8) | demande de refonte, inspiré de 3 maquettes Dribbble (A·SHE, CosmoQ, Realbioms) sans en reprendre nom ni images |
| Page d'essai : polices via Google Fonts (pas de fichiers de police téléversés) | ne pas publier de fichiers binaires tiers non relus |

## 7. Changed / rejected
- Style jaune et noir, cartes blanches → design « encre et lapis » (refonte du 5 décembre 2026).
- Émojis dans l'interface → icônes Tabler (MIT) + dessins originaux.
- Mots acquis revus tous les 6 mois / sortis des révisions → boîte 6 tous les 90 jours.
- Translittération masquée au quiz dès le Tome 1 → réglage au choix de l'utilisateur.
- « Le fond de l'appli suit le château en cours » → fond toujours ivoire (ou sombre) ; seule la teinte du niveau change (CLAUDE.md corrigé).
- ❌ Enregistrer des voix pour chaque mot (l'utilisateur préfère la voix du téléphone).
- ❌ Carte « Séance suivante » couvrant tout le château de l'Accueil → château visible en entier, carte posée sur le sol.

## 8. Data & facts (exact)
- **Programme :** 395 séances de 30 min — A 15 · B 55 · C 135 · D 130 · E 40 · R 20 (`docs/programme_54_semaines.md`).
- **Séances construites (25) :** A-001 à A-015, B-001 à B-005, R-001 à R-005.
- **Cartes :** intervalles 1, 3, 7, 14, 30, 90 jours ; plafond du jour 60 ; mots nouveaux 10 par tranche de 30 min ; Rappel 20 cartes au plus par 30 min (au moins 10). Frein (`plafondNouveaux`) : moitié au-delà d'un Rappel de retard, aucun au-delà de deux. Tests : `plafondNouveaux(10,30,20)=10`, `(…,21)=5`, `(…,41)=0`.
- **Voix :** vitesses Lente 0.6 / Posée 0.8 / Normale 1 (défaut 0.8).
- **Taille de l'arabe :** Normale 1, Grande 1.15, Très grande 1.3, Maximale 1.5 (variable CSS `--ar`).
- **Couleurs :** ivoire `#f4f1ea`, encre `#121016`, lapis `#2a3fd6`, vert `#157a52`, brique `#b3402e`, or `#c98a12`, texte secondaire `--encre-3: #625d68`, texte or `--or-texte: #8a5a00` ; sombre : fond `#0e0d11`, lapis `#8f9dff`.
- **Polices :** Instrument Serif (titres), Instrument Sans (texte), Noto Naskh Arabic (arabe), toutes SIL OFL, dans `app/fonts/`.
- **Icône de l'appli :** fond lapis `#2a3fd6`, ع ivoire tiré de Noto Naskh, arc en fer à cheval ivoire à 45 %.
- **Service worker :** `VERSION = 'mam-2026-12-05-14'`.
- **Page d'essai (artefact privé) :** « Mon arabe de Médine (essai) », slug `b0c5b985-80cd-42c1-a1a5-270a21788029`, version en ligne `1796495911-c3b8`, lien https://claude.ai/artifact/Nq4RkwGKUMgqK3HTuJiuiQ
- **Dernier commit :** `a7796c7` (« Téléphones : petits écrans, double-tap, essai sur téléphone ; « allāhi » »), poussé sur `ccr-55889c7e-1k0pz4` et `main`.
- **Versets douteux (fiqh Tome 3, références imprimées) — à faire trancher par l'utilisateur sur son mushaf :**

| # | Page PDF | Fichier / fiche | Imprimé | Usage dans le livre | Correction probable (non vérifiée) |
|---|---|---|---|---|---|
| 1 | p. 33 | `inventaire/t3_fiqh_p26_33.json`, T3-FIQH-SALAT-1 | البقرة ٢٦٨ | celui qui ne peut se tourner vers la qibla (avec التغابن ١٦) | البقرة ٢٨٦ |
| 2 | p. 43 | `inventaire/t3_fiqh_p41_47.json`, T3-FIQH-SALAT-SUNAN | الإسراء ١١ | voix haute / basse ; prière de nuit à voix moyenne | الإسراء ١١٠ |
| 3 | p. 58 | `inventaire/t3_fiqh_p53_65.json`, T3-FIQH-ZAKAT | الأنعام ١٤٤ | long verset de la zakat des cultures (p. 55 imprime ١٤١ pour un extrait) | الأنعام ١٤١ |

## 9. People, terms & names
- **People :** l'utilisateur (seul décideur). Pseudos de test utilisés dans les essais : « Yasmine », « Abdallah-Rahmane » (pas l'utilisateur).
- **Terms & nicknames :** « château » = niveau (A sable, B bois, C pierre, D or, E lumière) ; « séance » = 30 min en 6 étapes (Rappel, Objectif, Comprendre, S'entraîner, Retenir, Vérifier) ; « de moi » = voyelle/sens non imprimé ; « point d'étape » = court message d'avancement ; « l'agent de contrôle » = relecteur.
- **Names in use :** `app/app.js`, `app/logic.js`, `app/style.css`, `app/chateaux.js`, `app/icones.js`, `app/sw.js`, `app/index.html`, `app/manifest.webmanifest`, `scripts/build_contenu.py`, `scripts/build_icones.py`, `tests/e2e.js`, `app/logic.test.mjs`, réglages `translitQuiz`, `voix`, `vitesseVoix`, `mode`, `tailleAr`, `jours`.
- **Commandes :**
  - `node --test app/logic.test.mjs` (9 réussis)
  - `python3 -I scripts/build_contenu.py` → « problemes: aucun »
  - `(cd app && python3 -m http.server 8765)` puis `node tests/e2e.js` → « ERREURS CONSOLE: aucune »
  - `TELEPHONE="iPhone SE" node tests/e2e.js` (aussi « Galaxy S9+ », « Pixel 7 ») ; échec → `ECHEC.png`
  - `python3 -I scripts/build_icones.py <dossier icons/outline de Tabler>`

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Réponses 1-8 (cartes, frein, translit quiz, à consolider, thème, téléphones) | final | `app/logic.js`, `app/app.js` | testé |
| Voix du téléphone | final | Réglages → Voix | non essayée avec une vraie voix arabe |
| Design « encre et lapis » | final | `app/style.css`, `app/chateaux.js`, `app/icones.js`, icônes | contrôlé par agent, défauts corrigés |
| Essais téléphones simulés | fait | iPhone SE, Galaxy S9+, Pixel 7, iPhone 15 Pro Max | 25 séances, 0 erreur ; Chromium seulement (pas Safari) |
| Translittération du nom de Dieu | final | `ALLAH`, `LILLAH` dans `app/logic.js` | tests ajoutés |
| Page d'essai | à jour | version `1796495911-c3b8` | recréée par `construire_artefact.py` (dossier de travail temporaire, à refaire si perdu : copie de `app/` sans sw, manifeste, icônes ; @font-face retirés ; lien Google Fonts) |
| 3 versets douteux | en attente de l'utilisateur | section 8 | à noter « contrôlé sur le mushaf » dans les fiches après sa réponse |
| Lot 2 | pas commencé | CLAUDE.md | reprendre une séance commencée, semaines finies repliées, message de retour, item raté repris, jour à 3 h, quiz de 8 dont 2 de production, police WOFF2 réduite |
| Agenda `.ics` (lot 3) | pas commencé | — | |
| Tri de `banque_tout_a_revoir.json` | en cours, leçon par leçon | `inventaire/` | |

Limites connues sur les très petits écrans (320 px) : les 7 boutons des jours (37 px) et les cases du calendrier (38 px) sont sous 44 px de large ; les interrupteurs font 52×32 mais leur texte est aussi cliquable.

## 11. Next steps
1. **Next action:** recevoir de l'utilisateur les bonnes références des 3 versets (format « 1 = 286, 2 = 110, 3 = 141 ») et les inscrire dans les 3 fiches (`a_verifier` : « contrôlé sur le mushaf »), puis contrôler chaque fichier avec `python3 -I scripts/check_fiches.py inventaire/<fichier>.json`, mettre à jour CLAUDE.md, commit et push.
2. Recueillir le retour de l'utilisateur après son essai sur un vrai téléphone (Safari iPhone, Chrome Android, voix arabe) et corriger.
3. Mise en ligne pour l'installation sur l'écran d'accueil (la publication GitHub Pages est bloquée : ne pas la contourner ; en parler avec l'utilisateur).
4. Lot 2, puis construction des séances suivantes (semaines 5 et plus).

## 12. Open questions ⚠️
- Les 3 références de versets : confirmer 286 / 110 / 141 ou donner d'autres numéros.
- Comment mettre l'appli en ligne pour l'installer sur téléphone, alors que la publication GitHub Pages est bloquée ? (À discuter ; aucune décision prise.)

## 13. Re-attach checklist
- Nothing to attach. Tout est dans le dépôt (branche `ccr-55889c7e-1k0pz4` et `main`) ; `CLAUDE.md` est chargé automatiquement.

---
<sub>Audit: 13/13 sections · 16 rules · 8 corrections · 40 data points · secrets removed: none found · generated by active-memory</sub>
