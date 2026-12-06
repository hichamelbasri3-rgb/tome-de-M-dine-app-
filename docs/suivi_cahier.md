# Suivi du cahier « MADINA · Cahier de correction et de conception »

Cahier reçu le 6 décembre 2026. Travail sur la branche `ccr-ceb0d18e-now3g9`, sans fusion dans `main` et sans publication.
Ce tableau est mis à jour après chaque lot.

Légende des états :
- **satisfait** : déjà en place, avec la preuve ;
- **à corriger** : défaut constaté ;
- **à tester** : rien à changer a priori, il faut l'essayer ;
- **à arbitrer** : contredit une décision explicite, ou demande un avis humain.

## Lot 0 · État de référence

### Écart avec le commit audité
- Commit audité : `fe4308e`.
- Branche au départ : `ba70870`. Seul le passage de relais (`handoff-madina.md`) a changé depuis : aucun fichier de l'application.
- Aucune modification locale non enregistrée au départ.

### Recomptage (séances A et B, révisions R exclues)

| Indicateur | Cahier | Recompté | Écart |
|---|---|---|---|
| Éléments d'entraînement | 316 | 316 | aucun |
| Questions de quiz | 172 | 172 | aucun |
| Quiz par forme | 86 QCM, 24 vrai/faux, 36 assemblages, 12 écoutes, 8 complétions, 6 remises en ordre | qcm 86, vf 24, ecrire 36, ecoute 12, completer 8, ordre 6 | aucun |
| Questions sans champ `mot` | 68 | 68 | aucun |
| Fiches d'Album | 3 | 3 (A-002, B-001, B-006) | aucun |

### Contrôles de référence (avant toute correction)
- `python3 -I scripts/build_contenu.py` : `problemes: aucun` (26 séances, 106 mots).
- `node --test app/logic.test.mjs` : 14 réussis sur 14.
- `node tests/e2e.js` (Chromium, ordinateur) : **échec à R-004**, après 25 séances réussies (A-001 à R-003, R-002 vide sautée). Capture : `docs/captures/avant/ECHEC-R-004.png`. La séance s'ouvre deux fois de suite, et le second chargement, plus lent (la révision lit ses séances sources), affiche « Reprendre à l'étape Comprendre » à la place de l'étape en cours. Le passage de relais annonçait « 26 séances réussies » : ce défaut n'apparaît pas à chaque essai.
- Profil fictif ancien pour les essais : `tests/fixtures/profil_ancien_v1.json`. Il contient : 15 séances A à 0 %, une réussite du test R-005, une carte en « boîte 7 » sans échéance, des réglages sans jours d'étude.

### Classement des exigences

