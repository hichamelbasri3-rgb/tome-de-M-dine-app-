# MAD-013 : partie interface (17 décembre 2026)

Ordre du propriétaire du 17 décembre 2026 (`DECISIONS.md`) : plus de son pour les phrases, fiches de lettres à 7 positions,
navigation plus simple, code et fichiers rangés. Les sons eux-mêmes (voix F) sont produits à part (`scripts/sons.py`).

## Ce qui a changé, et pourquoi

### 1. Sons
- `aJouer` (`app/app.js`) = `jouable` (`scripts/sons.py`) : regex `[ءأ-ي]` (آ seul se lit « ʾā », plus « alif »).
- `phrase(t)` : un texte qui, une fois lu, a plus d'un mot (même règle que `exclusion()` de `sons.py`). Pour une phrase :
  aucune commande (ni bouton, ni lent, ni « indisponible »), pas « écoutable » au toucher, jamais lue d'office.
  Les mots seuls gardent tout (F1 : une écoute ne compte que si le son est allé au bout).
- Textes d'aide adaptés : album (« Touchez un mot pour l'entendre et voir son sens »), pratique du dialogue
  (« Lire tout le dialogue », « Lisez la réplique… », plus de « Écoute à vérifier » pour une réplique-phrase),
  exercice « oral » (plus de « Pas de son » pour une phrase : elle se lit).
