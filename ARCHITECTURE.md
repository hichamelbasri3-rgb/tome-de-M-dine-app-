# ARCHITECTURE : code, données et commandes de MADINA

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
| `app/content/fr/` | Contenu : `seances/`, `epreuves/`, `alphabet.json`, `grammaire.json`, `hors_livre.json` (source de construction lue par `build_contenu.py`, ni chargée ni précachée par l'appli, qui lit ces mots dans `mots.json` : ne pas supprimer) ; `index.json` et `mots.json` sont générés |
| `inventaire/` | Relevé des quatre tomes : fiches JSON, banque de mots (source des mots admis) |
| `scripts/` | Contrôles et générateurs : `build_contenu.py`, `check_fiches.py`, `build_bank.py`, `test_v4.py`, `test_profils.py`, `bilan_seances.py`, `duree.py`, `build_icones.py`, `zoom.py`, `pairs.py`, `autonomie.py` |
| `tests/` | Navigateur : `recette.js`, `e2e.js`, `affichage.js`, `captures.js`, `captures_pilotes.js`, `fixtures/` |
| `work/` | Scripts de travail rejouables : `work/cahier/`, `work/v4/`, outils du relevé |
| `docs/` | Rapports et preuves (`docs/v2`, `docs/v4`), audits (`docs/audits`) |

## Fichiers principaux de l'application
| Fichier | Rôle |
|---|---|
| `app/index.html` | Page unique, charge les scripts |
| `app/app.js` | Écrans, navigation (table `ESPACES` : menu Accueil, Alphabet, Séances, Révision, Profil ; MAD-013), séances, révisions R (`composerRevision`), état et sauvegarde |
| `app/logic.js` | Calculs sans écran : pistes d'une fiche de lettre (`pistesLettre`, = `pistes_lettre` de `sons.py`), cartes (`reviser`), calendrier (`planifier`), série, translittération, comparaison des réponses, migrations, agenda `.ics` ; testé par `app/*.test.mjs` |
| `app/lecteur.js` | Lecteur commun (MAD-011) : **fichiers intégrés seulement**, jamais la voix de l'appareil ; clé texte → fichier `cle()` (même règle que `scripts/sons.py`) ; simple, lent, dictée, dialogue (×3 retiré, MAD-013) ; raisons d'échec `absent`, `illisible` ; tests `app/lecteur.test.mjs` (voix piégée, jamais appelée) |
| `app/sons/`, `app/content/fr/sons.json` | Sons intégrés (MAD-011) : un fichier par cible écoutable (alphabet, séances A, B, R, épreuve, Lexique), une seule voix de femme (F, VoxCPM2 ; Piper retiré, synthèse arrêtée le 18 décembre 2026, le propriétaire enregistre), tous **provisoires** jusqu'à l'écoute humaine (MAD-004) ; produits et vérifiés par `scripts/sons.py` ; inventaire `docs/audits/MAD-011_inventaire.csv`, couverture `docs/audits/MAD-011_couverture.md` |
| `app/sw.js` | Service worker : hors ligne, cache `VERSION` (à changer à chaque mise à jour), cache `madina-rappel` ; met en cache tous les fichiers de `sons.json` ; sert les requêtes par morceaux (206, Safari) |
| `app/style.css` | Charte MADINA, thèmes clair et sombre, taille de l'arabe |
| `app/chateaux.js`, `app/dessins.js`, `app/icones.js` | Dessins SVG originaux ; `icones.js` est généré par `scripts/build_icones.py` |

## Données sur l'appareil
- État dans `localStorage`, clé `mam_v1` (`etatVide()` dans `app/app.js`) :
  - profil, réglages, séances (tentatives, verdict) ;
  - cartes (boîte, échéance), erreurs, raisons par compétence ;
  - tests, série, séance en cours ;
  - `journal` (P-02, MAD-015) : une entrée par réponse notée `[horodatage ms, mot, note -1..3, boîte avant, boîte après, modalité, latence en ds]`, 5 000 au plus (`journalResume` : nombre, justes, depuis, des entrées sorties), fusionné entre onglets ;
  - `lettres` (P-06) : `{ lettre: { ok, ko, dernierKo } }` de l'entraînement des lettres (`#/lettres`), qui pondère le tirage.
- Copies de secours :
  - `mam_v1_illisible` : état illisible gardé, exportable ;
  - `mam_v1_avant_import` : état d'avant une restauration.
- Sauvegarde et restauration : `exporter()` et `importer()` dans `app/app.js` (fichier JSON, rubriques contrôlées à l'import).
- `navigator.storage.persist()` est demandé, et `persisted()` lu : Réglages → Sauvegarde dit si la progression est protégée, non garantie ou à risque (iPhone/iPad non installé, 7 jours), avec les gestes à faire (`etatProtection` dans `logic.js`).
- Export des mots pour Anki ou un tableur (P-11) : TSV avec en-têtes Anki (`exportAnki`), sans donnée personnelle.
- Migrations : `completer()` dans `app/app.js`.
  - Elle complète toute sauvegarde chargée ou importée sans rien perdre : jours d'étude, délais, cartes « acquises », séances au format 2, raisons par compétence.
  - Toute nouvelle rubrique y passe.

## Hors ligne
- `app/sw.js` met en cache les fichiers de l'appli sous `VERSION`, téléchargés à neuf (`cache: 'reload'`, sans le cache HTTP du navigateur). Sans nouvelle `VERSION`, une installation existante garde l'ancien code : le cas `MAJ` le vérifie (`MAJ_DEPUIS=<commit>`, 9de4849 par défaut).
- Une mise à jour est refusée si un fichier manque (sons compris : la liste vient de `sons.json`, rien à recopier dans `sw.js`).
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
| Un son (nouveau texte arabe, synthèse, import d'un enregistrement, validation humaine) | `scripts/sons.py inventaire` puis `fabriquer --modele <onnx>` (ou `importer`, `valider`), `verifier --rapport` ; `build_contenu.py` refuse toute cible sans son |
| Le relevé des livres | `inventaire/` (+ `scripts/check_fiches.py`, `build_bank.py`) |

## Commandes
| Contrôle | Commande | Attendu |
|---|---|---|
| Contenu | `python3 -I scripts/build_contenu.py` | `problemes: aucun` |
| Chiffres d'état | `python3 -I scripts/chiffres.py` (écrit le bloc de `STATUS.md`) ; `--verifier` avant chaque livraison | « conformes » |
| Défauts provoqués V4 | `python3 -I scripts/test_v4.py` | 0 échec |
| Refus par type de séance | `python3 -I scripts/test_profils.py` | 0 échec |
| Unitaires | `node --test app/*.test.mjs` | 0 échec |
| Serveur local | `(cd app && python3 -m http.server 8765)` | pour les essais suivants |
| Recette | `node tests/recette.js` (T01-T20) ; `node tests/recette.js <cas>` (V…, L…, V4…, G5revision, F1…, MAD…, liste complète : `docs/audits/preuves_MAD-009/contre_audit2/liste_cas.txt`) | tout réussi |
| Affichage | `node tests/affichage.js` (`SEANCES=` pour les albums) | 0 défaut (dont zones à toucher < 44 px, sauf mots touchables d’une phrase) |
| Essai complet | `node tests/e2e.js` ; `TELEPHONE="iPhone SE" node tests/e2e.js` | FIN sans erreur ; sonde MAD-010 : 0 appel au micro, aucune invitation à parler ; sonde MAD-011 : 0 appel à la voix de l'appareil, 0 « son indisponible » |
| Captures | `node tests/captures.js <dossier> [noms]` ; `IDS=… ETIQUETTE=… node tests/captures_pilotes.js` | images |
| Sons intégrés | `python3 -I scripts/sons.py test` ; `python3 -I scripts/sons.py verifier --rapport` ; `python3 -I scripts/test_sons.py` (pannes provoquées : piste supprimée, fichier corrompu, muet, texte faux, son sans cible, séance sans son) | cas justes ; `problemes: aucun` (prévus, décodables, approuvés comptés à part) ; 0 échec |
| Bilan par séance | `python3 -I scripts/bilan_seances.py` | `docs/bilan_seances.md` |

## Limites connues
- Non vérifiable dans l'environnement de Claude Code : Safari, vrais téléphones, écoute humaine des sons, lecteur d'écran, vrai changement de jour, essai à dix personnes.
- Pas d'intégration continue (GitHub Actions) : tâche MAD-003.

## Le relevé (`inventaire/`), état au 2 décembre 2026
- Relevé terminé : les 4 tomes, tous les livres. Tout a été vérifié au zoom (200-300 dpi).
- `inventaire/` contient 172 fichiers et 359 fiches (une fiche par leçon), plus `echantillon.json` (4 fiches : lecture T1 U1 L1-L2, grammaire T1 L1-L2, à compter dans le relevé). Tous passent le contrôle.
- `inventaire/banque_tout.json` :
  - 11 568 mots voyellés uniques (T1 1 990 · T2 5 242 · T3 3 446 · T4 890) ;
  - pour chaque mot : les fiches où il apparaît, les tomes, la fiche de première apparition.
- `inventaire/banque_tout_a_revoir.json` : 690 groupes « même mot, voyelles différentes » et 212 cas « catégories différentes ». On les trie leçon par leçon, au fur et à mesure de la construction : décisions dans `inventaire/banque_tout_a_revoir_tri.json` (variante → `forme_retenue`, ou mots distincts). Le contrôle refuse un mot de séance écrit autrement que la forme retenue.
- Manque connu : la « seconde partie » du tawhid T3, annoncée dans le livre, est absente des archives.
- Trois références de versets imprimées paraissent douteuses : الإسراء ١١ (fiqh T3 p. 43), الأنعام ١٤٤ (p. 58), البقرة ٢٦٨ (p. 33). Sans objet depuis le 5 décembre 2026 : aucune référence de verset n'entre dans l'application ; elles restent telles qu'imprimées dans le relevé.

## Format d'une fiche du relevé (JSON)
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

## Outils du relevé
- Contrôler un fichier : `python3 -I scripts/check_fiches.py inventaire/<fichier>.json`. Résultat attendu : `problemes: aucun`.
- Reconstruire la banque : `cd inventaire && python3 -I ../scripts/build_bank.py tout`.
- Rendre une page de PDF pour la lire : `python3 -I scripts/zoom.py <pdf> <page> <dossier_sortie> 200 1`.
- `work/resolve.py` et `work/note.py` : petits outils pour clore un point de `a_verifier`.
- Lancer Python avec `-I`. Pour modifier un JSON contenant de l'arabe, passer par un petit script Python plutôt que par une édition texte.

## Application : fichiers, séances, formats
- `app/` : l'application web installable (PWA), sans outil de construction : `index.html`, `style.css`, `app.js` (écrans), `chateaux.js` (dessins des châteaux), `logic.js` (calculs : cartes, calendrier, série, translittération), `sw.js` (hors ligne), `manifest.webmanifest`, icônes.
- `app/content/fr/seances/<id>.json` : une séance = un fichier (contenu **original**). Les numéros `n` suivent `docs/programme_54_semaines.md` (B-001 = séance 16, première de la semaine 4).
- Après tout ajout ou modification de séance : `python3 -I scripts/build_contenu.py` (contrôle + génère `index.json` et `mots.json`). Résultat attendu : `problemes: aucun`. Puis changer `VERSION` dans `app/sw.js`.
- Tests : `node --test app/logic.test.mjs` ; essai complet dans un navigateur : `(cd app && python3 -m http.server 8765)` puis `node tests/e2e.js` (joue toutes les séances de `index.json`, une par « jour ») ; `TELEPHONE="iPhone SE" node tests/e2e.js` (ou « Galaxy S9+ », « Pixel 7 »…) rejoue tout avec l'écran, le doigt et le navigateur d'un téléphone (Chromium seulement : Safari ne peut pas être essayé ici). En cas d'échec, capture `ECHEC.png`.
- Séances construites : 26 (A-001 à A-015, B-001 à B-006, R-001 à R-005 dont les révisions composées à l'ouverture) : en attente de l'essai par l'utilisateur.
  - Module A (alphabet) : A-001 à A-014 = leçons d'écriture T1 L1 à L14 ; A-015 = L15-16 (و ي, ة) + bilan de l'alphabet (le module compte 15 places).
  - B-001, B-002 (grammaire L1 « Ceci »), B-003 (grammaire L2 « Cela »), B-004 (lecture T1 U1 L1-L2), B-005 (expression 1).
  - B-006 (séance 21, semaine 5, 6 décembre 2026) : grammaire L3, 1re partie, l'article الْـ et la phrase nominale (مُبْتَدَأ, خَبَر), 12 adjectifs ; premier essai du guide ci-dessous. La 2e partie (B-007) traitera des lettres solaires et lunaires et des autres adjectifs de la leçon.
  - R-001 à R-005 (semaine 15, séances 71-75) : révisions du tome 1 et test de fin de château (voir plus bas).
- Séances de révision (module R, `"type": "revision"`) : pas de fiche ni de texte propre ; `"source": {"modules", "types"?, "lecons"?: [de, à], "test"?: true}`. À l'ouverture, l'appli compose la séance à partir des séances déjà construites : Rappel = cartes faibles de ces séances (20 au plus), Comprendre = « L'essentiel » de chaque séance + lien « Refaire », S'entraîner = 12 exercices (ceux des mots ratés d'abord), Vérifier = 10 questions de quiz. Test (`test: true`) = 30 questions réparties par type de cours, sans exercice libre ; score par type gardé dans `etat.tests` ; 80 % = « château bâti », rien n'est bloqué.
- Illustrations (blocs de contenu) :
  - `{"t": "decomposition", "titre"?, "parties": [{"ar", "fr"}], "sens"?, "note"?}` = schéma mot à mot (ou syllabe par syllabe) ;
  - `{"t": "carte", "centre"?, "fr", "branches": [{"titre", "items": [1 à 5]}]}` = carte mentale (2 à 10 branches), en fin de leçon pour la synthèse.
  - Pilotes : B-001 (3 schémas + carte mentale), A-015 (carte des familles de lettres).
- Alphabet : `app/content/fr/alphabet.json` = fiches des 29 lettres (nom, son, point d'articulation, tracé, attention, mot d'exemple pris dans le relevé) + familles de formes ; contrôlé par `build_contenu.py`. Écran Lexique → « L'alphabet » (`#/alphabet`, `#/alphabet/<n>`) : grille, carte mentale des familles, fiche par lettre (4 formes, 3 voyelles, mot, tracé au doigt). Dans les séances d'écriture, chaque tableau `formes` affiche aussi la fiche et le bouton « M'exercer à la tracer ».
- Page d'essai dans Claude (artefact privé « Mon arabe de Médine (essai) », titre à garder tel quel pour le retrouver, slug b0c5b985-80cd-42c1-a1a5-270a21788029) : copie de `app/` sans service worker, manifeste ni icônes ; polices locales (`fonts/`) et Google Fonts en secours ; `index.html` porte une balise `claude:search`. La page refuse plus de 512 fichiers : les sons sont regroupés dans `sons/paquet.mp3` (+ `sons/paquet.json`, position de chaque fichier), et `essai-sons.js` remet à l'appli l'extrait de chaque `new Audio('sons/…')`. Tout est construit par `python3 -I work/page_essai/construire.py DOSSIER`, puis envoyé avec `publish_files` en mode « replace » (52 fichiers). Dernière mise à jour : 18 décembre 2026 (voir `STATUS.md`).
- Formats utiles :
  - un exercice peut porter un `indice` (affiché sous l'image) et sa propre `consigne` (remplace celle du groupe) ;
  - `fiche` peut être une liste ;
  - exercice `libre` avec `audio` = dictée (bouton « Écouter ») ;
  - bloc de contenu `formes` : `{"t": "formes", "nom", "fr", "formes": [seule, début, milieu, fin]}` ;

## Écrans, charte et moteur
- L'application ne reproduit pas le Coran : pour la Fātiḥa (écriture L13), elle renvoie au mushaf de l'utilisateur.
- **Charte MADINA** (6 décembre 2026, d'après l'identité visuelle fournie par l'utilisateur, adaptée sans changer l'organisation de l'appli : châteaux, 6 étapes, onglets gardés) :
  - couleurs : ivoire `#f8f7f2` (fond), vert pétrole `#102d32` (texte, titres, boutons principaux ; variable `--encre`), émeraude `#246b61` (action, progression ; variable `--lapis`), or mat `#c5a36a` (distinction, certificats) ; ajoutées : vert `#1f7a55` (juste), brique `#b3402e` (faux), catégories de cours `--t-ecriture`, `--t-grammaire`, `--t-lecture`, `--t-expression`, `--t-revision` ; sombre : fond `#0b1f23`, cartes `#102d32`, texte ivoire, accents émeraude clair et or ;
  - cartes 16 px de rayon, boutons 12 px, contours fins, ombres légères ;
  - polices intégrées (SIL OFL, `app/fonts/`) : Source Serif 4 (titres et certificat), Inter (interface), Scheherazade New (tout l'arabe affiché, MAD-019) et Noto Naskh Arabic (repli, lettres à tracer) ;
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
  - **Sortes de cartes** : boîtes 1-2 arabe → français ; dès la boîte 3, tirage entre arabe → français, français → arabe écrit (lettres à toucher, comparées sans voyelles ; expression de plus de 12 lettres = à retrouver de mémoire, en silence, carte `fr-ar-oral`, nom historique) et écoute → sens (si voix arabe) ; dès la boîte 4, phrase à trou (nos phrases d'exemple : `mots.json` → `phrases`, extraites par `build_contenu.py`).
  - Rappel d'une séance : au plus 20 cartes par tranche de 30 min (au moins 10) ; le reste se fait dans l'onglet Révision. Plafond du jour (30 pour un nouveau profil depuis MAD-018, 60 avant) et mots nouveaux (10) inchangés.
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
  - **Son** (MAD-011) : fichiers intégrés seulement (`app/sons/`), aucune voix de l'appareil ; Réglages → Son : vitesse (Lente, Normale, Rapide), lecture automatique, diagnostic « Tester le son » ; une lettre seule ou une liste de lettres se lit par les noms, un mot coupé par la tatouil se lit entier (`aJouer` dans `app.js`, `jouable` dans `sons.py`) ; son absent ou illisible : « son indisponible », aucune écoute créditée (F1). **MAD-013** : un texte de plus d'un mot (phrase, texte d'album, réplique, liste de noms de lettres) n'a **aucun son** : ni bouton, ni lent, ni « indisponible », ni toucher, ni lecture automatique (`phrase()` dans `app.js` = `exclusion()` de `sons.py`) ; `build_contenu.py` refuse un `audio` de plus d'un mot.
  - **Fiche de lettre** (MAD-013) : bloc « Écouter » = les pistes de `pistes_lettre` dans l'ordre : le nom, les 7 positions (rangée des brèves َ ُ ِ, rangée des longues, soukoun أَ…ْ), puis un bloc « Tanwīn et chadda » ; ا (بَا تَا سَا) et ء (أَ أُ إِ ; آ أُو إِي ; بَأْ) adaptés ; chaque case (`caseSon`) est un bouton de 44 px au moins ; la série « Son » des séances reprend les 7 positions.
  - **Menu** (MAD-013) : Accueil, Alphabet, Séances (avec l'Album), Révision (cartes, puis Mes erreurs, Lexique, tableaux de grammaire), Profil (acquis, erreurs, réglages, sauvegardes, crédits, certificats) ; les anciennes adresses (`#/vocabulaire`, `#/lexique`…) restent valables.
- **Écouter partout** (6 décembre 2026, comme Anki ; sons intégrés depuis MAD-011) : tout mot arabe affiché se lit en le touchant (une phrase non, MAD-013) (classe `ecoutable`, posée par `rendreEcoutable()` ; pas dans les boutons, champs, réponses à trouver ni phrases à trou) ; réglage `lectureAuto` (Réglages → Son, coché par défaut) : une carte est lue dès qu'elle apparaît (arabe → français) et quand la réponse s'affiche.
- **Rappels** (Réglages → Rappels) : sans serveur, un iPhone ne laisse pas une appli web envoyer seule une notification à heure fixe ; le rappel passe donc par l'agenda du téléphone : fichier `.ics` (`agendaIcs()` dans `logic.js` : rendez-vous répété sur les jours d'étude, heure `rappelHeure`, alarme `rappelAvance`, texte `rappelTitre`) ou lien Google Agenda (`lienGoogleAgenda()`). Après une absence de `absenceJours` jours : message « Bon retour » à l'Accueil (tous les téléphones) et, si `absenceNotif`, notification envoyée par `sw.js` (synchronisation périodique : Android, appli installée, moment choisi par le téléphone ; le dernier jour d'étude est laissé au service worker dans le cache `madina-rappel`).
- **Certificats** (`#/certificat/<château>`, liste dans Progrès) : un par château ; A = ses séances toutes faites ; B à E = test de fin de château réussi à 80 % (date de première réussite `reussiLe` et meilleur score `meilleur` gardés dans `etat.tests`). Prénom et nom saisis par l'utilisateur (`etat.profil.prenom`, `nom`), A4 paysage dessiné sur une toile (`dessinerCertificat()`), téléchargé en PDF (`pdfDepuisJpeg()`, écrit sans bibliothèque) ou en image ; tampon de l'appli (`dessinerTampon()`, à remplacer par le logo) ; mention « sans valeur de diplôme, application indépendante, non affiliée à l'Université islamique de Médine ».
- Règles : seules les révisions de cartes font monter un mot ; une erreur d'exercice le renvoie en boîte 1. Mots « essentiels » (mis en cartes) = vus dans au moins 2 leçons de langue, ou mots grammaticaux.

## Fonctions construites le 6 décembre 2026
Ce qui a été construit :
- **Six nouvelles formes d'exercice**, contrôlées par `build_contenu.py` :
  - `ecrire` (`rep`) : écrire un mot avec des lettres à toucher (dictée si `audio`) ;
  - `erreur` (`mots`, `faux`, `choix`, `rep`) : toucher le mot faux, puis choisir sa correction ;
  - `tri` (`colonnes`, `elements: [[texte, n° de colonne]]`) : ranger en colonnes ;
  - `oral` (`modele`, `question`?) : nom historique (MAD-010, sans parole) : écouter (ou lire, sans son) le modèle, le masquer avec sa transcription (« Masquer le modèle et écrire de mémoire ») puis l'écrire de mémoire, ou écouter la question puis écrire sa réponse (clavier ou papier), et comparer au modèle expliqué ;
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
- **Sans parole ni micro** (MAD-010, décision du 14 décembre 2026) : aucune demande d'accès au micro ; `build_contenu.py` refuse toute invitation à dire, répéter, lire à voix haute ou s'enregistrer dans une séance (`PAROLE`) ; la modalité `prononciation` n'est plus qu'un nom historique (rappel de mémoire autoévalué d'une expression longue) pour les profils existants.
- **Feuille d'écriture** à imprimer (PDF A4), depuis chaque tableau de formes.

## Identifiants, compétences, contrôles (cahier, V4)
- Réponses écrites (P-09, MAD-015) : normalisation avant comparaison = `nettoyerSaisie` puis, pour les critères, lettres seules avec `souple` (أ إ آ ء → ا, ؤ → و, ئ ى → ي, ة → ه) ; l'orthographe exacte est jugée par `comparerLettres` selon `mode` (`lettres`, `orthographe`, `vocalisation`). Variantes admises : `variantes` = autres réponses écrites (`libre`, liste de textes) ou autres ordres des mêmes mots (`ordre`, liste de listes, contrôlée au build). Retour gradué : « Juste », « Juste (forme admise) » ou « Ordre admis lui aussi », sinon l'écart typé (lettres manquantes, en trop, à revoir). `ecrire` (lettres imposées) n'a qu'une réponse.
- Provenance : chaque séance A/B déclare sa `fiche` du relevé et chaque mot sa forme `releve` ; le build refuse une séance sans fiche ou un mot absent de sa fiche ; les textes sont originaux (`AGENTS.md`). Licence du contenu : non choisie (décision du propriétaire).
- Charge B (P-08, décision du propriétaire du 24 décembre 2026) : au plus 8 mots nouveaux en carte par séance B (`CHARGE_B_MAX`, bloquant) ; le surplus reste dans la séance en découverte (`"carte": false`), choisi par `work/mad015_charge_b.py` (mots grammaticaux, puis les plus travaillés dans la séance, puis les plus fréquents dans le livre).
- Intercalage (P-03) : `entrelacer(items, anciens)` (`logic.js`) ajoute à « S'entraîner » des exercices des séances du même module déjà faites (4 dernières), jusqu'à 1 item sur 5 ; ils sont hors de la tentative de la séance (`_mele`) et le parcours approfondi ne les redonne pas.
- Licence du contenu : aucune pour l'instant (décision du propriétaire, 24 décembre 2026).
- Chaque question évaluée a un identifiant stable (`<séance>.q<n>`, `.e<g>.<n>`, `.v<n>`, `.r<n>`, `.d`) et une compétence (`comp`, déclarée dans `competences` ; la compétence centrale dans `competence`). Une séance est validée à 80 % de réponses exactes **et** compétence centrale réussie au quiz ; moins de 3/4 de réponses vérifiables = résultat « partiel ». Un item raté revient une fois en fin d'étape. Mes erreurs → « Compétences à reprendre ».
- Réglages → Cartes → « Délais de révision » : validés (par défaut) ou « essai du cahier ». Bouton « M'arrêter ici pour aujourd'hui » après Comprendre (rythme 15 min).
- Album : `album.questions` = 3 questions (qcm ou vf), contrôlées.
- Recette : `node tests/recette.js` (T01 à T20) ; démonstrations nommées : `node tests/recette.js L3 L4 L4routes L5album` ; `DETAIL=1` donne la pile d'erreur. Captures : `node tests/captures.js <dossier> [noms]`.
- Non vérifiable ici : Safari, vrais téléphones, écoute humaine des sons, lecteur d'écran, vrai changement de jour, essai à dix personnes.
- Contrôles : `build_contenu.py` → `controler_v4`, P03 et P13 (dans l'ordre des écrans depuis MAD-001 : leçon, exemples, exercices, « À vous de jouer », album, quiz) ; `python3 -I scripts/test_v4.py` (défauts provoqués) ; `node tests/affichage.js` (5J) ; `node tests/captures_pilotes.js` ; recette V4volets, V4album, V4d9, V4lettres.