| Réf. | Exigence | État | Preuve ou constat |
|---|---|---|---|
| P0-01 | A-001 : règle de liaison après ا د ذ ر ز و | à corriger | Le cours dit : « بَابٌ : ب au début, puis ا, puis ب à la fin ». Or le dernier ب suit un alif : il est **isolé**. La règle « la lettre suivante prend sa forme de début » ne vaut que si elle se lie à la suivante. |
| P0-01 | A-002 : durée des sons | à corriger | Il reste l'astuce « Si oui, allongez le son », et rien ne prévient que بَيْ se lit bay. |
| P0-01 | Translittération de ā, ay, aw (T02) | à tester | `translitterer` traite la lettre suivie d'un soukoun comme une consonne : à confirmer par un test. |
| P0-02 | B-006 : réponse révélée avant l'essai | à corriger | L'objectif affiche « الْمَكْتَبُ كَبِيرٌ. « Le bureau est grand. » », puis la devinette demande le sens de cette même phrase. |
| P0-03 | Modes de correction distincts | à corriger | `comparerLettres` applique une seule normalisation : hamza confondue avec alif, ى = ي, ة ≈ ه, espaces ignorés (هذاكتاب = هذا كتاب). Aucun mode de vocalisation. |
| P0-03 | B-005 : salutation avec ou sans يَا أَخِي (T04, T05) | à corriger | Un seul modèle, qui contient يَا أَخِي ; aucun critère du type « question sur l'état ». |
| P0-04 | Erreurs rattachées à une compétence | à corriger | Les erreurs sont gardées par mot (`etat.erreurs[mot]`). 68 questions sur 172 n'ont pas de mot : leur échec ne laisse aucune trace. |
| P0-04 | Pas d'erreur comptée deux fois à la reprise (T11) | à corriger | La reprise repart au début de l'étape : les items déjà ratés sont recomptés. |
| P0-05 | Seuil de 80 % sur la fraction exacte (T12) | à corriger | `Math.round` avant la comparaison : 47 sur 59 (79,66 %) passerait. 6 sur 8 et 7 sur 8 sont déjà justes. |
| P0-05 | Réponses jugées par l'élève hors du score vérifié | à corriger | « Ma réponse est juste aussi » et « Juste » (réponse sur papier) comptent comme réussites. |
| P0-05 | Certificat de l'alphabet (T13) | à corriger | 15 séances faites à 0 % donnent le certificat : `certificat('A')` ne regarde que « faite ». |
| P0-05 | Tome 1 incomplet (T14) | à corriger | R-005 réussi donne le certificat du château B alors que 6 séances B sur 55 existent. |
| P0-05 | Révision vide (T15) | satisfait, à tester | `vide` dans `index.json`, saut par `aFaire()` (correction du 6 décembre 2026). Reste à essayer l'ouverture directe et l'arrivée d'une source. |
| P0-06 | Import validé, aperçu, retour arrière (T17) | à corriger | Seuls `version`, `cartes` et `seances` sont vérifiés (type général). Pas d'aperçu, aucune copie de l'état antérieur. |
| P0-06 | Échec d'écriture signalé, sans faux succès | à corriger | `sauver()` ne renvoie rien. Après un échec, `importer()` affiche quand même « Progression importée ». |
| P0-06 | Sauvegarde illisible au démarrage | à corriger | `charger()` repart à neuf, et la sauvegarde suivante écrase les données illisibles sans en garder de copie. |
| P0-06 | Export : « demandé » ou « vérifié » | à corriger | `dernierExport` est daté avant le téléchargement. Aucune vérification d'un fichier sans écraser la progression. |
| P0-06 | Migration d'un profil v1 (T18) | à tester | `completer()` complète les jours et les boîtes 7 : à essayer avec le profil fictif. |
| P0-06 | Hors ligne : caches et mise à jour (T19) | à corriger | `sw.js` efface **tous** les caches qui ne sont pas la version courante, y compris ceux d'une autre application du même site. `skipWaiting` et `clients.claim` peuvent mêler l'ancien moteur et le nouveau contenu pendant une séance. |
| P1-01 | Délais de révision du cahier | **à arbitrer** | Conflit : boîtes et délais « validés inchangés » (1, 3, 7, 14, 30, 90 j) et « Difficile = même boîte », décisions du 2 et du 5 décembre 2026. Proposition : un réglage réversible, sur les délais validés par défaut. |
| P1-01 | Navigation en 5 onglets (Parcours, Réviser, Bibliothèque, Profil) | **à arbitrer** | Conflit : la charte du 6 décembre 2026 dit « sans changer l'organisation de l'appli : châteaux, 6 étapes, onglets gardés ». Non appliqué. |
| P1-01 | Durées des étapes (Rappel 4, Comprendre 7, Vérifier 6 min) | **à arbitrer** | Conflit : structure validée le 5 décembre 2026 (5, 1, 8, 10, 2, 4). L'appli n'affiche aucune minuterie : rien ne change à l'écran. |
| P1-01 | Premier lancement : essayer avant le profil | **à arbitrer** | Hypothèse à comparer avec de vrais débutants (le cahier le dit lui-même). Non appliqué. |
| P1-01 | Arrêt possible après Comprendre (rythme 15 min) | à corriger | La reprise existe (`etat.enCours`), mais aucun bouton ne propose de s'arrêter là. |
| P1-01 | Retenir de mémoire avant la synthèse | satisfait | Étape Retenir : « Redire de mémoire », puis « Voir l'essentiel ». |
| P1-01 | 5 questions fréquentes repliées en fin de cours | satisfait | Bloc `faq` à la fin de Comprendre. |
| P1-01 | Vouvoiement dans l'interface | satisfait | Aucun tutoiement trouvé dans `app.js`. |
| P1-01 | Enregistrement de l'élève jamais gardé | satisfait | `enregistreur()` : rien n'est enregistré sur l'appareil. |
| P1-01 | Dictionnaire : مِنْ / مَنْ | à corriger | `remplirDico` range les mots par squelette sans voyelles : مِنْ et مَنْ s'écrasent. |
| P1-01 | Sans voix : « Écoute à vérifier » | à corriger | Décision du 6 décembre 2026 gardée : le son s'affiche en lettres latines. Mais l'item compte comme une écoute réussie : il doit sortir du score vérifié. |
| P1-01 | Album B-006 « La chambre » | à corriger | Le titre « La chambre et le repas » mêle deux scènes, et le pain et le lait ne sont pas dans le dessin. |
| P2-01 | Extension du catalogue | hors mission | Demande explicite : pas d'extension aux 300 séances. |

