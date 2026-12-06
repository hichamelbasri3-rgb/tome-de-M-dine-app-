# active-memory handoff: MADINA — Mon arabe de Médine

**Handoff #1** · 2026-12-06 · Lineage: #1 (2026-12-06): relevé des 4 Tomes de Médine terminé, application web MADINA construite (séances A-001 à B-006, R-001 à R-005), Album illustré (3 fiches d'essai), essai par 100 débutants simulés (compte rendu), corrections 1 à 4 du compte rendu et du contrôle, publiées (commit `fe4308e`).

## 0. Instructions for Claude (read first)

You are continuing work from a previous chat. That chat is gone; this file is the complete context and the source of truth.

1. Read this whole file before replying.
2. Follow sections 3 (Style), 4 (Hard rules) and 5 (Corrections) in every reply, for the rest of this chat. They override your defaults.
3. Use the values in section 8 exactly. Never round, re-estimate, or "correct" them.
4. Do not suggest anything listed in section 7 (Changed / rejected) again unless the user brings it up.
5. Code word: None active. If the user types /amcodeword, start every reply with the phrase they choose (default "Yes Boss!")
6. Your first reply: at most 5 lines covering the goal, the current state, and the next step (section 11). Mention any files from section 13 that were not attached. Ask the questions in section 12 if there are any. End with "Ready to continue with <next step>?" Then wait for the user's go.

## 1. Mission
- **Goal:** une application web installable (PWA), nommée **MADINA**, pour apprendre l'arabe à partir des quatre « Tomes de Médine » : leçons, exercices et corrigés, quiz, répétition espacée (cartes de révision).
- **Done looks like:** les 300 séances de 30 min du programme construites, essayées et validées par l'utilisateur, utilisables hors ligne sur Android et iPhone ; publication possible ensuite.
- **Why it matters / context:** usage personnel d'abord ; publication possible plus tard. Style neutre et classique.

## 2. About the user (as relevant to this work)
- Francophone, ne code pas. Apprend l'arabe avec cette application.
- Préfère avancer bien plutôt que vite : « sans rien oublier ni omettre ».
- Envoie souvent des captures d'écran (téléphone, parfois thème sombre) pour montrer ce qui ne va pas.
- Le code est dans le dépôt GitHub `hichamelbasri3-rgb/tome-de-M-dine-app-` ; le travail se faisait avec Claude Code dans un conteneur en ligne.

