# CHANGELOG : historique de MADINA

Du plus récent au plus ancien. Détails et preuves dans `docs/`.

## 24 décembre 2026 : MAD-019, police arabe et mise en page des textes (dans `main`, rien publié)
- Demande du propriétaire : « La police arabe est pas bonne », « il faut espacer mettre des majuscules et sauter des ligne si nécessaire ».
- Tout l'arabe affiché passe en Scheherazade New (SIL OFL, graisses 500 et 700) ; Amiri retirée ; arabe dans une phrase française : 24 à 28 px au lieu de 20 à 24.
- Textes, corrigés, conseils, aides : une phrase par ligne, avec majuscule. Consignes : amorce, question, note (`lignesTexte`, `lignesConsigne` dans `app/logic.js`).
- Neuf énumérations denses mises en liste ; 17 « ؟. » corrigés et désormais refusés par `build_contenu.py`.

## 24 décembre 2026 : MAD-018, tri du document « hors audio » (dans `main`, rien publié)
- Contenu : sens faux de quatre mots de découverte, forme fautive retirée, ponctuation des corrigés B, translittération, vrai/faux 25 / 25, compétences de A-005, A-013 et A-014, lettres proposées avant leur leçon (ء, ك), énoncé EPR-A.q8.
- Révision : 30 cartes par jour par défaut (nouveaux profils), reprise de 12 cartes après 7 jours d'absence, mots en attente introduits aussi depuis Révision.
- Progrès : réussite calculée sur les cartes seules, oublis des 30 derniers jours ; seuil du quiz dit en réponses ; révisions numérotées 22 à 25 ; export Anki sans colonne Son.
- Contrôles ajoutés dans `build_contenu.py` ; contrôle automatique GitHub `controles.yml` ; `app/mad018.test.mjs`, cas `MAD018`. Ce qui est écarté et pourquoi : `docs/audits/MAD-018_tri.md`.

## 24 décembre 2026 : MAD-017, accompagnement pas à pas (dans `main`, rien publié)
- Devinettes retirées des 21 séances ; celle de B-006 est devenue un exercice après la leçon (`B-006.e10.1`).
- Rappel : 2 questions sur la séance d'avant et 1 plus ancienne, prises dans les séances déjà faites (`rappelAncien`, `app/app.js`).
- Exercices rangés du plus guidé au plus autonome ; premier exemple de chaque notion montré résolu.
- Après une erreur : essai aidé (deux choix, début de la réponse, conseil), puis essai sans aide ; ton encourageant, ocre au lieu du rouge, plus de secousse.
- A-015 et B-001 à B-006 en deux jours ; le jour 2 s'ouvre sur les cartes dues et les vérifications du jour 1.
- Contrôles ajoutés dans `build_contenu.py` ; tests `app/mad017.test.mjs`, cas `MAD017`.