Points qu'aucun essai ici ne peut juger, à faire vérifier par un humain :
- les indications de prononciation (A-008 à A-014) : relecture par un arabophone qualifié ;
- Safari et un vrai iPhone ;
- la qualité des voix installées ;
- l'essai auprès de dix vraies personnes (lot 6 : protocole seulement, aucun résultat inventé).

## Lot 1 · Défauts bloquants (P0)

| Réf. | Exigence | État | Fichiers | Preuve |
|---|---|---|---|---|
| P0-01 | A-001 : liaison après ا (بَابٌ) | corrigé | `seances/A-001.json` (script `work/cahier/lot1_contenu.py`) | T01 réussi : le cours dit « Le dernier ب vient après ا, qui ne s'attache pas : il est seul » ; quiz : بَابٌ (seule), كَلْبٌ (forme de fin). Capture `docs/captures/avant/A-001-cours.png`. |
| P0-01 | A-002 : durée des sons, بَيْ = bay | corrigé | `seances/A-002.json` | T02 réussi : بَا → bā, بَيْ → bay, يَوْمٌ → yawmun ; l'astuce « allongez le son » est retirée. |
| P0-02 | B-006 : réponse plus révélée | corrigé | `seances/B-006.json` | T03 réussi : la devinette (« la porte ») n'apparaît ni dans le titre ni dans l'objectif. |
| P0-05 | Seuil de 80 % exact | corrigé | `logic.js` → `score` | T12 réussi : 6/8 (75 %) refusé, 7/8 (87,5 %) validé ; 47/59 refusé (test unitaire). |
| P0-05 | Réponses jugées par l'élève et écoutes sans voix hors du score | corrigé | `logic.js` → `scoreVerifie` ; `app.js` (bilan) | Tests unitaires ; le bilan dit « N réponses justes sur M vérifiées » et liste à part ce qui est jugé par l'élève. |
| P0-05 | Certificat de l'alphabet | corrigé | `logic.js` → `certificatAlphabet` ; `app.js` → `certificat` | T13 réussi : 15 séances à 0 % → « Attestation de participation » ; maîtrise = toutes validées + écriture réussie un autre jour. |
| P0-05 | Tome incomplet | corrigé | `logic.js` → `certificatTome` | T14 réussi : R-005 réussi avec 6 séances B sur 55 → « Diagnostic partiel », rien à télécharger. |
| P0-05 | Révision vide | satisfait | (inchangé) | T15 réussi. |
| P0-06 | Import contrôlé, aperçu, retour arrière | corrigé | `logic.js` → `validerSauvegarde` ; `app.js` (Réglages) | T17 réussi : 16 fichiers abîmés refusés avec la raison ; « Vérifier un fichier » ne remplace rien ; « Revenir à la progression d'avant l'import ». |
| P0-06 | Échec d'écriture signalé | corrigé | `app.js` → `sauver`, `importer` | `sauver()` renvoie vrai ou faux ; un import non enregistré est annulé et signalé. |
| P0-06 | Sauvegarde illisible gardée | corrigé | `app.js` → `charger` | Copie dans `mam_v1_illisible` avant toute écriture, bouton pour l'exporter. |
| P0-06 | Export « demandé » | corrigé | `app.js` → `exporter` | Texte « Dernier export demandé le … ». |
| P0-06 | Profil v1 | vérifié | `completer()` | T18 réussi avec `tests/fixtures/profil_ancien_v1.json` (boîte 7, jours absents, `migreLe` posé). |
| P0-06 | Hors ligne | corrigé | `sw.js` | Nettoyage limité aux caches `mam-` ; nouvelle version appliquée hors séance seulement. |
| — | Échec de l'essai complet à R-004 | corrigé | `app.js` → `lancerSeance` (jeton `chargementSeance`) | Le double chargement ne remplace plus l'étape en cours. |

