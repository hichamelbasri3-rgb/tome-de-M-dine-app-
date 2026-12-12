# Projet : application d'arabe sur les « Tomes de Médine »

## Qui, quoi
- L'utilisateur est français et ne code pas. Réponds en français, simplement, sans jargon.
- Il aime avancer bien plutôt que vite : « sans rien oublier ni omettre ».
- Pendant un long travail, envoie un court « point d'étape » à chaque étape importante.
- Objectif : une application web installable (PWA) fondée sur les quatre Tomes de Médine, avec :
  - leçons, exercices et corrigés ;
  - quiz ;
  - répétition espacée (cartes de révision).
- Pas d'API, pas d'IA dans l'application.
- Le contenu est séparé du code ; la progression est enregistrée localement, sur l'appareil.
- Usage personnel d'abord, publication possible ensuite. Style neutre et classique.

## Règle de droit d'auteur (impérative)
- Tout le contenu de l'application doit être **original**. Des livres, on ne reprend que les notions et les mots.
- Ne jamais recopier les textes suivants :
  - Coran, hadith, du'a, poésie ;
  - phrases d'exemple ou textes de lecture des livres.
- Pour les versets, on ne garde que les références imprimées, et seulement dans le relevé (`inventaire/`).
- **Aucune référence de verset dans l'application** (décision du 5 décembre 2026) : ni sourate ni numéro dans les séances. `scripts/build_contenu.py` refuse les mots « verset », « sourate », آية et سورة (séances et `alphabet.json`). A-013 garde son renvoi au mushaf pour la Fātiḥa, sans texte ni numéro.
- Les PDF sources ne vont jamais dans un dépôt public.