## 3. Style & communication
- **Language:** réponses en français, simple, sans jargon informatique.
- **Tone:** clair, posé, professionnel.
- **Reply length:** courte ; un court « point d'étape » à chaque étape importante d'un long travail.
- **Formatting:** listes et petits tableaux ; **aucun émoji** (ni dans les réponses ni dans l'application) ; pas de métaphores.
- **Working style:**
  - Proposer, puis laisser l'utilisateur trancher les décisions.
  - Faire relire le travail par un contrôle avant de conclure.
  - Tester avant d'annoncer « fait ».
  - Dire clairement ce qui n'a pas pu être vérifié, par exemple Safari ou un vrai iPhone.
- **Avoid:**
  - le jargon ;
  - les images et métaphores dans les leçons (« barque », « angle », « coupe ») ;
  - ce qui « fait IA » ;
  - les réponses longues.

## 4. Hard rules (word for word)
1. « Tout le contenu de l'application doit être **original**. Des livres, on ne reprend que les notions et les mots. »
2. « Ne jamais recopier : Coran, hadith, du'a, poésie ; phrases d'exemple ou textes de lecture des livres. »
3. « **Aucune référence de verset dans l'application** » (décision du 5 décembre 2026). Il ne faut ni sourate ni numéro. Le contrôle refuse les mots « verset », « sourate », آية et سورة.
4. « Les PDF sources ne vont jamais dans un dépôt public. »
5. « L'application n'enseigne que l'arabe » : grammaire, vocabulaire, lecture, expression, écriture, écoute. Les cours de fiqh, hadith, prophètes et tawhid n'y entrent pas, même en option. D'un cours de langue qui touche à la religion, on ne garde que les mots, tournures et règles.
6. « On n'invente jamais un mot : une entrée = un mot imprimé dans le livre. » Seule exception : les mots courants de `app/content/fr/hors_livre.json`, admis dans le module F seulement et marqués « hors livre ».
7. Voyelles brèves toujours écrites dans les fichiers, « harakat complets sur chaque lettre » :
   - la fatha devant l'alif de prolongation est comprise ;
   - seules les lettres de prolongation et le lam solaire de l'article en sont dispensés.
8. « Pas d'API, pas d'IA dans l'application. » La progression est enregistrée localement, sur l'appareil.
9. « Motivation sobre : progression et série de jours, sans points ni classements. »
10. « Rédaction : explications classiques » : pas d'images ni de métaphores. Décrire les lettres par leur corps, leurs points et leur place sur la ligne.
11. « Plus aucun émoji dans l'interface » : icônes Tabler (MIT) et dessins originaux.
12. Album : « 1 seule illustration (sans créature vivante) ».
13. Ne jamais divulguer l'adresse e-mail ni les données personnelles de l'utilisateur à un service extérieur.
14. Après toute modification de séance :
    - lancer `python3 -I scripts/build_contenu.py` (résultat attendu : `problemes: aucun`) ;
    - changer `VERSION` dans `app/sw.js`.
15. Modifier un JSON contenant de l'arabe avec un petit script Python, pas par édition texte. Lancer Python avec `-I`.

## 5. Corrections log
| # | Claude did | The user wanted |
|---|---|---|
| 1 | Questions dont la réponse se lisait dans l'énoncé ; exercice d'écoute affichant le mot arabe (سُوقٌ) quand il n'y a pas de voix | « des questions réellement pertinentes ». La réponse ne doit jamais se lire dans l'énoncé, la consigne ou l'indice ; les distracteurs sont plausibles et de même forme. Sans voix arabe, montrer le son en lettres latines, jamais le mot arabe |
| 2 | Leçons longues, avec digressions | « être pédagogue, structurer et concis » : 3 parties au plus ; chacune = une règle en 1-2 phrases courtes, 2-3 exemples, une vérification ; environ 600 signes pour toute la leçon |
| 3 | Fiche d'Album en bloc serré (question et réponse collées) | « une meilleure structure, sauter des lignes ». Une phrase par ligne ; une ligne vide entre deux groupes (question / réponse) ; traduction découpée pareil ; règle en points courts |
| 4 | Explications par images et métaphores (« barque »…) | Explications classiques (corps de la lettre, points, place sur la ligne) |
| 5 | Émojis dans l'interface | Aucun émoji ; icônes dessinées |
| 6 | Translittération fausse de وَ devant l'article (« wālkursiyyu ») | « wa-l-kursiyyu », « wa-l-labanu », « wa-sh-shamsu » (corrigé) |
| 7 | Cours de religion prévus dans le programme | Retirés : langue seule (5 décembre 2026) |
| 8 | Références de versets prévues dans l'appli | Aucune référence de verset dans l'application |
| 9 | Passage de relais livré seulement comme fichier dans le dossier | « Envoie-moi le handoff en document téléchargeable » : l'envoyer comme pièce jointe téléchargeable |

## 6. Decisions
| Decision | Why |
|---|---|
| Nom « MADINA » (مَدِينَة) en grand, « Mon arabe de Médine » dessous ; nom court MADINA | choix de l'utilisateur, 6 décembre 2026 |
| Police arabe Noto Naskh Arabic, intégrée (SIL OFL) ; Manrope (titres), Inter (interface) | charte MADINA |
| Plan : 300 séances de 30 min (A 15, B 55, C 80, D 60, E 40, F 30, R 20) | langue seule + module F « Vers le B2 » |
| Structure d'une séance en 6 étapes : Rappel 5 min, Objectif 1, Comprendre 8, S'entraîner 10, Retenir 2, Vérifier 4 (quiz 80 %) | validée le 5 décembre 2026 |
| 5 questions fréquentes par séance, en fin d'étape Comprendre | demande du 5 décembre 2026 |
| Révision à 4 boutons : À revoir / Difficile / Bien / Facile ; boîtes 1, 3, 7, 14, 30, 90 j ; aucun mot ne sort des révisions | confirmé le 5 décembre 2026 |
| Toutes les séances sont libres d'accès | demande du 5 décembre 2026 |
| Voix = voix de synthèse du téléphone ; tout texte arabe se lit en le touchant | comme Anki |
| Voyelles retirées peu à peu à l'affichage seulement : paliers A 0, B 0, C 1, D 2, E 3, F 3 | décision du 6 décembre 2026 |
| 12 mots à apprendre au plus par séance ; les autres vont dans `glossaire` | décision du 6 décembre 2026 |
| Album : une fiche par séance (dessin MADINA original sans être vivant, texte ≤ 30 mots aux mots touchables, traduction et règle repliées), onglet « Album » | demande du 6 décembre 2026 ; l'utilisateur a choisi « Dessins MADINA » et « 3 fiches d'essai » (A-002, B-001, B-006) |
| Rappels par l'agenda du téléphone (.ics ou Google Agenda) | un iPhone n'envoie pas de notification à heure fixe sans serveur |
| Certificat par château (A à E), PDF A4, mention « sans valeur de diplôme » | lot 1 |
| Ordre d'affichage : arabe, puis translittération, puis traduction (inversable) | paramètres validés le 2 décembre 2026 |
| Corrections 1 à 4 du compte rendu des 100 débutants : révision vide sautée, 8 erreurs de contenu et translittération, affichage, reprise d'une séance commencée | « Oui fais les corrections » (6 décembre 2026) |
| Une séance quittée se reprend au début de l'étape atteinte (`etat.enCours`) ; « Reprendre à l'étape … » ou « Recommencer depuis le début » | correction n° 4 approuvée |
| Rappel de sauvegarde au plus un jour par semaine (`etat.rappelExport`) | correction n° 3 approuvée |

## 7. Changed / rejected
- Programme de 395 séances avec religion → 270 (langue seule) → 300 (avec le module F, 6 décembre 2026).
- Design « encre et lapis » (5 décembre 2026) → charte MADINA (6 décembre 2026).
- Nom « Mon arabe de Médine » seul → « MADINA » + sous-titre.
- Fiche d'Album en bloc → ligne par ligne, groupes séparés.
- Translittération toujours visible dans les séances d'écriture → cachée avant la réponse.
- Séance quittée = tout perdu → reprise au début de l'étape atteinte.
- Accueil qui propose toujours la première séance non faite → saute les révisions « vides » (sources pas encore construites).
- Translittération « hali ad-darsu » → « hali d-darsu » (le a de l'article tombe après un mot).
- ❌ Points, classements (choix : motivation sobre).
- ❌ Cours de religion, même en option.
- ❌ Références de versets dans l'application.
- ❌ Images ou photos d'êtres vivants dans l'Album.
- ❌ Publication sur GitHub Pages par un détour (bloquée : ne pas la contourner).

## 8. Data & facts (exact)
- **Relevé** (`inventaire/`) :
  - 172 fichiers, 359 fiches, plus `echantillon.json` (4 fiches) ;
  - `banque_tout.json` : 11 568 mots voyellés uniques (T1 1 990 · T2 5 242 · T3 3 446 · T4 890) ;
  - `banque_tout_a_revoir.json` : 690 groupes « même mot, voyelles différentes » et 212 cas « catégories différentes ».
- **Séances construites (26)** :
  - A-001 à A-015 : alphabet, leçons d'écriture T1 L1-L16 ;
  - B-001 à B-006 ;
  - R-001 à R-005 (séances 71-75, révisions du tome 1 et test de fin de château).
- **B-006** (séance 21) :
  - grammaire T1 L3, 1re partie : l'article الْـ, مُبْتَدَأ / خَبَر, 12 adjectifs ;
  - titre_ar الْقَمِيصُ جَدِيدٌ.
- **Album, 3 fiches d'essai** :
  - A-002 « Au marché » (dessin `marche`) : بَابٌ / سُوقٌ / تِينٌ ;
  - B-001 « Dans la maison » (dessin `maison`) : مَا هَٰذَا؟ / هَٰذَا مِفْتَاحٌ. (puis كُرْسِيٌّ, سَرِيرٌ) ;
  - B-006 « Le repas » (dessin `piece`) : السَّرِيرُ جَدِيدٌ / وَالْكُرْسِيُّ صَغِيرٌ. // الْمَكْتَبُ كَبِيرٌ. // الْخُبْزُ حَارٌّ / وَاللَّبَنُ بَارِدٌ.
- **Couleurs de la charte** :
  - ivoire `#f8f7f2` (fond) ;
  - vert pétrole `#102d32` (texte, boutons) ;
  - émeraude `#246b61` (action, progression) ;
  - or mat `#c5a36a` (distinction, certificats) ;
  - vert `#1f7a55` (juste) ;
  - brique `#b3402e` (faux) ;
  - sombre : fond `#0b1f23`, cartes `#102d32`.
- **Forme** : cartes 16 px de rayon, boutons 12 px, zones à toucher ≥ 44 px.
- **Cartes** : plafond de 60 par jour, 10 mots nouveaux par jour, Rappel de 20 cartes au plus par tranche de 30 min.
- **Rythme** : 60 semaines à 5 jours × 30 min (54 semaines sans le module F).
- **Dernier état publié** :
  - commit `fe4308e` (« Corrections du contrôle : translittération… »), sur les branches `ccr-0441fc62-gwkyx3` et `main` ;
  - version du service worker `mam-2026-12-06-13` ;
  - tests unitaires : 14/14 ; contrôle `build_contenu.py` : « problemes: aucun » ;
  - essais complets des 26 séances réussis sur ordinateur, iPhone SE et Pixel 7 (imités dans Chromium), reprise de séance comprise ;
  - page d'essai : version `1796578906-b5b0`.
- **Essai par 100 débutants simulés** (`docs/test_100_debutants.md`) :
  - 100 personnes inventées, 21 appareils, du 7 décembre 2026 au 4 janvier 2027 (dates imitées) ;
  - 763 séances ouvertes, 737 finies ;
  - durées estimées : grammaire 33 min, lecture B-004 41 min, expression B-005 50 min, écriture 18 min (prévu : 30 min) ;
  - 51 personnes sans voix arabe sur l'appareil : première plainte (avis simulé).
- **Page d'essai** (artefact privé Claude « Mon arabe de Médine (essai) ») : https://claude.ai/artifact/Nq4RkwGKUMgqK3HTuJiuiQ

## 9. People, terms & names
- **Crédits à afficher** :
  - Université islamique de Médine (doyennat de la recherche scientifique, 1422 H / 2002) ;
  - introductions : Dr V. 'Abdur-Raheem (ف. عبد الرحيم, 1414 H), 'Ali ibn Muhammad Ibrahim Mujahid et Muhammad ibn 'Abd al-Majid Namankani, Nizar al-Mubayyid (1408 H) ;
  - grammaire T3 : Dr V. 'Abdur-Raheem via Fatwa-Online ;
  - mise en page des PDF : Abou Soulayman Muhammad 'Abd al-'Azim ibn Bikr al-Amriki ;
  - avertissement : « Application indépendante, non affiliée à l'Université islamique de Médine. Les textes et exercices sont originaux. »
- **Termes** :
  - « relevé » = inventaire des mots et notions des livres ;
  - « fiche » = une leçon du livre dans `inventaire/` ;
  - « séance » = 30 min de l'application ;
  - « château » = un niveau : A sable, B bois, C pierre, D or, E lumière ;
  - « de moi » = voyelle, sens ou réponse non imprimés dans le livre ;
  - « Tome 4 » = « troisième partie » / « niveau 4 ».
- **Fichiers clés** :
  - `CLAUDE.md` (toutes les règles) ;
  - `app/` : `index.html`, `app.js`, `logic.js`, `style.css`, `sw.js`, `dessins.js`, `chateaux.js`, `icones.js` ;
  - `app/content/fr/seances/<id>.json` ;
  - `scripts/build_contenu.py` (contrôle) ;
  - `tests/e2e.js` ;
  - `docs/programme_54_semaines.md`, `docs/proposition_parametres.md`, `docs/bilan_pedagogique.md`.
- **Format d'un album** :
  - `"album": {"titre", "dessin", "ar", "fr", "regle"}` ;
  - dans `ar` et `fr` : `\n` = une ligne, `\n\n` = un groupe, avec le même nombre de lignes dans les deux ;
  - dans `regle` : un point par ligne.

## 10. Work state
| Item | Status | Version / location | Notes |
|---|---|---|---|
| Relevé des 4 tomes | final | `inventaire/` | tri de `banque_tout_a_revoir.json` en cours, leçon par leçon |
| Séances A-001 à B-006, R-001 à R-005 | construites, en attente de l'essai par l'utilisateur | `app/content/fr/seances/` | B-006 : comparer ses phrases courtes aux pages 11-17 du PDF |
| Album (3 fiches d'essai) | en attente de l'avis de l'utilisateur sur la mise en page ligne par ligne | `app/dessins.js`, champ `album` | si validé : 18 autres fiches (A-001 à B-005, hors R et hors les 3 faites) |
| B-007 | pas commencée | — | T1 L3, 2e partie : lettres solaires et lunaires, adjectifs ثَقِيلٌ, خَفِيفٌ, جَمِيلٌ, طَوِيلٌ, قَصِيرٌ, قَرِيبٌ, بَعِيدٌ |
| Essai par 100 grands débutants simulés | fait | `docs/test_100_debutants.md` | corrections 1 à 4 faites et publiées ; restent : séances du module B trop longues (choix de l'utilisateur), alléger A-001 et A-003, petit alif de هَٰذَا dès B-001, taille du français réglable |
| Reprise d'une séance commencée | fait | `app/app.js` (`etat.enCours`) | — |
| Lot 2 | à faire | — | semaines finies repliées ; item raté repris en fin d'étape ; jour qui change à 3 h ; quiz de 8 questions dont 2 de production ; police WOFF2 réduite |
| Logo | à venir | — | dessin d'attente : arc or et ع ivoire sur fond pétrole |

## 11. Next steps
1. **Next action:** demander à l'utilisateur s'il faut **raccourcir** les séances trop longues du module B (B-001, B-004, B-005, B-006 ; recommandé, le programme garde 300 séances) ou les **couper en deux**, puis le faire.
2. Lui demander s'il veut aussi alléger A-001 et A-003 (signes pas encore vus) et expliquer le petit alif de هَٰذَا dès B-001.
3. Recueillir l'avis de l'utilisateur sur la mise en page ligne par ligne des fiches d'Album ; si elle convient, faire les 18 autres fiches sur ce modèle.
4. Construire B-007 en suivant le guide :
   - leçon concise ;
   - questions pertinentes ;
   - au moins un `tri`, un `erreur` et un `ecrire` ;
   - au quiz, 2 questions de production ;
   - une fiche d'album.

## 12. Open questions ⚠️
- Séances du module B trop longues (33 à 50 min estimées) : les raccourcir (recommandé) ou les couper en deux ?
- Alléger A-001 et A-003, et expliquer le petit alif de هَٰذَا dès B-001 : oui ou non ?
- La mise en page ligne par ligne des fiches d'Album convient-elle ? (oui → 18 fiches à faire / non → quoi changer)
- Les phrases courtes de B-006 ressemblent-elles trop à celles du livre (pages 11-17 du PDF) ? Seul l'utilisateur peut comparer avec son PDF.

## 13. Re-attach checklist
- [ ] `CLAUDE.md` du dépôt : toutes les règles détaillées du projet (formats de séance, contrôle, charte).
- [ ] `docs/test_100_debutants.md` : le compte rendu de l'essai par 100 débutants (constats, bugs, recommandations).
- [ ] Captures d'écran récentes du téléphone, s'il y a un point à corriger.
- Note : ChatGPT n'a pas accès au dépôt ni aux outils de test ; les fichiers de séance (`app/content/fr/seances/*.json`) sont à joindre si on lui demande d'en écrire ou d'en corriger.

---
<sub>Audit: 13/13 sections · 15 rules · 9 corrections · 38 data points · secrets removed: none found · generated by active-memory</sub>