Limites du lot 1 :
- la mise à jour hors ligne (T19) n'a pas encore été jouée dans le navigateur : elle le sera au lot 4 ;
- le texte du certificat de participation (شَهَادَةُ الْحُضُورِ) emploie un mot du relevé (حُضُورٌ), à **relire** par un arabophone pour l'emploi sur un certificat.

## Lot 2 · Moteur (correction, compétences, tentatives, révisions)

| Réf. | Exigence | État | Fichiers | Preuve |
|---|---|---|---|---|
| P0-03 | Modes de correction : lettres, orthographe, vocalisation | corrigé | `logic.js` → `comparerLettres`, `nettoyerSaisie` | T06, T07, T08 réussis (navigateur et tests unitaires). Espace manquant, ة/ه, hamza, ى/ي signalés ; vocalisation : signes absents et faux comptés. |
| P0-03 | Variantes et critères (B-005) | corrigé | `logic.js` → `jugerLibre` ; `seances/B-005.json` (`work/cahier/lot2_contenu.py`) | T04 réussi (sans يَا أَخِي : admis) ; T05 réussi (« Ajoutez une question sur son état. »). |
| P0-03 | Réponse ouverte : « À comparer », pas « Faux » | corrigé | `app.js` → `exLibre` | Retour neutre et bouton « Ma réponse convient » (compté hors score vérifié). |
| P0-04 | Identifiants stables, compétence par question | corrigé | toutes les séances non R (`work/cahier/lot2_ids.py`) ; `build_contenu.py` | Le contrôle refuse une question sans id, un id en double, une compétence non déclarée (vérifié sur des cas faux). |
| P0-04 | Erreurs rattachées à une compétence, reprise ciblée | corrigé | `app.js` → `enregistrerTentative`, `reprendreCompetence`, écran Mes erreurs | T09 réussi : une question sans mot ratée apparaît dans « Compétences à reprendre » ; « Reprendre » pose une autre question de la même compétence. |
| P0-04 | Pas de double comptage après reprise | corrigé | `app.js` → `suiteItems` (`tentative.vus`) | T11 réussi : 1 seule erreur après rechargement. |
| P0-04 | Maîtrise différée | corrigé | `app.js` → `enregistrerTentative` (`revuLe`) | Compétence centrale réussie un autre jour que la validation → « maîtrisée » dans Progrès. Démonstration avec dates simulées au lot 3. |
| P0-06 | Import : compétences et historique contrôlés | corrigé | `logic.js` → `validerSauvegarde` | Test unitaire T17 complété. |
| P1-01 | Délais du cahier | **appliqué en réglage réversible** | `logic.js` → `DELAIS_ESSAI`, `reviser(…, modele)` ; Réglages → Cartes → « Délais de révision » | T10 réussi. Par défaut : délais validés (décision du 5 décembre 2026), inchangés. Conflit signalé au lot 0. |
| P1-01 | Dictionnaire مِنْ / مَنْ | corrigé | `app.js` → `remplirDico`, `sensDe` | Forme voyellée exacte d'abord ; sans voyelles, les sens possibles sont donnés ensemble. |

Contrôles après le lot 2 : `node --test app/*.test.mjs` 25 sur 25 ; `build_contenu.py` « problemes: aucun » ; recette T04 à T11 : 8 sur 8.

Limites du lot 2 :
- les libellés de compétences sont posés pour A-001, B-005 et B-006 ; les autres séances ont une compétence « générale » par séance (le cahier ne demande le détail que pour les pilotes) ;
- le mode « vocalisation » n'est encore demandé par aucune question : il est prêt pour les séances qui en auront besoin.

## Lot 3 · Séances pilotes A-001, B-006, B-005