## Décisions déjà prises
- Voyelles brèves toujours **écrites dans les fichiers**, avec **harakat complets sur chaque lettre** (à l'affichage, elles sont retirées peu à peu à partir du Tome 2 : voir « Décisions du 6 décembre 2026 ») (fatha devant l'alif de prolongation comprise ; seules les lettres de prolongation et le lam solaire de l'article en sont dispensés). Le contrôle `scripts/build_contenu.py` refuse tout mot incomplet. La forme imprimée du relevé est gardée dans le champ `releve` ; une fatha ajoutée devant un alif ne reçoit pas la marque ✎.
- Police arabe : **Noto Naskh Arabic**, intégrée à l'application (`app/fonts/`, licence SIL OFL), pour tout texte arabe.
- Translittération réglable.
- Voix de synthèse (celle de l'appareil).
- Langue de l'interface choisie dans l'application.
- Motivation sobre : progression et série de jours, sans points ni classements.
- Unité pilote : grammaire T1, leçon 1 « Ceci » (هذا), fiche `T1-GRAM-L1` dans `inventaire/echantillon.json`.
- Nom de l'application : **« MADINA »** (مَدِينَة) en grand, avec « Mon arabe de Médine » dessous (choix de l'utilisateur, 6 décembre 2026 ; nom court sur l'écran d'accueil du téléphone : MADINA). Logo à venir : le tampon des certificats et l'icône gardent un dessin d'attente (arc et ع).
- Page de crédits : tout mettre. Université islamique de Médine (doyennat de la recherche scientifique, 1422 H / 2002) ; introductions : Dr V. 'Abdur-Raheem (ف. عبد الرحيم, 1414 H), 'Ali ibn Muhammad Ibrahim Mujahid et Muhammad ibn 'Abd al-Majid Namankani, Nizar al-Mubayyid (1408 H) ; grammaire T3 : Dr V. 'Abdur-Raheem via Fatwa-Online ; mise en page des PDF : Abou Soulayman Muhammad 'Abd al-'Azim ibn Bikr al-Amriki ; expliquer que le « Tome 4 » se dit « troisième partie » / « niveau 4 ». Avertissement : « Application indépendante, non affiliée à l'Université islamique de Médine. Les textes et exercices sont originaux. »
- Ordre d'affichage : arabe d'abord par défaut (puis translittération, puis traduction), inversable dans les réglages.
- Langues : français seul pour l'interface et les traductions (d'autres langues possibles plus tard, sans tout refaire).
- Rythme choisi par l'utilisateur ; l'application calcule le calendrier. Un jour manqué décale la suite, rien n'est perdu.
- **Décision du 5 décembre 2026 : l'application n'enseigne que l'arabe** (grammaire, vocabulaire, lecture, expression, écriture, écoute). Les cours de religion (fiqh, hadith, prophètes, tawhid) n'y entrent pas, même en option. Si un cours de langue touche à la religion, on n'en garde que l'aspect linguistique (mots, tournures, règles).
- Plan modulaire, **langue seule : 300 séances de 30 min**. Le programme d'origine en comptait 395 avec les cours de religion, retirés ; puis 270, avant l'ajout du module F le 6 décembre 2026 :

  | Module | Séances |
  |---|---|
  | A | 15 |
  | B | 55 |
  | C | 80 |
  | D | 60 |
  | E | 40 |
  | F | 30 (vers le B2, séances 271-300) |
  | R | 20 |

  Le détail, semaine par semaine, et la durée selon le rythme (60 semaines à 5 j × 30 min ; 54 sans le module F) sont dans `docs/programme_54_semaines.md`, réorganisé le 6 décembre 2026 (source : document Claude « Programme annuel d'arabe — 54 semaines ») ; ses séances de fiqh, hadith, prophètes et tawhid sont hors de l'application. Les fiches de ces cours restent dans `inventaire/` comme relevé, sans usage dans l'appli. La piste facultative « Écoute » (audio du Tome 2, 10 séances) reste possible.
- Paramètres de l'application : `docs/proposition_parametres.md`, **validés par l'utilisateur le 2 décembre 2026**. Ils font foi.

## Décisions encore ouvertes
- Aucune : les quatre décisions ont été tranchées le 2 décembre 2026.

## État au 2 décembre 2026
- Relevé terminé : les 4 tomes, tous les livres. Tout a été vérifié au zoom (200-300 dpi).
- `inventaire/` contient 172 fichiers et 359 fiches (une fiche par leçon), plus `echantillon.json` (4 fiches : lecture T1 U1 L1-L2, grammaire T1 L1-L2, à compter dans le relevé). Tous passent le contrôle.
- `inventaire/banque_tout.json` :
  - 11 568 mots voyellés uniques (T1 1 990 · T2 5 242 · T3 3 446 · T4 890) ;
  - pour chaque mot : les fiches où il apparaît, les tomes, la fiche de première apparition.
- `inventaire/banque_tout_a_revoir.json` : 690 groupes « même mot, voyelles différentes » et 212 cas « catégories différentes ». On les trie leçon par leçon, au fur et à mesure de la construction : décisions dans `inventaire/banque_tout_a_revoir_tri.json` (variante → `forme_retenue`, ou mots distincts). Le contrôle refuse un mot de séance écrit autrement que la forme retenue.
- Manque connu : la « seconde partie » du tawhid T3, annoncée dans le livre, est absente des archives.
- Trois références de versets imprimées paraissent douteuses : الإسراء ١١ (fiqh T3 p. 43), الأنعام ١٤٤ (p. 58), البقرة ٢٦٨ (p. 33). Sans objet depuis le 5 décembre 2026 : aucune référence de verset n'entre dans l'application ; elles restent telles qu'imprimées dans le relevé.

## Format d'une fiche (JSON)
```
{"_description": "...", "fiches": [{
  "id", "livre", "unite", "titre_ar", "titre_fr", "pages_pdf": [a, b], "forme",
  "notions": [...],
  "vocabulaire": [{"ar", "fr", "cat", "note"}],
  "exercices": [{"n", "type", "items"}],
  "a_verifier": [...] }]}
```
- Pas de clé inconnue. Pas de mot `ar` en double dans une même fiche.
- Conventions dans les textes :
  - `VERIFIE AU ZOOM : ...` = point contrôlé sur la page ;
  - `NOTE ...` = constat sans action ;
  - « de moi » = voyelle, sens ou réponse **non imprimés** dans le livre. L'application doit pouvoir le signaler.
- On n'invente jamais un mot : une entrée = un mot imprimé dans le livre. Seule exception : les mots courants de `app/content/fr/hors_livre.json`, admis **dans le module F seulement** (champ `"hors_livre": true` dans la séance) et marqués « hors livre » dans l'appli.

## Outils
- Contrôler un fichier : `python3 -I scripts/check_fiches.py inventaire/<fichier>.json`. Résultat attendu : `problemes: aucun`.
- Reconstruire la banque : `cd inventaire && python3 -I ../scripts/build_bank.py tout`.
- Rendre une page de PDF pour la lire : `python3 -I scripts/zoom.py <pdf> <page> <dossier_sortie> 200 1`.
- `work/resolve.py` et `work/note.py` : petits outils pour clore un point de `a_verifier`.
- Lancer Python avec `-I`. Pour modifier un JSON contenant de l'arabe, passer par un petit script Python plutôt que par une édition texte.

## Application (pilote construit le 2 décembre 2026)
- `app/` : l'application web installable (PWA), sans outil de construction : `index.html`, `style.css`, `app.js` (écrans), `chateaux.js` (dessins des châteaux), `logic.js` (calculs : cartes, calendrier, série, translittération), `sw.js` (hors ligne), `manifest.webmanifest`, icônes.
- `app/content/fr/seances/<id>.json` : une séance = un fichier (contenu **original**). Les numéros `n` suivent `docs/programme_54_semaines.md` (B-001 = séance 16, première de la semaine 4).
- Après tout ajout ou modification de séance : `python3 -I scripts/build_contenu.py` (contrôle + génère `index.json` et `mots.json`). Résultat attendu : `problemes: aucun`. Puis changer `VERSION` dans `app/sw.js`.
- Tests : `node --test app/logic.test.mjs` ; essai complet dans un navigateur : `(cd app && python3 -m http.server 8765)` puis `node tests/e2e.js` (joue toutes les séances de `index.json`, une par « jour ») ; `TELEPHONE="iPhone SE" node tests/e2e.js` (ou « Galaxy S9+ », « Pixel 7 »…) rejoue tout avec l'écran, le doigt et le navigateur d'un téléphone (Chromium seulement : Safari ne peut pas être essayé ici). En cas d'échec, capture `ECHEC.png`.
- Séances construites (semaines 1 à 4, 20 séances, plus B-006) : en attente de l'essai par l'utilisateur.
  - Module A (alphabet) : A-001 à A-014 = leçons d'écriture T1 L1 à L14 ; A-015 = L15-16 (و ي, ة) + bilan de l'alphabet (le module compte 15 places).
  - B-001, B-002 (grammaire L1 « Ceci »), B-003 (grammaire L2 « Cela »), B-004 (lecture T1 U1 L1-L2), B-005 (expression 1).
  - B-006 (séance 21, semaine 5, 6 décembre 2026) : grammaire L3, 1re partie, l'article الْـ et la phrase nominale (مُبْتَدَأ, خَبَر), 12 adjectifs ; premier essai du guide ci-dessous. La 2e partie (B-007) traitera des lettres solaires et lunaires et des autres adjectifs de la leçon.
  - R-001 à R-005 (semaine 15, séances 71-75) : révisions du tome 1 et test de fin de château (voir plus bas).
- **Structure d'une séance (validée par l'utilisateur le 5 décembre 2026)**, 6 étapes, 30 min :
  1. Rappel (5 min) : cartes du jour, puis `rappel` = 2-3 questions sur la séance d'avant (de mémoire) ;
  2. Objectif (1 min) : `objectif` = 1 à 4 « vous saurez… », puis `devinette` = une question avant la leçon (l'erreur ne compte pas) ;
  3. Comprendre (8 min) : leçon en petits morceaux ; un bloc `{"t": "verif", "forme", "consigne", ...}` arrête la lecture jusqu'à la réponse (une vérification après chaque partie) ;
  4. S'entraîner (10 min) : exercices du plus facile au plus difficile (reconnaître → construire → produire seul) ; environ 1 item sur 5 reprend une notion ancienne, marqué `"ancien": true` (badge « Notion déjà vue ») ;
  5. Retenir (2 min) : redire de mémoire à voix haute, puis `retenir` = 1 à 3 points « L'essentiel » ;
  6. Vérifier (4 min) : mini-quiz (80 %) puis bilan (« Vous savez maintenant », cartes ajoutées).
  - `regles` = cartes de règles `{"q", "r"}` (1 à 3), ajoutées aux cartes au bilan sans plafond (clé `<séance>#<n>`, liste dans `mots.json` → `regles`).
  - Les erreurs renvoient le mot en boîte 1 : il revient en priorité dans le Rappel suivant (tri des cartes dues : boîte la plus basse, puis la plus en retard). Une révision juste fait baisser le compteur d'erreurs ; à 0, le point sort de la liste.
  - Séance pilote de cette structure : B-001 (en attente de l'essai par l'utilisateur). Les autres séances restent en 4 étapes (Rappel, Comprendre, S'entraîner, Vérifier) jusqu'à leur mise à niveau.
  - Une lettre seule est admise dans toutes les séances (hors relevé, sans voyelle).
  - L'article devant une lettre solaire n'a pas de soukoun sur le ل, aussi après وَ, فَ, بِ, كَ (وَاللَّبَنُ) : le contrôle l'accepte.
  - `questions` = **5 questions fréquentes** `{"q", "r"}` par séance (demande du 5 décembre 2026), affichées en fin d'étape Comprendre ; la réponse se déplie sous la question (flèche). Les 20 séances les ont ; toute nouvelle séance doit les avoir.
- **Rédaction : explications classiques** (demande du 5 décembre 2026) : pas d'images ni de métaphores (« barque », « angle », « coupe »…). Décrire les lettres par leur corps, leurs points, leur place sur la ligne ; familles de lettres nommées « Corps de ب » etc.
- Séances de révision (module R, `"type": "revision"`) : pas de fiche ni de texte propre ; `"source": {"modules", "types"?, "lecons"?: [de, à], "test"?: true}`. À l'ouverture, l'appli compose la séance à partir des séances déjà construites : Rappel = cartes faibles de ces séances (20 au plus), Comprendre = « L'essentiel » de chaque séance + lien « Refaire », S'entraîner = 12 exercices (ceux des mots ratés d'abord), Vérifier = 10 questions de quiz. Test (`test: true`) = 30 questions réparties par type de cours, sans exercice libre ; score par type gardé dans `etat.tests` ; 80 % = « château bâti », rien n'est bloqué.
- Illustrations (blocs de contenu) :
  - `{"t": "decomposition", "titre"?, "parties": [{"ar", "fr"}], "sens"?, "note"?}` = schéma mot à mot (ou syllabe par syllabe) ;
  - `{"t": "carte", "centre"?, "fr", "branches": [{"titre", "items": [1 à 5]}]}` = carte mentale (2 à 10 branches), en fin de leçon pour la synthèse.
  - Pilotes : B-001 (3 schémas + carte mentale), A-015 (carte des familles de lettres).
- Alphabet : `app/content/fr/alphabet.json` = fiches des 29 lettres (nom, son, point d'articulation, tracé, attention, mot d'exemple pris dans le relevé) + familles de formes ; contrôlé par `build_contenu.py`. Écran Lexique → « L'alphabet » (`#/alphabet`, `#/alphabet/<n>`) : grille, carte mentale des familles, fiche par lettre (4 formes, 3 voyelles, mot, tracé au doigt). Dans les séances d'écriture, chaque tableau `formes` affiche aussi la fiche et le bouton « M'exercer à la tracer ».
- Page d'essai dans Claude (artefact privé « Mon arabe de Médine (essai) », titre à garder tel quel pour le retrouver, slug b0c5b985-80cd-42c1-a1a5-270a21788029) : copie de `app/` sans service worker ni icônes, polices chargées depuis Google Fonts.
- Formats utiles :
  - un exercice peut porter un `indice` (affiché sous l'image) et sa propre `consigne` (remplace celle du groupe) ;
  - `fiche` peut être une liste ;
  - exercice `libre` avec `audio` = dictée (bouton « Écouter ») ;
  - bloc de contenu `formes` : `{"t": "formes", "nom", "fr", "formes": [seule, début, milieu, fin]}` ;
  - séances d'écriture seulement : carte de lettre `{"ar": "ب", "cat": "lettre", "fr": ...}` ; lettres seules et syllabes de 2 lettres admises hors relevé.
- L'application ne reproduit pas le Coran : pour la Fātiḥa (écriture L13), elle renvoie au mushaf de l'utilisateur.
- **Charte MADINA** (6 décembre 2026, d'après l'identité visuelle fournie par l'utilisateur, adaptée sans changer l'organisation de l'appli : châteaux, 6 étapes, onglets gardés) :
  - couleurs : ivoire `#f8f7f2` (fond), vert pétrole `#102d32` (texte, titres, boutons principaux ; variable `--encre`), émeraude `#246b61` (action, progression ; variable `--lapis`), or mat `#c5a36a` (distinction, certificats) ; ajoutées : vert `#1f7a55` (juste), brique `#b3402e` (faux), catégories de cours `--t-ecriture`, `--t-grammaire`, `--t-lecture`, `--t-expression`, `--t-revision` ; sombre : fond `#0b1f23`, cartes `#102d32`, texte ivoire, accents émeraude clair et or ;
  - cartes 16 px de rayon, boutons 12 px, contours fins, ombres légères ;
  - polices intégrées (SIL OFL, `app/fonts/`) : Manrope (titres), Inter (interface), Noto Naskh Arabic (arabe) ;
  - l'ancien design « encre et lapis » (5 décembre 2026) est remplacé ; ses principes restent : rien qui fasse « IA », transitions fluides, aucun émoji ;
  - **plus aucun émoji dans l'interface** : icônes Tabler (licence MIT, `app/icones-LICENCE.txt`) et dessins originaux (chameau, âne, coq, éléphant, pierre, chaise, drapeaux), dans `app/icones.js`, généré par `python3 -I scripts/build_icones.py <dossier icons/outline de Tabler>`. Les émojis du contenu (`img`, `choix`) sont remplacés à l'affichage par `image()` ; tout nouvel émoji du contenu doit être ajouté à `IMAGES` dans ce script ;
  - icône de l'appli (d'attente, avant le logo) : fond pétrole, ع ivoire (tracé tiré de Noto Naskh), arc en fer à cheval or mat ;
  - animations : écrans en cascade, barre du bas flottante avec curseur qui glisse, réponses (surgir, secouer, basculer), score qui se remplit ; toutes coupées si le téléphone demande moins d'animations ;
  - grammaire = « fiche de cours » (papier réglé, marge brique, sections « 01 ») ; lecture et expression en vert (bulles de dialogue) ;
  - pendant une séance : barre de progression, ✕ pour quitter, « 03 / 06 » + nom de l'étape (4 étapes pour les séances pas encore mises à niveau, 3 pour le test).
- Profil : au premier lancement, présentation puis création du profil (pseudo 2 à 20 caractères, rythme, date de départ). Profil gardé sur l'appareil (`etat.profil`), sans mot de passe ni serveur ; pseudo modifiable dans Réglages.
- Cinq châteaux, un par niveau (`app/chateaux.js`, forteresses SVG originales façon affiche, arcs outrepassés, une matière par niveau) : A sable (lettres), B bois (bases, Tome 1), C pierre (Tome 2), D or (Tome 3), E lumière (Tome 4). Les révisions R comptent pour le château où elles tombent. Chaque château a sa teinte (numéro et barre de son niveau à l'Accueil) ; le fond de l'appli reste ivoire (ou sombre).
- Accueil : « Bonjour, pseudo », grand château du niveau en cours avec la carte de la séance suivante, indicateurs (série, cartes, semaine), frise des 5 châteaux, puis un chemin d'étapes par château et par semaine. **Toutes les séances sont libres d'accès** (demande du 5 décembre 2026) ; séance faite = rond **vert** ✓ (aussi en vert dans Cartes et Progrès) ; la première non faite = ▶ conseillée.
- Cartes : « À réviser aujourd'hui » + mots par séance ; « Entraînement » (séance faite) = révision libre qui ne change pas le calendrier des cartes.
- Plan commun des 5 experts (5 décembre 2026 : apprentissage, design, comportement visuel, habitudes, critique interne), lot 1 construit :
  - Révision à **4 notes** (`logic.js` → `reviser(carte, note)`) : À revoir = boîte 1 ; Difficile = même boîte (délai de cette boîte, carte marquée `diff`) ; Bien = +1 ; Facile = +2 (+1 depuis la boîte 1). Le délai s'affiche sous chaque bouton. Boîtes et délais validés inchangés (1, 3, 7, 14, 30, 90 j). Les **4 boutons** sont confirmés par l'utilisateur (5 décembre 2026). **Aucun mot ne sort des révisions** (comme Anki) : la boîte 6 (`ACQUIS`) revient tous les 90 jours.
  - **Sortes de cartes** : boîtes 1-2 arabe → français ; dès la boîte 3, tirage entre arabe → français, français → arabe écrit (lettres à toucher, comparées sans voyelles ; expression de plus de 12 lettres = à dire à voix haute) et écoute → sens (si voix arabe) ; dès la boîte 4, phrase à trou (nos phrases d'exemple : `mots.json` → `phrases`, extraites par `build_contenu.py`).
  - Rappel d'une séance : au plus 20 cartes par tranche de 30 min (au moins 10) ; le reste se fait dans l'onglet Cartes. Plafond du jour (60) et mots nouveaux (10) inchangés.
  - **Jours d'étude** choisis (réglage `jours`, L M M J V S D, aussi à la création du profil avec la date de fin en direct) ; anciennes sauvegardes complétées par `completer()`. `planifier()` répartit les séances (15 min = une séance sur 2 jours ; 60 min = 2 par jour) d'après les numéros du programme (séance non construite = « à venir »).
  - **Série** = jours d'étude d'affilée ; les jours de repos ne la cassent pas ; un jour choisi manqué est pardonné par une étude un jour de repos de la même semaine ; meilleure série gardée (`etat.meilleureSerie`).
  - Page **Ma semaine** (`#/semaine`, lien depuis l'Accueil) : 7 jours (fait vert, prévu contour, repos gris, manqué en pointillés, jamais de rouge), détail du jour, calendrier du mois (point par type de cours), fin prévue.
  - Fin de séance nette : « C'est tout pour aujourd'hui », prochaine séance conseillée, bouton « Terminer », lien discret « Continuer quand même ».
  - Écran **Mes erreurs** (`#/erreurs`, depuis Cartes et Progrès) : « À consolider » (erreurs) et « Mots difficiles » (notés Difficile ou oubliés 2 fois), filtres Lettres / Mots / Règles, cases à cocher (5 cochées d'avance), « Réviser la sélection » = révision normale.
  - **Statistiques** dans Progrès : jours d'étude sur 12 semaines, cartes par boîte, réussite des révisions, cartes prévues sur 7 jours. Sans score.
  - **Apparence** (Réglages) : thème Automatique / Clair / Sombre (« Clair » = jamais de sombre ; sombre classique, grammaire façon ardoise), taille de l'arabe (Normale, Grande 115 %, Très grande 130 %, Maximale 150 % : variable CSS `--ar`).
  - **Téléphone (Android et iPhone)** : geste retour pendant une séance retenu par une fenêtre propre à l'appli (`dialogue()`, aussi pour ✕) ; `navigator.storage.persist()` ; icône iPhone 180 px ; barre du bas cachée quand le clavier est ouvert ; zones à toucher ≥ 44 px ; conseil « Sur l'écran d'accueil » sur iPhone (fermable).
  - Lot 2 (ensuite) : ~~reprendre une séance commencée~~ (fait le 6 décembre 2026 : `etat.enCours = {id, etape, date}`, noté à l'entrée de chaque étape ; à la réouverture, « Reprendre à l'étape … » ou « Recommencer depuis le début » ; l'Accueil dit « Reprendre la séance » ; effacé au bilan) ; semaines finies repliées à l'Accueil ; ~~message de retour après absence~~ (fait le 6 décembre 2026) ; item raté repris en fin d'étape ; jour qui change à 3 h ; quiz de 8 questions dont 2 de production pour les nouvelles séances ; police WOFF2 réduite.
  - Lot 3, tranché le 5 décembre 2026 : **frein** des mots nouveaux si retard (`plafondNouveaux` : moitié au-delà d'un Rappel de retard, aucun au-delà de deux) ; mots acquis revus tous les 90 jours (voir plus haut) ; **translittération au quiz** = réglage `translitQuiz` (Réglages → Affichage), affichée par défaut ; mention **« à consolider »** sous 80 % (bilan, Cartes, Progrès) ; icônes dessinées à la place des émojis (fait). Agenda `.ics` : fait le 6 décembre 2026 (voir « Rappels »).
  - **Voix** (choix de l'utilisateur : la voix du téléphone, comme Anki) : `speechSynthesis`, voix arabe choisie dans Réglages → Voix, vitesse (Lente 0,6 / Posée 0,8 / Normale 1), bouton « Essayer » ; sans voix arabe, aide d'installation pour iPhone et Android.
- **Écouter partout** (6 décembre 2026, comme Anki, voix du téléphone) : tout texte arabe affiché se lit en le touchant (classe `ecoutable`, posée par `rendreEcoutable()` ; pas dans les boutons, champs, réponses à trouver ni phrases à trou) ; réglage `lectureAuto` (Réglages → Voix, coché par défaut) : une carte est lue dès qu'elle apparaît (arabe → français) et quand la réponse s'affiche.
- **Rappels** (Réglages → Rappels) : sans serveur, un iPhone ne laisse pas une appli web envoyer seule une notification à heure fixe ; le rappel passe donc par l'agenda du téléphone : fichier `.ics` (`agendaIcs()` dans `logic.js` : rendez-vous répété sur les jours d'étude, heure `rappelHeure`, alarme `rappelAvance`, texte `rappelTitre`) ou lien Google Agenda (`lienGoogleAgenda()`). Après une absence de `absenceJours` jours : message « Bon retour » à l'Accueil (tous les téléphones) et, si `absenceNotif`, notification envoyée par `sw.js` (synchronisation périodique : Android, appli installée, moment choisi par le téléphone ; le dernier jour d'étude est laissé au service worker dans le cache `madina-rappel`).
- **Certificats** (`#/certificat/<château>`, liste dans Progrès) : un par château ; A = ses séances toutes faites ; B à E = test de fin de château réussi à 80 % (date de première réussite `reussiLe` et meilleur score `meilleur` gardés dans `etat.tests`). Prénom et nom saisis par l'utilisateur (`etat.profil.prenom`, `nom`), A4 paysage dessiné sur une toile (`dessinerCertificat()`), téléchargé en PDF (`pdfDepuisJpeg()`, écrit sans bibliothèque) ou en image ; tampon de l'appli (`dessinerTampon()`, à remplacer par le logo) ; mention « sans valeur de diplôme, application indépendante, non affiliée à l'Université islamique de Médine ».
- Règles : seules les révisions de cartes font monter un mot ; une erreur d'exercice le renvoie en boîte 1. Mots « essentiels » (mis en cartes) = vus dans au moins 2 leçons de langue, ou mots grammaticaux.

## Décisions du 6 décembre 2026 (bilan des trois professeurs, `docs/bilan_pedagogique.md`)
L'utilisateur a approuvé toutes les suggestions et demandé la correction des erreurs. Trois décisions :
1. **Viser le B2.** Ajout du module F « Vers le B2 » : 30 séances (12 de grammaire, 10 de lecture, 8 d'expression), en prolongement après l'examen final du Tome 4 (le certificat du château E reste celui des quatre tomes ; F finit par un bilan), décrit dans `docs/programme_54_semaines.md`. Il s'appuie sur `app/content/fr/hors_livre.json` (97 mots courants absents des quatre tomes, vérifié par le contrôle, champs `ar`, `fr`, `cat`, `theme`, voyelles complètes). Pour aller au C1 : `docs/lectures_conseillees.md`, à lire hors de l'appli.
2. **Voyelles retirées peu à peu, à l'affichage seulement.** Les fichiers restent entièrement voyellés. `L.PALIERS` = A 0, B 0, C 1, D 2, E 3, F 3 :
   - palier 1 : sans soukoun, et sans la voyelle placée devant une lettre de prolongation ;
   - palier 2 : seules les marques de la dernière lettre ;
   - palier 3 : aucune marque.
   Toucher un mot fait réapparaître ses voyelles (et le lit). Réglage « Voyelles » : `paliers` (par défaut) ou `toujours`.
3. **Corriger les séances existantes et ajouter les nouveaux exercices avant B-006.** C'est fait : A-001 à B-005 sont corrigées, et B-004 et B-005 sont réécrites.

Ce qui a été construit :
- **Six nouvelles formes d'exercice**, contrôlées par `build_contenu.py` :
  - `ecrire` (`rep`) : écrire un mot avec des lettres à toucher (dictée si `audio`) ;
  - `erreur` (`mots`, `faux`, `choix`, `rep`) : toucher le mot faux, puis choisir sa correction ;
  - `tri` (`colonnes`, `elements: [[texte, n° de colonne]]`) : ranger en colonnes ;
  - `oral` (`modele`, `question`?) : lire à voix haute ou répondre dans un jeu de rôle, puis s'enregistrer et se réécouter ;
  - `redaction` (`fr`, `modele`, `attendus`, `debuts`?, `phrases`?, `grille`?) : rédaction guidée, avec des contrôles automatiques simples ;
  - `rapide` (`ar`) : lecture d'une traite, chronométrée (mots par minute).
  `libre`, `oral`, `redaction` et `rapide` sont jugés par l'élève (`AUTO_EVALUES`), donc absents des tests et des révisions R.
- **Réponse `libre`** écrite au clavier : comparée lettre par lettre au modèle (`L.comparerLettres`, sans voyelles), lettres manquantes soulignées ; bouton « Ma réponse est juste aussi ».
- **Mode lecture** (séances de lecture et d'expression) :
  - chaque mot se touche et affiche son sens (mots + glossaire de la séance ; un mot d'expression donne le sens de l'expression) ;
  - la traduction est repliée (« Traduction »).
- **Cartes** :
  - une carte par mot de base, avec au dos le pluriel, le passé, le présent, le masdar et la racine (champs `pluriel`, `passe`, `present`, `masdar`, `racine`) ;
  - un pluriel se rattache à son singulier par `singulier` ;
  - `carte: true/false` force le choix ;
  - un nom propre n'est jamais mis en carte d'office ;
  - dès la boîte 3, cartes « pluriel de… ? » et « masdar de… ? » ;
  - français → arabe : la première lettre est donnée si un autre mot a un sens proche.
- **Au plus 12 mots à apprendre par séance** (`MAX_MOTS`). Les autres mots du texte vont dans `glossaire` (« Autres mots du texte », sans carte).
- **Tableaux de grammaire** :
  - `app/content/fr/grammaire.json` : pronoms, démonstratifs, relatifs, passé-présent, modes, cas, formes I à X, nombres ;
  - chaque mot vient du relevé, sauf les formes régulières non imprimées, marquées ✎ ;
  - écrans `#/grammaire` et `#/grammaire/<id>`, depuis le Lexique.
- **Familles de mots** : `#/famille/<racine>`, en touchant la racine d'un mot.
- **S'enregistrer** (micro du téléphone, rien n'est gardé) : exercices `oral` et étape Retenir.
- **Feuille d'écriture** à imprimer (PDF A4), depuis chaque tableau de formes.

Guide pour construire les séances suivantes (B-006 et après) :
- de 10 à 12 mots à apprendre, les autres dans `glossaire` ; pluriels et racines renseignés quand le relevé les donne ;
- nommer la fonction des mots dès T1 L3 : مُبْتَدَأ (sujet de la phrase nominale), خَبَر (attribut)… ;
- au moins un `tri`, un `erreur` et un `ecrire` par séance de grammaire ;
- en lecture : `rapide` sur le texte de la séance, questions, dictée (`libre` avec `audio`), `oral` ;
- en expression : `oral` en jeu de rôle et `redaction` ;
- au quiz, au moins 2 questions de production (`ecrire`, `ordre`) ;
- les voyelles s'écrivent toujours en entier dans les fichiers : l'appli les retire selon le palier.
- **leçon concise et structurée** (demande du 6 décembre 2026) : 3 parties au plus ; chacune = une règle en 1 ou 2 phrases courtes, 2 ou 3 exemples, une vérification ; environ 600 signes de texte pour toute la leçon ; pas de digression (ce qui sera vu plus tard est seulement annoncé) ;
- **fiche d'album** (demande du 6 décembre 2026) : champ `album` = `{"titre", "dessin", "ar", "fr", "regle"}` ; un dessin sans être vivant (`app/dessins.js`, dessins originaux aux couleurs de la charte, une clé par dessin), un texte très court (30 mots au plus) qui reprend les mots et règles de la séance, **une phrase par ligne** (`\n`) et **une ligne vide entre deux groupes** (`\n\n`, par exemple une question et sa réponse), la traduction découpée en lignes de la même façon (vérifié par le contrôle), la règle en points courts (un par ligne), chaque mot touchable (sens tiré des mots et du glossaire de la séance : y ajouter les mots du texte qui manquent), traduction et règle repliées. Affichée en fin de leçon et dans l'onglet **Album** (`#/album`, `#/album/<id>`). Pilotes : A-002 (marché), B-001 (maison), B-006 (repas), en attente de l'avis de l'utilisateur avant les autres séances ;
- **questions pertinentes** (demande du 6 décembre 2026) : la réponse ne doit jamais se lire dans l'énoncé, la consigne ou l'indice ; distracteurs plausibles, de même forme que la réponse ; chaque question vérifie l'objectif de la séance. Sans voix arabe, les exercices d'écoute et les dictées montrent le son en lettres latines, jamais le mot arabe.

## Règles permanentes pour toute nouvelle séance (cahier du 6 décembre 2026, demande de l'utilisateur : « les garder à l'avenir »)
Elles s'ajoutent au guide ci-dessus, pour B-007 et toutes les suivantes, et pour toute séance réécrite. **`build_contenu.py` les applique à toutes les séances, par type** (ordres V2, lot 3 : `controler_profil`, profils `PROFILS`, exceptions justifiées `EXCEPTIONS` ; plus d'exemption par numéro) : 6 étapes (`objectif`, `devinette`, `retenir`), 5 questions fréquentes, 1 à 3 vérifications, une compétence sur chaque item, une compétence centrale et au plus deux `secondaires`, mesurée au quiz, quiz de 8 questions dont 2 de production, exercices exigés par type de cours ; séances B : rappel, réponse sans liste, tâche de transfert (`"transfert": true`). Preuve de refus : `python3 -I scripts/test_profils.py`. Une question peut porter une `variante` (autre question sur la même distinction, rejouée après une erreur).
- **Principe** : observer un exemple → appliquer avec aide → refaire sans aide → retrouver une variante plus tard (Rappel, Mes erreurs). Une compétence centrale par séance, deux secondaires au plus.
- **Ce qui est enseigné, montré ou évalué** : distinguer les trois. Un signe, un nombre ou une lettre pas encore vus peuvent être montrés avec aide, jamais notés.
- **Rappel** : deux notions anciennes et une difficulté personnelle.
- **Objectif** : une phrase observable ; la devinette ne compte pas et sa réponse ne se lit nulle part à côté (ni dans le titre, ni dans l'objectif).
- **Comprendre** : 3 parties au plus ; chacune = une règle courte, deux exemples contrastés (qui ne diffèrent que par le point enseigné), une vérification sur **un seul** point, de préférence sur un mot nouveau. La règle courte vient avant le vocabulaire ; les détails vont en note facultative ; ce qui viendra plus tard est seulement annoncé.
- **S'entraîner** : exemple résolu → réponse guidée → essai seul → transfert à un autre contexte.
  - Écriture : sens du tracé, copie, modèle caché, reconstruction (les tuiles mesurent le choix et l'ordre des lettres, pas la main).
  - Grammaire : deux formulations proches dont le sens diffère, une manipulation ciblée, puis une phrase personnelle (`tri`, `erreur`, `ecrire` exigés).
  - Lecture : première lecture sans traduction, idée principale, indice dans le texte, aide à la demande, relecture à voix haute (`rapide`, dictée `libre` + `audio`, `oral` exigés).
  - Expression : écouter, préparer, dire ou écrire, comparer à plusieurs formulations, changer un élément et recommencer (`oral` en jeu de rôle, `redaction` exigés).
- **Retenir** : redire de mémoire une règle ou une phrase avant d'ouvrir la synthèse.
- **Vérifier** : 8 questions, dont 2 de production ; la compétence centrale y est mesurée.
- **Correction** : chaque question déclare sa compétence (`comp`, sinon la centrale) et, pour une réponse écrite, son `mode` (`lettres`, `orthographe` : hamza, ة / ه, ى / ي ; `vocalisation` : signes exigés), ses `variantes` admises et ses `criteres` (expression ouverte : « À comparer », jamais une erreur automatique). Le corrigé dit ce qui est juste, montre la différence (par exemple quel point a été confondu), puis l'item revient sur une variante. Ne pas inventer d'obligation (formule d'adresse facultative, par exemple).
- **Son** : une écoute a toujours sa voie sans son (« Écoute à vérifier », hors score) ; la translittération ne remplace pas une écoute. Écoute et reconnaissance à l'œil = compétences séparées. Les indications de prononciation des sons proches sont des approximations, marquées « à relire » par un arabophone ; l'enregistrement de l'élève n'est jamais noté.
- **Ton** : vouvoiement ; observation exacte plutôt qu'encouragement automatique (« Regardez la position du point ») ; jamais de conclusion « vous maîtrisez » sans bilan réel.
- **Album** (si la séance en a une) : 3 questions (globale, détail, réutilisation), écoute complète puis par phrase, traductions repliées.
- **Mots** : avant d'écrire, lister les mots déjà appris, ceux de la séance (12 au plus) et ceux seulement expliqués en contexte (`glossaire`) ; tout exemple vient du relevé (sinon choisir un mot déjà attesté et le noter).
- **Après écriture** : `build_contenu.py`, `VERSION` de `sw.js`, tests, recette, essai complet ; mettre à jour `ETAT` dans `scripts/bilan_seances.py`.

## Essai par 100 débutants simulés (6 décembre 2026)
- Compte rendu : `docs/test_100_debutants.md` (100 personnes inventées, parcours réellement joués dans Chromium ; mesuré et avis simulé séparés).
- Corrigé le jour même, à la demande de l'utilisateur :
  - révision « vide » (aucune séance source construite) : `build_contenu.py` la marque `vide` dans `index.json` ; l'appli la saute (`aFaire`) à l'Accueil, en fin de séance et dans le calendrier ;
  - 8 erreurs de contenu (A-002, A-004, A-006, A-008, B-006) ;
  - translittération : après un mot sans ponctuation, le a de l'article tombe (hali d-darsu, mina l-hindi, raḥmatu llāhi) ;
  - affichage : mots non coupés dans Réglages, tuiles ≥ 48 px, château plus bas sur les écrans peu hauts (bouton « Commencer » visible), rappel de sauvegarde au plus un jour par semaine (`etat.rappelExport`) ;
  - reprise d'une séance commencée (voir Lot 2).
- Reste à trancher par l'utilisateur : séances du module B trop longues (estimé 33 à 50 min) : les raccourcir ou les couper en deux.
- Restent proposés dans le rapport : alléger A-001 et A-003 (signes pas encore vus), expliquer le petit alif de هَٰذَا dès B-001, taille du français réglable.

## Cahier de correction et de conception (6 décembre 2026, lots 0 à 6, puis suite)
- Le cahier de l'utilisateur est **privé** : il n'est pas dans le dépôt (aucun extrait). Suivi : `docs/suivi_cahier.md` ; rapport final, limites, retour en arrière : `docs/rapport_cahier.md` ; bilan par séance : `python3 -I scripts/bilan_seances.py` → `docs/bilan_seances.md` (dict `ETAT` à tenir à jour) ; protocole de l'essai réel à dix personnes : `docs/protocole_essai_10.md` (aucun résultat).
- Travail fait dans `main` à la demande de l'utilisateur (« Fais tout dans main »).
- Chaque question évaluée a un identifiant stable (`<séance>.q<n>`, `.e<g>.<n>`, `.v<n>`, `.r<n>`, `.d`) et une compétence (`comp`, déclarée dans `competences` ; la compétence centrale dans `competence`). Une séance est validée à 80 % de réponses exactes **et** compétence centrale réussie au quiz ; moins de 3/4 de réponses vérifiables = résultat « partiel ». Un item raté revient une fois en fin d'étape. Mes erreurs → « Compétences à reprendre ».
- Réglages → Cartes → « Délais de révision » : validés (par défaut) ou « essai du cahier ». Bouton « M'arrêter ici pour aujourd'hui » après Comprendre (rythme 15 min).
- Album : `album.questions` = 3 questions (qcm ou vf), contrôlées.
- Les 26 séances ont reçu les demandes du cahier (scripts rejouables dans `work/cahier/` : `lot2_ids.py`, `lot3_contenu.py`, `lot5_album.py`, `lot7_tome1.py`, `lot7_alphabet.py`). Séances A : compétences `lettres` (centrale), `ecoute`, `signe` (propre à la séance), `nombres` (A-003, A-007).
- **À relire par un arabophone** : prononciation de ر (A-006), emphatiques (A-009), غ (A-010) ; textes arabes nouveaux des vérifications, dictées et pilotes.
- Points laissés « à arbitrer » (décisions antérieures gardées) : délais du cahier en essai seulement, onglets gardés, durées d'étapes non affichées, profil avant l'essai.
- Recette : `node tests/recette.js` (T01 à T20) ; démonstrations nommées : `node tests/recette.js L3 L4 L4routes L5album` ; `DETAIL=1` donne la pile d'erreur. Captures : `node tests/captures.js <dossier> [noms]`.
- Non vérifiable ici : Safari, vrais téléphones, voix arabes, lecteur d'écran, vrai changement de jour, essai à dix personnes.

## Ordres V4 (7 décembre 2026, travail du 7 au 12 décembre 2026)
- Ordres de l'utilisateur (PDF privé, hors dépôt) : audit, lot 4 bis (V25-V34), lots 5A-5K, lot 6 (P01-P20). **Tout est sur la branche `ccr-ceb0d18e-now3g9`** : aucune fusion dans `main`, aucune mise en ligne, page d'essai dans Claude non mise à jour, **en attente de la validation des cinq pilotes** (A-001, A-002, A-004, B-001, B-006). B-007 et la suite restent hors périmètre.
- Livrables : `docs/v4/` (audit, architecture pédagogique, journal des décisions J1-J17, référentiels exemples et audio, matrice des compétences, couverture, rapport de tests, validation linguistique, preuves, captures avant / après).
- Appli : cinq espaces (Accueil, Parcours, Vocabulaire, Album, Profil) ; séance en volets affichés Rappel, Leçon, Exemples corrigés (pilotes), Exercices, Synthèse, Quiz (clés internes inchangées, `exemples` ajoutée) ; aides « Je n'ai pas compris » (5 aides par notion), « Revoir la règle », « À vous de jouer » + phrase inédite (réussite avec indice = « aide ») ; schéma d'album à reconstruire avant la synthèse ; fiches de lettres (nom arabe, 6 pistes, 3 mots, contrastes, tracé en 5 temps).
- Champs de séance V4 (pilotes) : `exemples_corriges` (3 par notion : direct, variation, contraste ; raisonnement), `a_toi` (indice, rappel, correction, `inedite`), `aides` (partie, notion, simple, exemple, compare, erreur, prerequis), `album.schema`. Écrits par `work/v4/pilotes.py` (rejouable).
- Contrôles : `build_contenu.py` → `controler_v4`, P03 et P13 ; `python3 -I scripts/test_v4.py` (défauts provoqués) ; `node tests/affichage.js` (5J) ; `node tests/captures_pilotes.js` ; recette V4volets, V4album, V4d9, V4lettres.
- ~~À trancher : durées, P13, généralisation~~ : tranché le 12 décembre 2026 (voir ci-dessous).

## Arbitrage du 12 décembre 2026 et généralisation V4 (G1 à G6, branche `ccr-ceb0d18e-now3g9`)
- **Durée** : tout le contenu V4 est gardé, séances de 35 à 40 min acceptées ; parcours 15 / 30 / 45 min et libre ; points d'arrêt après la Leçon et après les Exemples corrigés ; durées estimée et mesurée affichées séparément ; ne jamais couper une explication.
- **Albums de l'alphabet** : trois niveaux de vocabulaire (acquis, en apprentissage, découverte) ; un mot de découverte = son, sens sur demande, lettre étudiée en couleur, jamais déchiffré, ni noté ni mis en carte ; préférer les mots entièrement lisibles. P13 adapté (contrôle G1b dans `build_contenu.py`, `docs/v4/decouverte_alphabet.md`).
- **Généralisation, dans l'ordre** : pilotes (G1) → dialogues de B-005 (G2) → alphabet A-003, A-005 à A-015 (G3) → tome 1 B-002 à B-005 (G4) → révisions R (G5 : pièges des exemples corrigés, conseil de la séance d'origine) → audit (G6). Liste `GENERALISEES` dans `build_contenu.py` : mêmes exigences que les pilotes. Contenu écrit par `work/v4/g3_lot1.py` à `g3_lot3.py` et `g4_lot1.py` (outils `g3_outils.py`, aides `g3_aide.py`, `g4_aide.py`).
- Exigences : 3 exemples corrigés par notion (direct, variation, contraste), « À vous de jouer » avec phrase inédite, une aide par partie, album avec schéma et 3 questions, un conseil « pour une question semblable » par compétence, chaque correction dit pourquoi.
- Livrables : `docs/v4/tableau_seances.md` (tableau par séance), `journal_decisions.md` (J18 à J24), `rapport_tests.md`, `captures/generalisation/` (avant cb36545 / après), `referentiel_audio.md` (696 pistes, aucune validée). Générés par `work/v4/livrables.py` et `work/v4/referentiel_audio.py`.
- **À trancher** : B-005 estimée à 53 min (deux jours avec les points d'arrêt, ou contenu à alléger). **Attendre la validation de l'utilisateur avant toute fusion dans `main` et toute publication.** B-007 et la suite : étape ultérieure.

## Prochaine étape suggérée
1. ~~Faire trancher les décisions ouvertes~~ (fait).
2. Trier `banque_tout_a_revoir.json` (en cours, leçon par leçon).
3. Concevoir le format du contenu de l'application (leçons, exercices, corrigés, cartes), généré à partir des fiches, avec du texte original.
4. Construire l'unité pilote (fait : B-001, B-002), la faire valider par l'utilisateur, puis étendre.
5. Faire essayer à l'utilisateur les séances corrigées et les nouveaux exercices, B-006 construite avec le guide ci-dessus (à essayer), puis B-007.
6. Faire relire par un arabophone les points « à relire » du cahier, puis mener l'essai à dix personnes (`docs/protocole_essai_10.md`).
7. ~~V4 : faire valider les cinq pilotes, puis généraliser~~ (généralisation G1 à G6 faite le 12 décembre 2026) : faire valider la branche par l'utilisateur, trancher la durée de B-005, puis seulement fusionner dans `main` et mettre en ligne.