## 24 décembre 2026 : MAD-016, refonte « 5 étoiles » (dans `main`, rien publié)
- Demande du propriétaire : « trop d'erreurs de contenu », « appli 1 étoile », carte blanche. `muse` fusionnée dans `main`.
- Séances A : A-001 rebâtie sur des mots avec ب (بَابٌ, بَيْتٌ, بَارِدٌ, كِتَابٌ, كَلْبٌ, بَرِيدٌ, ثَوْبٌ) ; règle fausse après ا corrigée dans deux conseils ; point de ج « à l'intérieur » partout ; ح « sans raclement » ; ه du début « côte à côte » ; chadda montrée sur جَيِّدٌ, جِدًّا, حَادٌّ (plus سُكَّرٌ) ; A-011 : dictée et album avec ف ou ق ; notes « à relire par un arabophone » retirées du texte de l'élève.
- Alphabet : accents français rétablis, lettres proches par la forme corrigées.
- Séances B, grammaire, EPR-A : corrigés, choix ambigus, conseils hors sujet, jargon (détail : reprise). Aucune faute trouvée dans l'arabe.
- Séance : une idée par écran, « Continuer » toujours en bas, « Précédent », exemples à chercher puis dévoiler, détails repliés, bilan simplifié ; conseil affiché seulement après une erreur.
- Autres écrans : première leçon en une touche, sans formulaire ; une action et un message au plus sur l'Accueil ; seules les séances disponibles sont montrées et comptées ; Progrès, Réglages, Alphabet et Révision repliés.
- Rien n'est mêlé aux exercices avant A-005 ; rythme de révision proposé seulement après une première révision.
- Tests : `ecrans.test.mjs`, cas `MAD016ecrans` et `MAD016seance`, écrans de séance dans `affichage.js` ; `B_reprise` et `G1bdecouverte` corrigés (défauts des tests, pas de l'appli).

## 24 décembre 2026 : MAD-015, propositions du « Document unique » (branche `muse`, non fusionnée, rien publié)
- P-05 : Réglages → Sauvegarde dit si la progression est protégée (`persisted()` lu), non garantie ou à risque (iPhone/iPad non installé, 7 jours), avec les gestes (installer, exporter) ; « Changer d'appareil, en 3 étapes ».
- P-02 : journal local de chaque réponse notée (mot, note, boîtes avant/après, modalité, latence), 5 000 entrées au plus, fusionné entre onglets, exporté et contrôlé à l'import. P-13 : Progrès → « Mémoire » (réussite par compétence, mots les plus oubliés), sans points ni classement.
- P-11 : export TSV des mots en carte pour Anki ou un tableur (en-têtes Anki, aucune donnée personnelle).
- P-06 : « S'entraîner sur les lettres » (`#/lettres`) : son → lettre, lettre → nom, nom → forme selon la position, syllabe lue puis vérifiée à l'écoute ; tirage pondéré par les erreurs du jour et anciennes ; première réponse comptée.
- P-09 : « Juste (forme admise) » pour une variante de réponse libre ; autres ordres admis pour « Remettre dans l'ordre » (`variantes`, contrôlées au build) ; normalisation et provenance documentées (`fiche` + `releve`, déjà exigés).
- P-08 (décision du propriétaire) : 8 mots nouveaux en carte au plus par séance B ; 20 mots (4 par séance B-001, B-002, B-004, B-005, B-006) restent dans la séance en découverte (`"carte": false`, choix par `work/mad015_charge_b.py`) ; contrôle bloquant au build.
- P-03 / lot 4.3 (règle choisie, accord du propriétaire) : « S'entraîner » mêle jusqu'à 1 item sur 5 venant des séances du même module déjà faites (`entrelacer`), jamais en premier, hors de la tentative de la séance ; le parcours approfondi ne les redonne pas.
- Licence du contenu : aucune pour l'instant (propriétaire).
- Non faits : P-01, P-04, P-07, P-12 (audio ou précache, exclus) ; rappel d'ouverture et ancien item au quiz (P-03, non faits) ; P-10 déjà fait en MAD-014 ; P-14, P-15 (différés par le document).

## 24 décembre 2026 : MAD-014, missions de correction sauf audio (branche `muse`, non fusionnée, rien publié)
- Lot 1 : séance inconnue d'une sauvegarde gardée sans être comptée ; cas recette MUSE (réglages corrompus, import après EPR-A, tout effacer, ة/ى « à venir », séance sans fichier, deux onglets).
- Lot 3 : `scripts/chiffres.py` écrit et vérifie les chiffres de STATUS ; R-001 à R-005 « sur les séances disponibles » ; R-002 vide masquée ; test annoncé comme diagnostic partiel ; `hors_livre.json` documenté.
- Lot 4 : A-015.v3 sans ambiguïté ; contrôle « chadda sans voyelle » ; formes au féminin en regard dans B-005 (non évaluées, relecture arabophone à faire) ; translittération `ʾ` ; page « Lire la translittération » ; pluriel interrogé seulement s'il a été vu ; cartes de règles A-012, A-014, B-004 ; tanwīn des formules expliqué.
- Lot 5 : direction artistique « Manuscrit contemporain » généralisée ; Manrope retirée ; grille des lettres en filets, lettres non liées en pointillés ; châteaux sur fond ivoire.
- Lot 6 : zones < 44 px bloquantes dans le test d'affichage (grilles de jours pleine largeur à 320-360 px) ; tableau défilant atteignable au clavier, `th scope` ; canevas de tracé décrit ; Noto Naskh en woff2 sans perte (308 → 123 Ko, rendu identique) ; tailles de texte en rem (rendu identique) ; observateurs déconnectés au changement d'écran ; écran passif redessiné après fusion d'onglets. Aide de recette corrigée pour un tri raté (G5revision intermittent).
- Exclus (audio) : lot 2, 1.4, 1.5, 4.2, doublon طُلّاب. Non faits : émojis, intercalage, lots 7 et 8 (décisions du propriétaire) ; version de cache tirée du contenu (facultative).

## 24 décembre 2026 : revérification A (branche `muse`, non fusionnée, rien publié)
- Sauvegarde/progression : import après épreuve réparé, réglages validés et normalisés, copies illisibles horodatées en liste bornée, version future protégée, « Tout effacer » complet, restauration réversible.
- ة et ى : commande son « à venir » visible (2 fichiers à enregistrer, cibles 824) ; erreurs de chargement dites avec réessai ; service worker limité à son cache, échec d'installation signalé, mise à jour jamais pendant séance/épreuve/cartes ; cache `mam-2026-12-24-reverification-a`.
- Vérité documentaire : 822 fichiers / 824 cibles (les 979/89 douteux dataient d'avant la refonte) ; `verifier` relancé : 85 fautes. Unitaires 83/83.

## 18 décembre 2026 : MAD-013, suite : enregistrements du propriétaire, ergonomie
- Synthèse arrêtée : le propriétaire enregistre les 822 sons (liste en 17 parties : `docs/audits/MAD-013_a_enregistrer.html`) ; les sons actuels restent jusqu'à leur remplacement.
- Accueil : jours de suite, cartes à revoir et jours de la semaine juste sous le salut ; proposition des nouveaux délais déplacée en bas. Titre du niveau au-dessus du dessin du château (plus de chevauchement) ; mot العربية de l'écran d'accueil sur une plaque lisible.
- Fiche de lettre : grande lettre en tête ; bloc « Écouter » (nom + 7 positions) juste après les 4 formes. Son manquant : « à venir » (« indisponible » seulement si le chargement échoue).
- 5 sons de tanwīn utilisés par des séances (`L02.un`, `L03.un`, `L08.un`, `L12.un`, `L24.un`), retirés à tort avec les fiches, remis. Cas `MAD013` de la recette aligné sur les 7 positions. Cache `mam-2026-12-18-mad013-ux`.

## 18 décembre 2026 : MAD-013, voix F partout, fiches à 7 positions, appli simplifiée
- 979 sons en voix F (VoxCPM2, local) pour toutes les lettres et tous les mots ; Piper retiré ; crédits mis à jour. Plus aucun son de phrase ; 14 exercices de B-001 à B-006 réécrits en lecture ou traduction.
- Fiches de lettres : nom, 7 positions (َ ُ ِ, longues, soukoun), puis tanwīn et chadda ; ا et ء adaptés. Navigation Accueil / Alphabet / Séances / Révision / Profil ; ×3 retiré ; 6 scripts morts supprimés.
- `scripts/sons.py produire` : contrôles automatiques, jusqu'à 5 seeds (15 pour une paire brève/longue), aucun étirement ; 89 sons douteux listés dans `docs/audits/MAD-013_ecoute.html` ; 10 paires brève/longue refusées par `verifier`, à juger à l'oreille.
- Compte rendu : `docs/audits/MAD-013_livraison.md`. Cache `mam-2026-12-18-mad013-2`.

## 16 décembre 2026 : MAD-012, voix studio E et F (étude, aucun son de l'appli changé)
- Demande du propriétaire : voix plus professionnelle, son studio, plus standardisée. Voix E (présentateur) et F (présentatrice), référence choisie parmi 4 seeds (Whisper exact, hauteur la plus régulière), 41 tests et 9 séries chacune.
- Traitement studio en copie (`docs/audits/MAD-012_voix/studio/`) : niveau commun, coupe-bas, compression douce, crête −1 dBFS, aucun étirement (vérifié). Découpage des séries rendu insensible à un clic initial ; comptage des mots reconnus scripté.
- E : la plus uniforme ; F : hauteur la plus régulière ; toutes deux dosent mal brève et longue d'après les mesures. Choix à l'oreille attendu.
- Le propriétaire trouve F bien : essai F sur les 29 noms de lettres et 22 mots de l'appli (`docs/audits/MAD-012_voix/essai_F/`, MP3 d'écoute) ; 2 lettres reprises avec la seed 6607 ; options `--textes` et `--seed` ; le traitement studio couvre aussi les séries.

## 15 décembre 2026 : MAD-012, trois voix candidates VoxCPM2 (étude, aucun son de l'appli changé)
- VoxCPM2 (`openbmb/VoxCPM2`, révision épinglée par VoiceStudio) lancé en local sur processeur (pas de carte graphique), 30 étapes ; voix A, B, C par Voice Design, chacune clonée de sa propre référence pour 41 tests isolés et 9 séries découpées.
- Essais mesurés : 10 étapes et mode « consigne » écartés ; Whisper local comme indicateur. B écartée ; A (timbre stable) et C (mots et voyelles longues plus nets, son faible) à départager à l'oreille.
- Livraison : `docs/audits/MAD-012_livraison.md`, `docs/audits/MAD-012_voix/` (WAV 48 kHz, page locale `comparer.html`), `scripts/voix.py`.

## 14 décembre 2026 : page d'essai privée mise à jour (MAD-007)
- Sur `22b6d9c` (version `1797285303-62f8`), avec les 1 474 sons : la page refuse plus de 512 fichiers, les sons y sont regroupés (`sons/paquet.mp3`) et lus par `essai-sons.js`, sans changer le code de l'appli. Fabrication : `work/page_essai/construire.py`. La page reste privée.

## 14 décembre 2026 : MAD-011, audio intégré complet (une voix d'homme, aucune voix de l'appareil)
- Inventaire machine-lisible de tout l'arabe écoutable (`docs/audits/MAD-011_inventaire.csv`) : 1 474 cibles (alphabet, 26 séances, épreuve, Lexique, cartes, Mes erreurs) ; 61 exclusions justifiées (phrases à trou jamais lues, morceaux de mot, signes sans voyelles affichés seulement au toucher).
- 1 474 fichiers MP3 (17 Mo), une seule voix (Piper ClArTTS, homme, arabe classique), synthèse locale ; syllabes isolées : voyelle brève 0,15 s, longue 0,34 s ; tous **provisoires** jusqu'à l'écoute d'un arabophone (MAD-004). Échantillon : `docs/audits/MAD-011_echantillon/`.
- Lecteur exclusif : plus aucun appel à `speechSynthesis` ; son absent ou illisible : « son indisponible », réessai, aucune écoute créditée (F1). Lettre seule ou liste de lettres : on entend leur nom ; mot coupé par la tatouil : le mot entier.
- Haut-parleur à côté de chaque cible (zone de 44 px) ; Réglages → Son : vitesse, lecture automatique, « Tester le son ».
- Contrôle de livraison : `build_contenu.py` refuse toute cible sans son (texte, fichier, empreinte) ; `scripts/test_sons.py` provoque les pannes ; `sons.py verifier --rapport` (décodage, silence, brève/longue).
- Hors ligne : le service worker met en cache tout le catalogue (liste lue dans `sons.json`) et sert les requêtes par morceaux (206, Safari).
- Contenu : رِيالٌ → رِيَالٌ (fiche ا, voyelle manquante). Référentiel audio régénéré (698 pistes sur 699 lues par un fichier).
- Compte rendu : `docs/audits/MAD-011_livraison.md`. Cache `mam-2026-12-14-mad011-2`.

## 14 décembre 2026 : Astra, MAD-011 (cadrage audio)
- Diagnostic de `main` (`de52398`) : le lecteur dépend encore de la voix système faute de fichier ; les boutons sont masqués sans son. Seulement 29 MP3 du pilote A-004, 3/29 noms de lettres, 0/79 mots distincts des fiches alphabet. Page d'essai toujours sur `3e5b655` d'après le relais.
- Décision du propriétaire : fichiers audio intégrés, une voix masculine neutre, jamais la voix du téléphone ; boutons adjacents et couverture de toutes les séances existantes. MAD-011 PRÊT/P0 (voir `TASKS.md` et `docs/audits/MAD-011_diagnostic_audio.md`). Documentation seulement : aucune correction du code, nouvelle leçon, dépense ou publication. Tests des corrections MAD-009/010 restent à contre-auditer.

## 14 décembre 2026 : contre-audit MAD-009 et MAD-010, points 1 à 4
- **1 (P0)** : la version du cache n'avait pas changé avec MAD-010, si bien qu'une installation existante gardait l'ancien code avec le micro. Nouvelle version `mam-2026-12-14-mad010-2`. Les fichiers sont désormais téléchargés à neuf à chaque mise à jour, sinon le cache du navigateur pouvait redonner l'ancien `app.js`. Nouveau test `MAJ` : installation de 9de4849 puis mise à jour sur la même adresse.
- **2** : exercices `oral` : « Masquer le modèle et écrire de mémoire » remplace « Je l'ai écouté ». Le modèle et ses lettres latines disparaissent ensemble avant l'écriture. Consignes « écoutez ou lisez » dans A-008, B-001, B-004 et B-005.
- **3** : dialogue B-005 : tout changement de mode, de rôle ou de réplique coupe la lecture et les départs en attente. Le mot « null » n'est plus affiché.
- **4** : Mes erreurs : l'avis « en attente » est recalculé dès qu'une voix arrive.
- Tests : `MAJ`, `ORAL_memoire`, `DIALOGUE_changement`, `B_avis`. Compte rendu : `docs/audits/MAD-009_010_corrections.md`.

## 14 décembre 2026 : MAD-010, apprendre sans parler ni utiliser le micro
- Plus aucune invitation à parler ni accès au micro : 37 textes reformulés dans 13 séances ; enregistreur, « Comparer » et autoévaluation de prononciation supprimés ; `build_contenu.py` refuse désormais toute invitation à parler.
- Écoute gardée (modèles, lent, ×3, séries, contraste ح / خ, dictée, dialogues). Exercices `oral` : écouter, cacher le modèle, écrire au clavier ou sur papier, comparer au modèle et au corrigé. Dialogue B-005 : réplique par réplique à l'écoute, jeu de rôle écrit.
- Retenir « Se rappeler de mémoire » ; cartes longues retrouvées de mémoire, anciens profils lus sans perte (raison `prononciation` affichée comme expression à retrouver).
- Tests : `MAD010silence`, sonde micro dans l'essai complet ; T16, G2dialogue, B_modele adaptés. Compte rendu : `docs/audits/MAD-010_livraison.md`. Cache annoncé `mam-2026-12-14-mad010-1`, en fait non changé (corrigé le jour même, voir ci-dessus).

## 14 décembre 2026 : MAD-009, corrections du contre-audit (A à E)
- **A (P0, F1)** : une écoute est jugée recevable ou non **au premier envoi** de la réponse (sur papier : à l'ouverture du modèle ; carte d'écoute : à « Voir la réponse »). Un son qui finit pendant la lecture du corrigé ne change plus le score.
- **B** : B-001 sans son pour le modèle : « Pas de son », lettres latines, travail sur papier, corrigé expliqué affiché. Mes erreurs ne reprend que les écoutes dont le texte a un son sur l'appareil ; les autres restent en attente, avec leur raison (pas de son, panne, lecture inachevée).
- **C** : un arrêt, un changement d'écran ou un nouveau son annule aussi les lectures en attente (pause d'un dialogue, lecture automatique, paire de contraste).
- **D** : protocole MAD-005 corrigé : liste de rappel et liste de transfert vérifiées par script ; observateur et application notés à part.
- **E** : provenance de la voix de synthèse : ClArTTS, un seul locuteur, un homme.
- Compte rendu : `docs/audits/MAD-009_corrections.md`. Cache `mam-2026-12-14-mad009-4`.