| Exigence | État | Fichiers | Preuve |
|---|---|---|---|
| A-001 et B-005 en 6 étapes (objectif sans réponse, devinette, Retenir, cartes de règles ; rappel pour B-005, aucun pour A-001, première séance) | fait | `work/cahier/lot3_contenu.py` → `seances/A-001.json`, `B-005.json` | `build_contenu.py` : aucun problème. Captures `docs/captures/apres/pilote-<séance>-<étape>.png` (15 écrans). |
| B-005 : chaque question rattachée à une compétence (salutations, nationalités, capitales, vocabulaire) | fait | `work/cahier/lot2_ids.py` (table `PAR_ITEM`) | Le contrôle refuse une compétence non déclarée. |
| B-005 : formulations masculines signalées, variantes féminines non exigées | fait | `seances/B-005.json` (note après le dialogue) | — |
| Validation complète d'un pilote : seuil de 80 % **et** compétence centrale réussie au quiz, sinon « Bilan partiel » | fait | `app.js` → `bilan` | Démonstration L3 (jour 1 : 7/8 avec la centrale ratée une fois mais réussie ailleurs → validée). |
| Une question ratée à l'entraînement revient une fois, après deux autres activités (« Nouvel essai ») ; le premier essai reste celui qui compte | fait | `app.js` → `suiteItems` (`reessai`) | Essai complet : séances jouées sans blocage. |
| Démonstration d'un rappel différé | fait | `tests/recette.js` → `L3` (dates simulées) | Réussi : jour 1 (7 décembre 2026) B-006 validée, « La phrase nominale » à revoir ; le même jour, pas « maîtrisée » ; jour 2, Mes erreurs → Reprendre : 3 autres questions de la même compétence (jamais celle ratée), réussies → compétence sortie de la liste, séance « maîtrisée ». Captures `L3-jour1-bilan`, `L3-jour2-erreurs`, `L3-jour2-reprise`, `L3-jour2-progres`. |

Limites du lot 3 :
- B-005 : la compétence « poser une question avec هَلْ ou مِنْ أَيْنَ » n'a aucune question de quiz : elle a été retirée de la liste plutôt que laissée vide ; à ajouter si l'on veut l'évaluer ;
- les textes ajoutés (objectifs, devinettes, règles) n'emploient que des mots déjà dans la séance ; le dessin d'album n'est pas concerné ;
- dates simulées : l'horloge de la page est avancée ; le passage de minuit réel n'a pas été essayé.

## Lot 4 · Interface, audio, accessibilité, hors ligne

| Exigence | État | Fichiers | Preuve |
|---|---|---|---|
| T16 : sans voix arabe, micro refusé | **défaut trouvé et corrigé** | `app.js` (`window.speechSynthesis` au lieu de `'speechSynthesis' in window`) | Sans voix de synthèse, l'application restait sur « Chargement… » (erreur `getVoices`). Corrigé ; T16 réussi : « Écoute à vérifier », écoute hors score, micro refusé expliqué, la séance continue. |
| T19 : hors ligne, caches, mise à jour interrompue | corrigé | `app.js` (pas de rechargement à la première installation), `sw.js` | Réussi : cache d'une autre application gardé, ouverture hors ligne, mise à jour avec un fichier manquant refusée. |
| T20 : 320 à 768 px, clair et sombre, texte à 200 % | vérifié | — | Réussi : aucun débordement, aucun bouton sans nom, aucune zone de moins de 44 px. Lecteur d'écran : **non essayé**. |
| Arrêt possible après Comprendre (rythme de 15 minutes) | fait | `app.js` → `comprendre` | Cas L4 réussi : « M’arrêter ici pour aujourd’hui », jour d'étude compté, reprise à « S’entraîner ». |
| Anciennes adresses | vérifié | — | Cas L4routes : 16 adresses ouvrent leur écran, aucune erreur de page. |
| Voix coupée en changeant d'écran | fait | `app.js` → `router` | — (pas de voix dans le navigateur d'essai : non vérifiable ici). |
| Navigation en 5 onglets, premier lancement « essayer avant le profil », durées des étapes | **à arbitrer** | — | Non appliqués : contraires à des décisions validées (voir lot 0). |

## Lot 5 · Extension aux séances existantes (sans nouvelle séance)

