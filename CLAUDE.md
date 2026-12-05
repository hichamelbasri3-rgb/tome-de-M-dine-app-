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
- Pour les versets, on ne garde que les références imprimées.
- Les PDF sources ne vont jamais dans un dépôt public.

## Décisions déjà prises
- Voyelles brèves toujours affichées : **harakat complets sur chaque lettre** (fatha devant l'alif de prolongation comprise ; seules les lettres de prolongation et le lam solaire de l'article en sont dispensés). Le contrôle `scripts/build_contenu.py` refuse tout mot incomplet. La forme imprimée du relevé est gardée dans le champ `releve` ; une fatha ajoutée devant un alif ne reçoit pas la marque ✎.
- Police arabe : **Noto Naskh Arabic**, intégrée à l'application (`app/fonts/`, licence SIL OFL), pour tout texte arabe.
- Translittération réglable.
- Voix de synthèse (celle de l'appareil).
- Langue de l'interface choisie dans l'application.
- Motivation sobre : progression et série de jours, sans points ni classements.
- Unité pilote : grammaire T1, leçon 1 « Ceci » (هذا), fiche `T1-GRAM-L1` dans `inventaire/echantillon.json`.
- Nom de l'application : « Mon arabe de Médine » (reprend le nom des livres : à revoir si publication).
- Page de crédits : tout mettre. Université islamique de Médine (doyennat de la recherche scientifique, 1422 H / 2002) ; introductions : Dr V. 'Abdur-Raheem (ف. عبد الرحيم, 1414 H), 'Ali ibn Muhammad Ibrahim Mujahid et Muhammad ibn 'Abd al-Majid Namankani, Nizar al-Mubayyid (1408 H) ; grammaire T3 : Dr V. 'Abdur-Raheem via Fatwa-Online ; mise en page des PDF : Abou Soulayman Muhammad 'Abd al-'Azim ibn Bikr al-Amriki ; expliquer que le « Tome 4 » se dit « troisième partie » / « niveau 4 ». Avertissement : « Application indépendante, non affiliée à l'Université islamique de Médine. Les textes et exercices sont originaux. »
- Ordre d'affichage : arabe d'abord par défaut (puis translittération, puis traduction), inversable dans les réglages.
- Langues : français seul pour l'interface et les traductions (d'autres langues possibles plus tard, sans tout refaire).
- Rythme choisi par l'utilisateur ; l'application calcule le calendrier. Un jour manqué décale la suite, rien n'est perdu.
- Plan modulaire en 395 séances de 30 min :

  | Module | Séances |
  |---|---|
  | A | 15 |
  | B | 55 |
  | C | 135 |
  | D | 130 |
  | E | 40 |
  | R | 20 |

  Le détail, semaine par semaine, est recopié dans `docs/programme_54_semaines.md` (source : document Claude « Programme annuel d'arabe — 54 semaines »).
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
- Trois références de versets imprimées paraissent douteuses : الإسراء ١١ (fiqh T3 p. 43), الأنعام ١٤٤ (p. 58), البقرة ٢٦٨ (p. 33). Les contrôler sur un mushaf avant tout usage.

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
- On n'invente jamais un mot : une entrée = un mot imprimé dans le livre.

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
- Tests : `node --test app/logic.test.mjs` ; essai complet dans un navigateur : `(cd app && python3 -m http.server 8765)` puis `node tests/e2e.js` (joue toutes les séances de `index.json`, une par « jour »).
- Séances construites (semaines 1 à 4, 20 séances) : en attente de l'essai par l'utilisateur.
  - Module A (alphabet) : A-001 à A-014 = leçons d'écriture T1 L1 à L14 ; A-015 = L15-16 (و ي, ة) + bilan de l'alphabet (le module compte 15 places).
  - B-001, B-002 (grammaire L1 « Ceci »), B-003 (grammaire L2 « Cela »), B-004 (lecture T1 U1 L1-L2), B-005 (expression 1).
- **Structure d'une séance (validée par l'utilisateur le 5 décembre 2026)**, 6 étapes, 30 min :
  1. Rappel (5 min) : cartes du jour, puis `rappel` = 2-3 questions sur la séance d'avant (de mémoire) ;
  2. Objectif (1 min) : `objectif` = 1 à 4 « vous saurez… », puis `devinette` = une question avant la leçon (l'erreur ne compte pas) ;
  3. Comprendre (8 min) : leçon en petits morceaux ; un bloc `{"t": "verif", "forme", "consigne", ...}` arrête la lecture jusqu'à la réponse (une vérification après chaque partie) ;
  4. S'entraîner (10 min) : exercices du plus facile au plus difficile (reconnaître → construire → produire seul) ; environ 1 item sur 5 reprend une notion ancienne, marqué `"ancien": true` (badge « Notion déjà vue ») ;
  5. Retenir (2 min) : redire de mémoire à voix haute, puis `retenir` = 1 à 3 points « L'essentiel » ;
  6. Vérifier (4 min) : mini-quiz (80 %) puis bilan (« Vous savez maintenant », cartes ajoutées).
  - `regles` = cartes de règles `{"q", "r"}` (1 à 3), ajoutées aux cartes au bilan sans plafond (clé `<séance>#<n>`, liste dans `mots.json` → `regles`).
  - Les erreurs renvoient le mot en boîte 1 : il revient en priorité dans le Rappel suivant (carnet d'erreurs = « Points faibles » dans Progrès).
  - Séance pilote de cette structure : B-001 (en attente de l'essai par l'utilisateur). Les autres séances restent en 4 étapes (Rappel, Comprendre, S'entraîner, Vérifier) jusqu'à leur mise à niveau.
  - Une lettre seule est admise dans toutes les séances (hors relevé, sans voyelle).
- Illustrations (blocs de contenu) :
  - `{"t": "decomposition", "titre"?, "parties": [{"ar", "fr"}], "sens"?, "note"?}` = schéma mot à mot (ou syllabe par syllabe) ;
  - `{"t": "carte", "centre"?, "fr", "branches": [{"titre", "items": [1 à 5]}]}` = carte mentale (2 à 10 branches), en fin de leçon pour la synthèse.
  - Pilotes : B-001 (3 schémas + carte mentale), A-015 (carte des familles de lettres).
- Alphabet : `app/content/fr/alphabet.json` = fiches des 29 lettres (nom, son, point d'articulation, tracé, attention, mot d'exemple pris dans le relevé) + familles de formes ; contrôlé par `build_contenu.py`. Écran Lexique → « L'alphabet » (`#/alphabet`, `#/alphabet/<n>`) : grille, carte mentale des familles, fiche par lettre (4 formes, 3 voyelles, mot, tracé au doigt). Dans les séances d'écriture, chaque tableau `formes` affiche aussi la fiche et le bouton « M'exercer à la tracer ».
- Page d'essai dans Claude (artefact privé « Mon arabe de Médine (essai) », slug b0c5b985-80cd-42c1-a1a5-270a21788029) : copie de `app/` sans service worker ni icônes, police Noto Naskh chargée depuis Google Fonts.
- Formats utiles :
  - un exercice peut porter un `indice` (affiché sous l'image) et sa propre `consigne` (remplace celle du groupe) ;
  - `fiche` peut être une liste ;
  - exercice `libre` avec `audio` = dictée (bouton « Écouter ») ;
  - bloc de contenu `formes` : `{"t": "formes", "nom", "fr", "formes": [seule, début, milieu, fin]}` ;
  - séances d'écriture seulement : carte de lettre `{"ar": "ب", "cat": "lettre", "fr": ...}` ; lettres seules et syllabes de 2 lettres admises hors relevé.
- L'application ne reproduit pas le Coran : pour la Fātiḥa (écriture L13), elle renvoie au mushaf de l'utilisateur.
- Design (4 décembre 2026, demandé par l'utilisateur d'après des captures d'une autre appli, sans en reprendre nom ni images) :
  - style jaune et noir, cartes blanches arrondies, boutons « pilules » ; lecture et expression en vert (bulles de dialogue) ;
  - grammaire = « fiche de cours » : papier ligné, encre bleu marine, titres à empattements, marge rouge, encadrés « À retenir » ;
  - pendant une séance : barre de progression, ✕ pour quitter, « Étape n sur 6 » (4 pour les séances pas encore mises à niveau).
- Profil : au premier lancement, présentation puis création du profil (pseudo 2 à 20 caractères, rythme, date de départ). Profil gardé sur l'appareil (`etat.profil`), sans mot de passe ni serveur ; pseudo modifiable dans Réglages.
- Cinq châteaux, un par niveau (`app/chateaux.js`, dessins SVG originaux) : A sable (lettres), B bois (bases, Tome 1), C pierre (Tome 2), D or (Tome 3), E lumière (Tome 4). Les révisions R comptent pour le château où elles tombent. Le fond de l'appli et la couleur des étapes du chemin suivent le château en cours.
- Accueil : frise des 5 châteaux, carte « Reprendre », puis un chemin d'étapes par château et par semaine. **Toutes les séances sont libres d'accès** (demande du 5 décembre 2026) ; séance faite = rond **vert** ✓ (aussi en vert dans Cartes et Progrès) ; la première non faite = ▶ conseillée.
- Cartes : « À réviser aujourd'hui » + mots par séance ; « Entraînement » (séance faite) = révision libre qui ne change pas le calendrier des cartes.
- Règles : seules les révisions de cartes font monter un mot ; une erreur d'exercice le renvoie en boîte 1. Mots « essentiels » (mis en cartes) = vus dans au moins 2 leçons de langue, ou mots grammaticaux.

## Prochaine étape suggérée
1. ~~Faire trancher les décisions ouvertes~~ (fait).
2. Trier `banque_tout_a_revoir.json` (en cours, leçon par leçon).
3. Concevoir le format du contenu de l'application (leçons, exercices, corrigés, cartes), généré à partir des fiches, avec du texte original.
4. Construire l'unité pilote (fait : B-001, B-002), la faire valider par l'utilisateur, puis étendre.