## 13 décembre 2026 : MAD-009, étape 3 (apprentissage autonome dans les pilotes)
- **A-004** : 3e notion d'exemples « Entendre ح et خ » (حَ/خَ, حِ/خِ, حَالٌ/خَالٌ) ; écoute guidée puis syllabe nouvelle sans modèle ; dictée de syllabe (signes jugés) ; après une erreur, réécoute des deux sons, différence expliquée, puis autre exemple ; tuiles des dictées q7/q8 qui ne trahissent plus la réponse.
- **B-001** : suite d'objets (répéter, répondre, demander مَا هَٰذَا؟, autre objet), clavier ou papier, correction qui dit pourquoi.
- **A-001** : q3 et q7 jugent la coupure de liaison (بَا · بٌ, بَرْ · دٌ), q5 compte les groupes de دَرْسٌ ; plus d'ordre des lettres dicté.
- Protocole d'essai MAD-005 (test à froid, reprise différée, quatre catégories). Compte rendu : `docs/audits/MAD-009_livraison.md`.

## 13 décembre 2026 : MAD-009, étape 2 (sons de A-004, lecteur commun)
- **29 modèles sonores** pour A-004 (3 noms, 9 syllabes brèves, 9 longues, 8 mots d'exercices et de quiz) : synthèse locale ClArTTS, statut **provisoire** jusqu'à l'écoute d'un arabophone (MAD-004). Provenance et droits : `docs/audits/MAD-009_sons_A-004.md`. Mis en cache hors ligne.
- **Lecteur commun** (`app/lecteur.js`) : fichier intégré d'abord, sinon voix de l'appareil. Simple, lent (×0,75), ×3, dictée et dialogue passent par lui. Jamais de consonne nue envoyée au moteur.
- Plus de bouton « Écouter » sans son disponible ; si une voix arrive après l'ouverture, les commandes apparaissent sans effacer la réponse. « Tester le son » (Réglages, Mes erreurs, échec de lecture) dit en clair ce qui marche. « Essayer la voix » annonce un échec.
- Écoutes à reprendre proposées le jour même dès que le son répond ; bilan : « Écoutes en attente » séparées des réponses vérifiées (seuil inchangé).
- Leçon A-004 : séries Nom / Son / Mot (une visible à la fois, ×3, auto-écoute facultative) ; comparaison ح/خ paire par paire (bloc `contraste`).
- Tests : `MAD009son` (réussite, retard, piste trop lente, illisible, voix de secours, silence, hors ligne, voix tardive, diagnostic, séries) ; 12 unitaires du lecteur.

## 13 décembre 2026 : MAD-009, étape 1 (F1 et calendrier de B-005)
- **F1 (P0)** : une écoute n'est jugée que si sa lecture a démarré puis est allée au bout. Une réponse donnée avant (voix muette, interrompue, en retard, papier, faux) est hors score : mention « Écoute à reprendre », aucune compétence, carte ni difficulté touchée. Même règle pour les cartes « écoute ». 19 échecs reproduits sur l'ancienne version, 0 après.
- **MAD-002** : après « Terminer le jour 1 », B-005 ne réserve plus qu'un créneau (le jour 2) et la date de fin ne recule plus. 2 échecs reproduits avant, 0 après.
- Tests : nouveaux cas `F1avantDelai` et `MAD002calendrier` ; V04 et V27 attendent la fin du son avant de répondre.

## 13 décembre 2026
- **Page d'essai privée dans Claude** mise à jour sur `3e5b655` (autorisation du propriétaire) ; décision : Claude Code pousse dans `main` sans validation préalable.
- **MAD-001, corrections de l'audit d'Astra** (F1 à F7, par priorité). Chaque défaut est d'abord reproduit par un cas qui échoue, puis corrigé à sa cause :
  - F1 (P0) : une écoute sans voix arabe, ou dont la voix échoue, n'est plus jamais créditée ;
  - F2 : ni aide ni règle avant la réponse de la phrase inédite ;
  - F3 : transferts produits (A-001 : assembler كِتَابٌ ; A-002, A-004 : écrire lettres et signes au clavier) ; P06 contrôlé ;
  - F4 : explication et conseil sur papier ; corrigés de B-001.e2 expliqués ;
  - F5 : plus de « null », conseil d'écoute de A-004 réécrit ;
  - F6 : P03 et P13 suivent l'ordre des écrans ;
  - F7 : `rapport_tests.md` et `referentiel_audio.md` corrigés.

  Contenu : `work/v4/mad001_corrections.py`. Détail : `docs/v4/rapport_tests.md` ; preuves : `docs/audits/preuves_MAD-001/`. À contre-auditer.
- **MAD-002** : B-005 en deux jours (décision du propriétaire), coupure après les exemples corrigés ; calendrier et durée affichée à jour.
- **Fusion** de la branche `ccr-ceb0d18e-now3g9` dans `main`, autorisée par le propriétaire. Avance rapide de `cd1f726` à `8d7ba8f`, sans force push. Rien n'est publié.
- **MAD-000** : organisation du dépôt selon le protocole inter-IA. Fichiers créés :
  - `AGENTS.md`, `VISION.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `TASKS.md`, `STATUS.md`, `CHANGELOG.md`, `PEDAGOGY.md`, `DECISIONS.md` ;
  - `docs/audits/` et le modèle de pull request.

  Le travail se fait désormais directement dans `main` (décision du propriétaire) ; MAD-000 y est versé.
  CLAUDE.md est allégé ; son contenu est réparti sans perte par `work/mad000_organiser.py`. Le code de l'appli n'a pas changé.

## 12 décembre 2026 : arbitrage et généralisation V4 (G1 à G6)
- Livrables : `docs/v4/tableau_seances.md` (tableau par séance), `journal_decisions.md` (J18 à J24), `rapport_tests.md`, `captures/generalisation/` (avant cb36545 / après), `referentiel_audio.md` (696 pistes, aucune validée). Générés par `work/v4/livrables.py` et `work/v4/referentiel_audio.py`.
- Commits : G3 lot 3 `88f31c7`, G4 et G5 `8c94fcb`, G6 `8d7ba8f`.

## 7 au 12 décembre 2026 : ordres V4
- Ordres de l'utilisateur (PDF privé, hors dépôt) : audit, lot 4 bis (V25-V34), lots 5A-5K, lot 6 (P01-P20). **Tout est sur la branche `ccr-ceb0d18e-now3g9`** : aucune fusion dans `main`, aucune mise en ligne, page d'essai dans Claude non mise à jour, **en attente de la validation des cinq pilotes** (A-001, A-002, A-004, B-001, B-006). B-007 et la suite restent hors périmètre.
- Livrables : `docs/v4/` (audit, architecture pédagogique, journal des décisions J1-J17, référentiels exemples et audio, matrice des compétences, couverture, rapport de tests, validation linguistique, preuves, captures avant / après).
- Fusionné dans `main` le 13 décembre 2026.

## 6 décembre 2026 : cahier de correction et de conception (lots 0 à 6)
- Le cahier de l'utilisateur est **privé** : il n'est pas dans le dépôt (aucun extrait). Suivi : `docs/suivi_cahier.md` ; rapport final, limites, retour en arrière : `docs/rapport_cahier.md` ; bilan par séance : `python3 -I scripts/bilan_seances.py` → `docs/bilan_seances.md` (dict `ETAT` à tenir à jour) ; protocole de l'essai réel à dix personnes : `docs/protocole_essai_10.md` (aucun résultat).
- Travail fait dans `main` à la demande de l'utilisateur (« Fais tout dans main »).
- Les 26 séances ont reçu les demandes du cahier (scripts rejouables dans `work/cahier/` : `lot2_ids.py`, `lot3_contenu.py`, `lot5_album.py`, `lot7_tome1.py`, `lot7_alphabet.py`). Séances A : compétences `lettres` (centrale), `ecoute`, `signe` (propre à la séance), `nombres` (A-003, A-007).
- **À relire par un arabophone** : prononciation de ر (A-006), emphatiques (A-009), غ (A-010) ; textes arabes nouveaux des vérifications, dictées et pilotes.

## 6 décembre 2026 : essai par 100 débutants simulés
- Compte rendu : `docs/test_100_debutants.md` (100 personnes inventées, parcours réellement joués dans Chromium ; mesuré et avis simulé séparés).
- Corrigé le jour même, à la demande de l'utilisateur :
  - révision « vide » (aucune séance source construite) : `build_contenu.py` la marque `vide` dans `index.json` ; l'appli la saute (`aFaire`) à l'Accueil, en fin de séance et dans le calendrier ;
  - 8 erreurs de contenu (A-002, A-004, A-006, A-008, B-006) ;
  - translittération : après un mot sans ponctuation, le a de l'article tombe (hali d-darsu, mina l-hindi, raḥmatu llāhi) ;
  - affichage : mots non coupés dans Réglages, tuiles ≥ 48 px, château plus bas sur les écrans peu hauts (bouton « Commencer » visible), rappel de sauvegarde au plus un jour par semaine (`etat.rappelExport`) ;
  - reprise d'une séance commencée (voir Lot 2).
- Reste à trancher par l'utilisateur : séances du module B trop longues (estimé 33 à 50 min) : les raccourcir ou les couper en deux.
- Restent proposés dans le rapport : alléger A-001 et A-003 (signes pas encore vus), expliquer le petit alif de هَٰذَا dès B-001, taille du français réglable.

## 2 au 6 décembre 2026
- Relevé des quatre tomes terminé (2 décembre 2026) ; application pilote construite (2 décembre 2026).
- Bilan des trois professeurs (6 décembre 2026) : module F, voyelles retirées peu à peu, six nouvelles formes d'exercice (`DECISIONS.md`, `ARCHITECTURE.md`).
- Ordres V2, lots 1 à 4 : `docs/v2/rapport_v2.md`.