| Exigence | État | Fichiers | Preuve |
|---|---|---|---|
| Bilan par séance | fait | `scripts/bilan_seances.py` → `docs/bilan_seances.md` | 26 séances : étapes, questions vérifiables, productions, écoutes, identifiants, compétences, questions fréquentes, Album. |
| Toute question évaluée a un identifiant stable et une compétence | fait | `lot2_ids.py`, `build_contenu.py` | 100 % des questions évaluées (bilan par séance) ; contrôle bloquant. |
| R-001 : séances disponibles, « consolidation » | fait | `app.js` → `syntheseRevision` | Texte vu dans le navigateur. |
| R-003 : lecture et écriture à parts égales | fait | `app.js` → `composerRevision` (`equilibrer`) | Essai complet. |
| R-004 : prise de parole guidée et écrit, annoncés hors score | fait | `app.js` → `composerRevision` ; `tests/e2e.js` | Essai complet. |
| R-005 : diagnostic partiel | fait (lot 1) | — | T14. Banque indépendante pour la validation finale : à faire avec le reste du tome 1. |
| 3 fiches d'Album : question globale, détail, réutilisation ; écoute complète puis par phrase ; traductions repliées | fait | `work/cahier/lot5_album.py`, `app.js` → `blocAlbum`, `build_contenu.py` | Cas L5album réussi (9 questions) ; le contrôle refuse une fiche sans ses 3 questions et un arabe incomplet (vérifié). |
| A-003 à A-015, B-001 à B-004 : demandes de contenu du cahier | fait (suite, voir plus bas) | `work/cahier/lot7_tome1.py`, `work/cahier/lot7_alphabet.py` | Détail dans `docs/bilan_seances.md`. |

## Lot 6 · Vérification finale

| Contrôle | Résultat |
|---|---|
| Contrôle du contenu | aucun problème |
| Tests unitaires | 25 sur 25 |
| Recette (T01 à T20) | 20 sur 20 |
| Démonstrations (L3, L4, L4routes, L5album) | 4 sur 4 |
| Essai complet (26 séances) | réussi, aucune erreur dans la console |
| Captures « après » | `docs/captures/apres/` |

Rapport final, limites et retour en arrière : `docs/rapport_cahier.md`. Protocole de l'essai réel : `docs/protocole_essai_10.md` (aucun résultat).

## Suite · Séances B-001 à B-004 et A-003 à A-015 (demande « Ok continue »)

| Exigence | État | Fichiers | Preuve |
|---|---|---|---|
| B-001 à B-004 : objectifs, devinettes, vérifications après chaque partie, lecture globale (B-004), production au quiz | fait | `work/cahier/lot7_tome1.py` | Contrôle : aucun problème ; essai complet réussi. |
| A-003 à A-015 : une difficulté par vérification (31 vérifications ajoutées), lettres vues et écoute en compétences séparées, nombres à part (A-003, A-007), signe propre à chaque séance | fait | `work/cahier/lot7_alphabet.py` (rejouable) | Bilan par séance : 100 % des questions évaluées rattachées à une compétence. |
| Contrastes : جَ حَ خَ (A-004), ordre ت/ط, ذ/ظ, ض/ظ (A-009), listes des lettres solaires et lunaires en référence (A-012), vrai bilan en fin d'alphabet (A-015) | fait | séances concernées | Lu dans le navigateur (essai complet). |
| Nouveaux exercices : écrire سُكَّرٌ avec ses signes (A-005), lecture enregistrée الْفَصْلُ — الْفَضْلُ (A-008), dictées de عَلَى (A-013) et أَخٌ (A-014) | fait | séances concernées | Essai complet. |
| Prononciation : ر roulé (A-006), ordre des emphatiques (A-009), غ « r grasseyé » donné comme approximation (A-010) | fait, **à relire par un arabophone** | séances concernées | — |

Vérification : contrôle du contenu aucun problème ; tests 25 sur 25 ; recette 20 sur 20 ; démonstrations 4 sur 4 ; essai complet des 26 séances réussi, aucune erreur dans la console. Version `mam-2026-12-06-21`.

## Note de reprise (en cas d'interruption)
- Dernière étape réussie : lot 6 (mission terminée).
- Reste : les points « à arbitrer » et « à faire » du rapport final, après votre essai.
- Reprendre : `(cd app && python3 -m http.server 8765) &` puis `node --test app/*.test.mjs && python3 -I scripts/build_contenu.py && node tests/recette.js`.