- Mes erreurs : une écoute en attente dont le texte est une phrase est retirée (elle ne reviendrait jamais).
- ×3 retiré partout (lecteur et appli) ; lent gardé là où il aide (paires de sons proches, modèles d'un mot).

### 2. Exercices dont la consigne était un son de phrase (14 items, `work/mad013/phrases_sans_son.py`, lancé avec `-I`, rejouable)
| Items | Avant | Après |
|---|---|---|
| B-001.e2.1-3, B-002.e3.1-3, B-003.e3.1-2, B-005.e7.1-2, B-004.q6 | écouter la phrase, choisir l'image | lire la phrase (champ `ar`), choisir l'image (`qcm`, vignettes) |
| B-006.q5 | écouter « اللَّبَنُ حَارٌّ. », choisir entre deux phrases | « Choisissez la phrase qui veut dire « Le lait est chaud. » » |
| B-004.e7.1, B-006.e9.3 | dictée d'une phrase | traduction écrite (français donné, même modèle) |

Consignes, conseils (`B00x.ecoute`, `B005.salutations`), libellés de compétence (`B00x.ecoute` : « Comprendre une phrase lue »)
et phrases « écoutez (ou lisez) » de ces séances : « lisez ». Aucun mot arabe ajouté ni retiré ; identifiants gardés.
`build_contenu.py` : la dictée de phrase n'est plus exigée en séance de lecture ; un `audio` de plus d'un mot est refusé
(cas « son de phrase remis » dans `test_profils.py`, à la place de « dictée retirée »).
Choix en images : posés dès que chaque choix a un dessin (`imageDe`), pour une écoute comme pour une lecture.

### 3. Fiches de lettres
- `pistesLettre` (`app/logic.js`) rend exactement les textes de `pistes_lettre`, dans le même ordre (test `app/lettres.test.mjs`,
  qui interroge `sons.py`).
- Bloc « Écouter » : le nom, puis « Les 7 positions » (rangée des brèves َ ُ ِ, rangée des longues, soukoun أَ…ْ), puis un bloc
  à part « Tanwīn et chadda ». ا : « L'alif ne porte pas de voyelle : il allonge le son a » (بَا تَا سَا). ء : أَ أُ إِ ; آ أُو إِي ; بَأْ.
- Chaque case est un bouton (`caseSon`) : texte arabe, translittération, icône ; 44 px au moins, clavier, nom accessible ; sans
  fichier, la case reste lisible avec l'icône « indisponible ». Plus de ligne « nom » en double ni de série en double sur la fiche.
- Série « Son » des séances : les 7 positions (soukoun ajoutée).

### 4. Navigation
- Menu : Accueil · Alphabet · Séances · Révision · Profil (chemin Alphabet → Séances → Révision).
- Second plan : Album dans Séances ; Mes erreurs, Lexique, tableaux de grammaire dans Révision ; acquis, erreurs, réglages,
  sauvegardes, crédits, certificats dans Profil. L'écran-carrefour « Vocabulaire » disparaît (`#/vocabulaire` ouvre le Lexique).
- Accueil : le lien « Le parcours » (doublon du menu) est retiré ; « Mes erreurs » n'y paraît que s'il y a quelque chose à reprendre.
- Révision : seules les séances faites sont listées (Refaire, Entraînement) ; les autres s'ouvrent depuis Séances.
- Toutes les anciennes adresses restent valables (cas `L4routes`).

### 5. Rangement
- Code mort retiré : variables inutilisées de l'Accueil et de Séances, `syllabes` vide de la fiche, `boutonTrois`, répétitions
  du lecteur, variable inutilisée de `suite()`, règles CSS sans usage (`.formes.trois`, `.nom-lettre`, `.titre-section`, `.aide-voix ul`).
- Fichiers retirés (référencés nulle part, chemins `/home/claude` inexécutables, outils ponctuels du relevé ; lisibles dans
  l'historique Git, commit précédant celui-ci) : `work/annexe1.py`, `annexe2.py`, `classify.py`, `combo.py`, `gen2note.py`, `remaining.py`.

## Tests
Nouveaux : `MAD013` (recette) et `app/lettres.test.mjs` (7 positions, égalité avec `pistes_lettre` de Python).
Tests adaptés (attente changée, justification en commentaire dans `tests/recette.js`) :
- série « Son » : 7 cases au lieu de 6 ; MAD011 et V4lettres : sélecteurs `data-piste`, plus de ×3 (une case = une lecture) ;
- T16 : passe à A-013 (B-006 n'a plus d'écoute) ;
- F1dictee, F1avantDelai, F1corrigeTardif, MAD009son, B_reprise, liste des écoutes : la dictée de phrase `B-006.e9.3`
  (devenue traduction sans son) est remplacée par la dictée d'un mot `A-015.e5.1` (مَدِينَةٌ, fichier son) ;
- V04 : passe à A-013 (une écoute et deux dictées de mots, toutes hors score sans son, toutes reprises le jour 2) ;
- B_modele : modèle et question de B-001.e10 sont des phrases, donc sans bouton son ni lecture, avec ou sans voix ;
- G2dialogue, DIALOGUE_changement : les 6 répliques de B-005 sont des phrases : lecture des yeux, rien n'est lu dans aucun mode ni rôle
  (la coupure d'une lecture en cours reste couverte par `app/lecteur.test.mjs`) ;
- `test_profils.py` : le cas « dictée retirée » devient « son de phrase remis » (refus « son d'une phrase »).

Résultats (17 décembre 2026, serveur local) :
- `node --test app/*.test.mjs` : 77/77 ;
- `build_contenu.py` : seuls problèmes, les 4 « cible sans fichier son » de alphabet/29 ; `test_profils.py` : 0 échec ;
- `test_v4.py` : 1 échec (A-004 · G1b, même cause : sons ء manquants) ;
- `sons.py test` : 43 cas justes ; `sons.py verifier` : 979 prévues, 975 fichiers (manquent L29.aa, L29.uu, L29.ii, L29.as) ;
- `test_sons.py` : 1 échec, « copie intacte : couverture complète » (même cause) ;
- `tests/affichage.js` : 0 défaut ; `tests/e2e.js` ordinateur et iPhone SE : micro 0, voix 0, sons indisponibles aucun, aucune erreur console ;
- recette T01-T20 : 20/20 ; cas nommés (liste du contre-audit 2 + MAD011 + MAD013) : tous réussis sauf MAD011
  (« #/alphabet/28 : 4 son(s) indisponible(s) », même cause : sons ء manquants) ; passe complète 52/55, puis G2dialogue et
  DIALOGUE_changement adaptés et relancés seuls : réussis.

## Limites
- Les 4 sons de la fiche ء (`L29.aa`, `L29.uu`, `L29.ii`, `L29.as`) restent à produire (voix F) : « indisponible » d'ici là,
  et l'échec « copie intacte : couverture complète » de `test_sons.py` en découle ; de même le cas G1b de `test_v4.py`.
- Les crédits citent encore la voix Piper : à mettre à jour avec la production des sons F.
- Non vérifié ici : Safari, vrais téléphones, lecteur d'écran, écoute humaine.
