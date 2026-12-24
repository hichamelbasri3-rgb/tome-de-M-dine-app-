# TASKS : tâches de MADINA

Protocole : `AGENTS.md`.
- Priorités : P0 à P3.
- Statuts : À CADRER, PRÊT, EN COURS, À AUDITER, À CORRIGER, À VALIDER, VALIDÉ, TERMINÉ, BLOQUÉ.
- Une tâche finie est résumée dans `CHANGELOG.md`, puis retirée d'ici. Les lots antérieurs (V2, cahier, V4, G1 à G6) sont archivés dans `CHANGELOG.md`.

## Fiche modèle
```
## MAD-xxx — Titre
- Priorité : · Statut : · Responsable actuel : · Prochain intervenant :
- Dépendances : · Branche : · Commit de référence : · Pull Request :
### Objectif
### Périmètre
### Fichiers concernés
### Références documentaires
### Critères d'acceptation
- C1 …
### Résultats des tests
### Observations et limites
### Prochaine action
```

---

## MAD-001 — Audit indépendant des cinq pilotes V4 (et complément B-005)
- Priorité : P0 · Statut : **VALIDÉ** (F1 et pilotes, contre-audit du 14 décembre 2026) · Responsable actuel : propriétaire · Prochain intervenant : propriétaire
- Dépendances : aucune · Branche : `main` · Commit de référence : `8d7ba8f` (audité), corrections dans le commit `MAD-001 : …` qui suit · Pull Request : aucune (fusion par avance rapide, autorisée le 13 décembre 2026)
- Diff à auditer : `git diff cd1f726..8d7ba8f`. `cd1f726` est la version d'avant la V4 ; les captures « avant » en viennent.

### Objectif
Audit indépendant (code, pédagogie, langue) des cinq pilotes A-001, A-002, A-004, B-001 et B-006, et vérification complémentaire de B-005 (dialogues G2, durée), avant toute suite de la généralisation.

### Périmètre
- Séances `app/content/fr/seances/{A-001,A-002,A-004,B-001,B-006,B-005}.json`, telles qu'affichées par l'application.
- Fonctions V4 utilisées par ces séances :
  - volets ;
  - exemples corrigés ;
  - « À vous de jouer » ;
  - aides ;
  - Album et schéma ;
  - conseils ;
  - points d'arrêt et durées.
- Contrôles automatiques qui les gardent (`controler_v4`, P03, P13, G1b).
- Hors périmètre : B-007 et la suite ; publication.

### Fichiers concernés
- Contenu : les six séances ci-dessus.
- Scripts qui les écrivent :
  - `work/v4/pilotes.py` ;
  - `work/v4/g1b_decouverte.py`, `g1c_corrections.py`, `g2_dialogues.py` ;
  - `work/v4/g4_lot1.py`, pour la partie B-005.
- Code : `app/app.js`, `app/logic.js`, `app/style.css`, `app/dessins.js`.
- Contrôles et tests :
  - `scripts/build_contenu.py`, `scripts/test_v4.py` ;
  - `tests/recette.js`, `tests/affichage.js`, `tests/captures_pilotes.js`.

### Références documentaires
| Sujet | Document |
|---|---|
| Modifications du lot 4 bis (V25 à V34) | `docs/v4/rapport_tests.md` (« Contrôles V25 à V34 ») ; `docs/v4/preuves/lot4bis_*` |
| Défauts de départ D1 à D9 | `docs/v4/audit_initial.md` |
| Fonctions V4 et volets | `docs/v4/architecture_pedagogique.md` ; `PEDAGOGY.md` (« Format V4 ») |
| Exemples corrigés | `docs/v4/referentiel_exemples_corriges.md` |
| Prononciation, audio | `docs/v4/referentiel_audio.md` (696 pistes) ; `docs/v4/validation_linguistique.md` |
| Exercices et compétences | `docs/v4/matrice_competences.md` ; `docs/v4/couverture_lecons.md` |
| Albums, trois niveaux de vocabulaire | `docs/v4/decouverte_alphabet.md` ; `DECISIONS.md` (12 décembre 2026) |
| Durées estimées et mesurées | `docs/v4/tableau_seances.md` ; `docs/v4/preuves/lot5k_durees.md` ; `app/content/fr/index.json` (`duree`) |
| Captures | `docs/v4/captures/pilotes/` (pilotes, avec `bilan.md`) ; `docs/v4/captures/generalisation/` (avant `cb36545` et après) |
| Résultats de tests | `docs/v4/rapport_tests.md` ; `docs/v4/preuves/g6_*` (état final) et `lot6_*` |
| Grille P01 à P20 | `docs/v4/rapport_tests.md` (« Grille pédagogique P01 à P20 ») |
| V01 à V24 (ordres V2) | `docs/v2/rapport_v2.md` |
| V25 à V34 | `docs/v4/rapport_tests.md` |
| Écarts et décisions | `docs/v4/journal_decisions.md` (J1 à J25) ; `DECISIONS.md` |
| Lacunes et validations humaines restantes | `docs/v4/rapport_tests.md` (« Limites », « Validations humaines restantes ») ; `STATUS.md` |

### Critères d'acceptation (de l'audit)
- C1 : chaque pilote est vérifié sur P01 à P20, avec un verdict par critère (conforme, non conforme, non vérifiable) et sa preuve.
- C2 : les corrections V25 à V34 du lot 4 bis sont rejouées ou relues, avec un verdict pour chacune.
- C3 : l'arabe des six séances (exemples corrigés, albums, dialogues, pistes audio) est relu : voyelles, sens et naturel ; chaque erreur est notée avec sa place exacte.
- C4 : chaque correction dit pourquoi la réponse est juste. Aucune réponse ne se lit dans l'énoncé, la consigne ou l'indice.
- C5 : les durées estimées sont jugées réalistes ou non, séance par séance, B-005 compris (53 minutes).
- C6 : les captures (pilotes et B-005) sont examinées : lisibilité sur téléphone, thème sombre, voie sans voix arabe.
- C7 : les constats sont classés de P0 à P3, chacun reproductible (fichier, champ ou écran, étapes).
- C8 : le rapport est déposé dans `docs/audits/MAD-001_audit_pilotes.md`. Il conclut par À CORRIGER, VALIDÉ ou À VALIDER, et propose les tâches suivantes à cadrer (`ROADMAP.md`).

### Résultats des tests (côté Claude, sur `8d7ba8f`)
- Contenu : `build_contenu.py`, aucun problème (26 séances).
- Contrôles V4 :
  - `test_v4.py` : 37 cas conformes, dont 36 défauts provoqués refusés ;
  - `test_profils.py` : 0 échec.
- Unitaires : 61 sur 61.
- Recette : T01 à T20, 20 sur 20 ; 33 démonstrations nommées réussies.
- Affichage : 352 cas, 0 défaut.
- Essais complets ordinateur et iPhone SE simulé : sans erreur.

### Observations et limites
- Les trois arbitrages que le protocole dit « en attente » ont été tranchés le 12 décembre 2026 (`DECISIONS.md`) :
  - durée de B-001 et B-006 ;
  - mots de découverte des albums de l'alphabet, et P13 ;
  - généralisation V4 et dialogues de B-005.

  Seule la durée de B-005 reste ouverte (MAD-002).
- Le dépôt ne contient aucun identifiant « A01 à A10 ». L'audit initial numérote ses défauts D1 à D9 (`docs/v4/audit_initial.md`). Si A01 à A10 désigne une grille des ordres V4 (PDF privé, hors dépôt), le propriétaire doit la fournir.
- Ordres V3 : pas de dossier propre ; leurs écarts avec la V4 sont notés dans `docs/v4/audit_initial.md` et `journal_decisions.md`.
- Non vérifié par Claude :
  - Safari et vrais téléphones ;
  - voix arabes ;
  - lecteur d'écran ;
  - vrai changement de jour ;
  - aucune piste audio validée par un arabophone.
- Si le dépôt est privé, Astra doit y avoir accès en lecture.

### Corrections F1 à F7 (Claude Code, 13 décembre 2026)
Détail, reproductions et gardes : `docs/v4/rapport_tests.md` (« MAD-001 : corrections de l'audit d'Astra ») ; preuves : `docs/audits/preuves_MAD-001/`. Chaque défaut a été reproduit par un cas qui échouait avant la correction.
- F1 (P0) : une écoute sans voix arabe, ou dont la voix échoue, est « non jugée » ; jamais créditée (recette F1dictee).
- F2 (P1) : phrase inédite sans aide ni règle avant la réponse ; règle relue après, non comptée comme aide (F2transfert).
- F3 (P1) : A-001.t2 = assembler كِتَابٌ (deux morceaux, fausse coupure) ; A-002.t2 et A-004.t2 = écrire au clavier, lettres et signes, avec pièges ; t1 reste guidée (F3production ; P06 contrôlé pour les pilotes).
- F4 (P1) : explication et conseil sur papier ; corrigés de B-001.e2.1 à e2.3 réécrits (F4papier).
- F5 (P2) : plus de « null » ; conseil d'écoute de A-004 réécrit ; جَيْبٌ et تَحْتَ expliqués (F5dictee).
- F6 (P2) : P03 et P13 suivent l'ordre des écrans (3 cas dans `test_v4.py`).
- F7 (P3) : `rapport_tests.md` (P03, P06, P13, arbitrages) ; générateur du référentiel audio corrigé, puis `referentiel_audio.md` régénéré (A-002.m.1 : « nom : alif ; allonge le a : بَا = bā »).
- Contenu : `work/v4/mad001_corrections.py` (rejouable). Service worker : `mam-2026-12-13-mad001-1`.

### Résultats des tests (après corrections)
Preuves : `docs/audits/preuves_MAD-001/`.
- Contenu : `build_contenu.py`, aucun problème (26 séances).
- Défauts provoqués : `test_v4.py`, 42 cas conformes (40 refus, 2 cas admis), dont 5 nouveaux (F3, F6) ; `test_profils.py` : 0 échec.
- Unitaires : 61 sur 61.
- Recette : T01 à T20, 20 sur 20 ; 39 démonstrations nommées sur 39, dont 6 nouvelles (F1dictee, F2transfert, F3production, F4papier, F5dictee, MAD002), chacune en échec avant la correction.
- Affichage : 0 défaut.
- Essais complets ordinateur et iPhone SE simulé : sans erreur console. Le compteur « Mes erreurs » de ces essais varie d'un passage à l'autre (cartes tirées au hasard) : l'ancienne version, rejouée le même jour, varie aussi.
- Non refait : captures des pilotes (`tests/captures_pilotes.js`).

### Limites des corrections
- Les dix séances A généralisées hors pilotes (A-003, A-005 à A-010, A-013 à A-015) gardent une phrase inédite à choix : P06 n'est contrôlé que pour les pilotes. Proposé : MAD-008.
- La règle « pas d'aide avant la réponse » de la phrase inédite (F2) vaut pour toutes les séances V4, pas seulement les pilotes.
- Toujours non vérifiés : Safari, vrais téléphones, voix arabes réelles, lecteur d'écran.

### F1 corrigé (MAD-009, étape 1, 13 décembre 2026)
- Cause : une réponse donnée avant la fin du délai de 5 s était créditée alors que rien n'avait été entendu. Une écoute n'est maintenant jugée que si **cette** lecture a démarré puis est allée à son terme (`onFin`, marque `data-entendu`). Sinon : réponse hors score, mention « Écoute à reprendre », écoute gardée dans `etat.ecoutes`, aucune compétence, carte ni difficulté modifiée.
- Événement tardif après changement de question : il ne marque que l'ancienne question, jamais la suivante.
- Cartes en mode « écoute » : même règle (pas de note sans lecture complète).
- Reproduction sur les trois dictées (A-004.e5.1, A-004.e5.2, B-006.e9.3) × 8 essais (voix muette réponse à 600 ms, 2 s, 6 s ; faux ; papier ; interrompue ; tardive ; témoin qui parle) + carte كِتَابٌ : **19 échecs sur l'ancienne version** (`docs/audits/preuves_MAD-009/F1_avant_correction.txt`), **0 après**. Le témoin qui parle est crédité une seule fois.
- Deux anciens scénarios répondaient avant la fin du son (V04 jour 2, V27) : ils attendent maintenant la fin de la lecture, comme une vraie personne. Rien d'autre n'a changé dans les anciens scénarios.

### Prochaine action
[Contre-audit MAD-009 et MAD-010](docs/audits/MAD-009_010_contre_audit.md) — F1 validé sur dcc118c. Conserver les tests. B-007 reste bloquée.

---

## MAD-000 — Organisation du projet selon le protocole inter-IA
- Priorité : P0 · Statut : **À AUDITER** · Responsable actuel : Claude Code · Prochain intervenant : Astra
- Dépendances : aucune · Branche : `main` (écrit sur `ccr-ceb0d18e-now3g9`, versé dans `main` le 13 décembre 2026) · Commit de référence : `8d7ba8f` (avant MAD-000) · Pull Request : aucune

### Objectif
Faire de GitHub la mémoire commune : fichiers de référence à la racine, protocole intégré, une seule place par information, sans changer l'application.

### Périmètre
- Fichiers créés à la racine :
  - `AGENTS.md`, `VISION.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `TASKS.md` ;
  - `STATUS.md`, `CHANGELOG.md`, `PEDAGOGY.md`, `DECISIONS.md`.
- `CLAUDE.md` allégé.
- Créés aussi : `.github/pull_request_template.md`, `docs/audits/README.md`, `work/mad000_organiser.py`.
- Aucun document existant déplacé : les scripts écrivent dans `docs/` et `docs/v4/`, et les références restent valables.

### Fichiers concernés
Les fichiers ci-dessus. `app/`, `scripts/` et `tests/` n'ont pas changé.

### Références documentaires
Protocole du propriétaire (13 décembre 2026, collé dans la conversation) ; ancienne version : `git show 8d7ba8f:CLAUDE.md`.

### Critères d'acceptation
- C1 : rien n'est perdu. Chaque ligne non vide de l'ancien `CLAUDE.md` est reprise dans un seul fichier, ou remplacée pour une raison écrite (`REMPLACEES` dans `work/mad000_organiser.py`, contrôle à l'exécution).
- C2 : `CLAUDE.md` commence par l'instruction de lire `AGENTS.md` à chaque intervention.
- C3 : `AGENTS.md` fait 120 lignes au plus, et `STATUS.md` 60 lignes au plus.
- C4 : `STATUS.md` ne cite pas le commit qui le contient.
- C5 : les liens vers les fichiers existent, et l'application et les contrôles sont inchangés.
- C6 : commits `MAD-000 : …` poussés, puis versés dans `main` sur décision du propriétaire (13 décembre 2026).

### Résultats des tests
- `python3 -I work/mad000_organiser.py` : 243 lignes reprises, 17 remplacées avec leur raison, 0 défaut.
- Tailles :
  - `AGENTS.md` : 96 lignes ;
  - `STATUS.md` : 60 lignes ;
  - `VISION.md` : 56 lignes, sous la cible d'environ 100, sans remplissage.
- Chemins cités : tous existent, sauf `docs/audits/MAD-001_audit_pilotes.md`, à venir.
- Après MAD-000 : `build_contenu.py`, aucun problème, sans fichier généré modifié ; unitaires 61 sur 61.

### Observations et limites
- `ARCHITECTURE.md` est long (environ 210 lignes) : il garde tel quel le détail technique de l'ancien `CLAUDE.md`.
- Passages de relais : un seul fichier à jour, `handoff/handoff-madina.md`, remplacé à chaque relais (décision du propriétaire, 14 décembre 2026). Les anciens fichiers de la racine (`handoff-madina.md` n° 1, `handoff-mon-arabe-de-medine.md`) sont retirés ; ils restent dans l'historique Git (`ba70870`).
- `README.md` est vide et n'a pas été modifié (hors périmètre).

### Prochaine action
Astra audite l'organisation (C1 à C6).

---

## MAD-002 — Durée de B-005
- Priorité : P1 · Statut : **VALIDÉ** (contre-audit du 14 décembre) · Responsable actuel : propriétaire · Prochain intervenant : propriétaire
- Dépendances : MAD-001 · Branche : `main` · Commit de référence : commit `MAD-001 : …` du 13 décembre 2026 · Pull Request : aucune

### Objectif
B-005 est estimée à 53 minutes, au-delà des 35 à 40 minutes acceptées le 12 décembre 2026.

### Décision du propriétaire (13 décembre 2026)
Garder B-005 entière, sur deux jours, avec une coupure après les exemples corrigés.

### Réalisation
- `B-005.json` : `"jours": 2` ; `build_contenu.py` le recopie dans `index.json` et ne l'admet qu'avec des exemples corrigés.
- Jour 1 : rappel, leçon, exemples corrigés (≈ 23 min). Écran « Fin du jour 1 », bouton principal « Terminer le jour 1 », suite possible quand même.
- Jour 2 : exercices, synthèse, quiz (≈ 30 min), repris au premier exercice sans refaire la leçon.
- Durée affichée : « en deux jours, environ 23 min puis 30 min (estimation) ». Le calendrier et la date de fin prévue comptent deux jours.
- `logic.js` : `arretApres(…, jours)` rend `jour` après les exemples ; test unitaire.

### Résultats des tests
Recette MAD002 (parcours standard, libre, fractionné ; reprise le jour 2) : réussie. Voir MAD-001.

### Calendrier corrigé (MAD-009, étape 1, 13 décembre 2026)
- Cause : après « Terminer le jour 1 », le calendrier comptait encore deux créneaux pour B-005 et repoussait la date de fin d'un jour.
- Correction : le jour 1 est fait dès que la reprise en cours a passé les exemples ; le calendrier ne réserve plus que le jour 2, à partir du lendemain (`finJour1`).
- Test `MAD002calendrier` (même profil) : avant la séance 2 créneaux dont aujourd'hui ; après « Terminer le jour 1 » 1 créneau, pas aujourd'hui ; le lendemain 1 créneau, aujourd'hui ; date de fin inchangée ; suite le même jour reprise au premier exercice ; après la fin 0 créneau. **2 échecs sur l'ancienne version** (`docs/audits/preuves_MAD-009/MAD002_avant_correction.txt`), 0 après. `MAD002` (ancien scénario) inchangé et réussi.

### Prochaine action
[Contre-audit MAD-009](docs/audits/MAD-009_contre_audit.md) — Calendrier 2/1/0 et reprise vérifiés. Décision finale du propriétaire.

---

## MAD-003 — Intégration continue (GitHub Actions)
- Priorité : P3 · Statut : **À CADRER** · Responsable actuel : Astra · Prochain intervenant : Astra, puis le propriétaire
- Dépendances : aucune · Branche : `main` · Commit de référence : — · Pull Request : —

### Objectif
Lancer automatiquement les contrôles sans navigateur à chaque push :
- `build_contenu.py`, `test_v4.py`, `test_profils.py` ;
- `node --test app/*.test.mjs`.

### Observations
- Rien n'est activé aujourd'hui (pas de dossier `.github/workflows`).
- Avant d'activer : vérifier le quota gratuit du compte GitHub et l'accord du propriétaire. Aucune dépense sans accord.

---

## MAD-004 — Relecture par un arabophone
- Priorité : P1 · Statut : **BLOQUÉ** (il faut un relecteur) · Responsable actuel : propriétaire · Prochain intervenant : relecteur
- Références : `docs/v4/validation_linguistique.md` (167 segments nouveaux) ; `docs/v4/referentiel_audio.md` (699 pistes historiques, régénéré par MAD-011 : 698 lues par un fichier intégré, aucun approuvé ; inventaire complet `docs/audits/MAD-011_inventaire.csv`) ; points « à relire » (ر A-006, emphatiques A-009, غ A-010).

---

## MAD-005 — Essai à dix personnes
- Priorité : P2 · Statut : **BLOQUÉ** (après MAD-001 et MAD-004) · Responsable actuel : propriétaire
- Référence : `docs/protocole_essai_10.md` (aucun résultat à ce jour).

---

## MAD-006 — Généralisation : B-007 et la suite du module B
- Priorité : P1 · Statut : **BLOQUÉ** (priorité à la pédagogie et à l’audio avant toute nouvelle leçon, MAD-009 et MAD-011) · Responsable actuel : Astra (cadrage) · Prochain intervenant : Claude Code
- Références : `PEDAGOGY.md` (guide, règles permanentes, format V4) ; `docs/programme_54_semaines.md`.

---

## MAD-007 — Page d'essai dans Claude et publication
- Priorité : P2 · Statut : **BLOQUÉ** pour toute mise en ligne (autorisation explicite du propriétaire) · Responsable actuel : propriétaire
- Artefact privé « Mon arabe de Médine (essai) » mis à jour le 13 décembre 2026, avec l'accord du propriétaire, sur `3e5b655` (version `1797174396-8e99`) ; vérifié dans Chromium avant envoi (écran d'accueil, aucune erreur hors service worker). Fabrication : `ARCHITECTURE.md`.
- 14 décembre 2026, à la demande du propriétaire (« Envoi le lien de l'appli pour que je test ») : mise à jour sur `22b6d9c` (version `1797285303-62f8`), avec MAD-009, MAD-010 et MAD-011. La page refuse plus de 512 fichiers : les 1 474 sons y sont regroupés (`sons/paquet.mp3` + index), lus par `essai-sons.js` ; le code de l'appli n'est pas modifié. Fabrication rejouable : `python3 -I work/page_essai/construire.py DOSSIER` (contrôle des empreintes des 1 474 extraits). Vérifié dans Chromium avant envoi : 3 sons sur 3 lus depuis le paquet, aucune erreur hors service worker. Non vérifié : vrai téléphone.

---

## MAD-008 — Phrase inédite produite dans les séances A généralisées
- Priorité : P2 · Statut : **À CADRER** · Responsable actuel : Astra · Prochain intervenant : Astra, puis Claude Code
- Dépendances : contre-audit MAD-001 · Branche : `main` · Commit de référence : — · Pull Request : —

### Objectif
Appliquer F3 au-delà des pilotes : dans A-003, A-005 à A-010 et A-013 à A-015, la phrase inédite (`a_toi.inedite`) est encore un choix (QCM). En faire une production (écrire ou assembler), et étendre le contrôle P06 à `GENERALISEES`.

### Observations
Trouvé pendant les corrections MAD-001, hors de leur périmètre (pilotes). Aucune modification faite.


---

## MAD-009 — Faire entendre et pratiquer l'arabe dans les leçons pilotes

- P1 · **À AUDITER** (A, D et E validés ; B et C corrigés avec MAD-010, commit `5bd85c7`) · Responsable actuel : Astra · Prochain intervenant : Astra.
- Travail direct dans `main`. Base de cadrage `2185ace`. Au lancement par le propriétaire, exécuter les trois étapes ci-dessous dans l'ordre, avec des commits distincts. Inutile d'attendre un nouvel ordre entre les étapes.
- Périmètre historique limité à la correction des défauts connus, au lecteur commun et aux pilotes A-004 et B-001 avec deux corrections de quiz A-001. L'extension audio demandée le 14 décembre relève désormais de MAD-011 ; ne pas la confondre avec la validation de MAD-009. Ne pas lancer MAD-008, B-007 ou une refonte générale.
- Lire les [reproductions MAD-001 et MAD-002](docs/audits/MAD-001_contre_audit.md), puis le [diagnostic et les exemples pédagogiques](docs/audits/MAD-009_audio_pedagogie.md). Les [29 cibles A-004](docs/audits/MAD-009_cibles_A-004.csv) sont le périmètre sonore initial. Une référence vide signifie que la question fournit le texte. Les références remplies indiquent des correspondances de texte uniquement.

### 1. Corriger les deux défauts en attente

- MAD-001 F1. Reproduire sur les trois dictées avec voix muette et réponse à 600 ms puis 2 s, avant le délai de 5 s. Tester aussi après délai, sur papier, réponse fausse, interruption et événement tardif après changement de question. Si aucune lecture n'a abouti, pouvoir continuer hors score, avec écoute à reprendre et sans changement de compétence, carte ou difficulté. Témoin fonctionnel crédité une seule fois.
- MAD-002. Tester B-005 sur le même profil avant, après « Terminer le jour 1 » et après la fin. Le calendrier doit réserver 2 puis 1 puis 0 créneaux restants. Vérifier la date de fin, la reprise directe et la possibilité de continuer le jour même.
- Conserver les anciens scénarios et les compléter. Montrer les échecs avant correction et les résultats après.

### 2. Livrer du son utilisable dans A-004

- Objectif de livraison : 29 modèles sonores intégrés pour ج ح خ, soit 3 noms, 9 syllabes brèves, 9 longues et les 8 textes réels des exercices et du quiz. Employer des sources redistribuables ou une synthèse locale arabe de qualité, voix masculine claire de préférence. Documenter provenance, droits, fichier, durée et validation pour chaque cible. Une synthèse reste provisoire jusqu'à l'écoute par un arabophone (MAD-004). Ne pas compter les voix simulées des tests comme des modèles.
- Priorité aux fichiers intégrés. Prévoir le téléchargement en cache de la PWA et vérifier la lecture sans réseau après installation, voix système désactivée. Si une piste manque, proposer la voix disponible puis une activité visuelle hors score auditif. Séparer les résultats PWA et aperçu Claude. Aucune dépense, API externe, transmission à un prestataire, publication ou mise à jour de la page privée sans accord.
- Si les sources ou les droits manquent, livrer quand même le lecteur, le raccordement des 29 cibles, le processus d'import vérifiable et les activités de l'étape 3. Lister les fichiers manquants et le besoin précis. Garder la livraison sonore partielle ou bloquée tant que les modèles manquent.
- Mutualiser lecture simple, lente, ×3, dictée et dialogue. Actualiser les commandes si une voix apparaît après ouverture, sans réinitialiser la réponse. Garder une commande de diagnostic visible en cas d'échec. Ne plus promettre une écoute indisponible. Tester absence, retard, panne, silence, réussite, interruption et piste illisible.
- Dans la leçon, proposer nom, son vocalisé et mot séparément, comparaison ح / خ et réécoute du modèle sans micro (MAD-010). Une seule série visible à la fois. Ne pas envoyer une consonne nue au moteur pour faire entendre une syllabe. Après retour du son, permettre de reprendre les écoutes manquantes dès le jour même. Distinguer visuellement les acquis vérifiés et les écoutes en attente, sans abaisser le seuil ni donner de crédit indu.

### 3. Vérifier l'apprentissage autonome

- A-004. Trois exemples corrigés par notion, explication visible dès l'ouverture, essai guidé, puis nouvelle syllabe sans modèle. Comparer حَ / خَ puis حِ / خِ et حَالٌ / خَالٌ. Avant la réponse d'écoute, masquer toute indication qui trahit la solution. Après l'erreur, faire réentendre et expliquer la différence, puis changer d'exemple. Contrôler les signes si c'est la cible.
- B-001. Montrer un objet, faire écouter puis reconstruire la réponse, changer d'objet, inverser les rôles pour obtenir par écrit مَا هَٰذَا؟ puis demander une phrase sur un autre objet déjà appris. Expliquer le pourquoi, clavier et papier. Conserver une leçon courte et les exemples dans leur volet.
- A-001.q3 et q5. Supprimer l'ordre dicté des lettres au quiz. Faire identifier la coupure de liaison avec des mots déjà observés et vérifier que le critère de correction mesure cette coupure.
- Préparer pour MAD-005 un essai court à froid sur un exemple inédit, puis une reprise différée. Distinguer réussite seule, avec aide, autoévaluation et non jugé. Ne pas inventer de résultat humain.

### Preuves et transmission

Suivre `CLAUDE.md` et les commandes de `ARCHITECTURE.md`. Tester le contenu régénéré, les profils, les unitaires, la recette existante et les nouveaux scénarios, l'affichage mobile clair et sombre, le cache et le parcours complet. Fournir des captures des deux pilotes, des preuves de lecture et les cas non joués. Préserver les profils et sauvegardes. Actualiser le cache et la documentation.

Déposer le compte rendu dans `docs/audits/MAD-009_livraison.md`. Pour chaque objectif, indiquer ce qui est livré, testé, manquant ou à vérifier sur appareil. Séparer les nombres de cibles prévues, fichiers décodables, lectures hors ligne et modèles approuvés par un humain. Mettre à jour les trois fiches et STATUS.md, pousser dans main puis transmettre à Astra les commits, le diff, les résultats et les limites. S'arrêter avant toute généralisation.


### Livraison (Claude Code, 13 décembre 2026)
- Étape 1 `f671cd2` ; étape 2 `fe8a7a1` ; étape 3 `289f6f9`. Compte rendu : [`docs/audits/MAD-009_livraison.md`](docs/audits/MAD-009_livraison.md).
- Comptes séparés : 29 cibles prévues ; 29 fichiers décodables ; 29 lus hors ligne (PWA, Chromium, sans voix) ; **0 approuvé par un humain** ; page d'essai Claude non testée (pas d'autorisation).
- Tests : `F1avantDelai`, `MAD002calendrier`, `MAD009son`, `MAD009pedagogie`, `lecteur.test.mjs` ; toute la recette, l'affichage et les essais complets. Sorties : `docs/audits/preuves_MAD-009/`.
- Rien n'est généralisé : sons et activités nouvelles seulement dans A-004, B-001 et A-001.

### Corrections du contre-audit (Claude Code, 14 décembre 2026)
- Compte rendu : [`docs/audits/MAD-009_corrections.md`](docs/audits/MAD-009_corrections.md) ; preuves avant/après : `docs/audits/preuves_MAD-009/corrections/`.
- A (P0, F1) : décision d'écoute figée au premier envoi (papier : ouverture du modèle ; carte : « Voir la réponse »). B : B-001 sans son dit « travail des yeux et papier », corrigé rendu ; Mes erreurs ne reprend que les écoutes qui ont un son ici, raison gardée. C : départs différés et pause des suites annulés par tout arrêt ou nouveau son. D : protocole MAD-005 en deux listes (rappel, transfert vérifié par `work/v4/mad005_expositions.py`). E : ClArTTS, un locuteur homme.
- Tests ajoutés : `F1corrigeTardif`, `C_sequence`, `B_modele`, `B_reprise`, 3 unitaires du lecteur. MAD-002 non touché.
- Contre-audit MAD-009/010 (points 2 à 4, avec MAD-010) : [`MAD-009_010_corrections.md`](docs/audits/MAD-009_010_corrections.md) ; tests `ORAL_memoire`, `DIALOGUE_changement`, `B_avis`.

### Prochaine action
Astra contre-audite les [corrections des points 2 à 4](docs/audits/MAD-009_010_corrections.md). Historique : [contre-audit MAD-009 et MAD-010](docs/audits/MAD-009_010_contre_audit.md) — Claude Code corrige les points 2 à 4 avec MAD-010. Conserver F1, MAD-002 et les 29 fichiers. MAD-004 peut continuer en parallèle. Attendre le contre-audit des corrections et la validation humaine des pistes concernées pour MAD-005.

---

## MAD-010 — Apprendre sans parler ni utiliser le micro
- Priorité : P1 · Statut : **À AUDITER** (corrections des points 1 à 4) · Responsable actuel : Astra · Prochain intervenant : Astra
- Livraison : [compte rendu MAD-010](docs/audits/MAD-010_livraison.md), commit `dcc118c` après `9de4849` ; [corrections du contre-audit](docs/audits/MAD-009_010_corrections.md), commit suivant `e115ae8`.
- Branche : `main` · Base de cadrage : `d43976e` · Après MAD-009 A à E, sans attendre une relance.
### Objectif
Appliquer la décision du 14 décembre dans `DECISIONS.md` et `PEDAGOGY.md`. L'élève écoute l'arabe et répond en silence. Le périmètre couvre les 26 séances existantes et les écrans communs, sans créer de leçon ni étendre le catalogue audio.
### Critères d'acceptation
- C1. Retirer toute invitation à parler, même facultative, les boutons d'enregistrement et de comparaison avec sa voix, les demandes d'accès au micro et les autoévaluations de prononciation. Vérifier aussi les consignes des contenus, variantes, aides, corrections, réglages et messages de secours.
- C2. Garder les modèles audio, les vitesses, la répétition ×3 par le lecteur, les contrastes ح / خ, la dictée et les dialogues. A-004 et fiches alphabet, écouter puis identifier ou assembler. B-001 et B-005, écouter puis écrire ou ordonner la réplique, inverser les rôles et changer d'objet. Conserver le corrigé expliqué et le travail autonome avant de dévoiler la réponse. Sans son, appliquer F1 et le point B de MAD-009.
- C3. Adapter aussi Retenir, les cartes longues (`fr-ar-oral`), Mes erreurs, reprises et protocole MAD-005. Pour le rappel, permettre de réfléchir en silence ou d'écrire. Pour une production, garder une réponse construite sur écran ou papier. Aucun crédit de prononciation ni point automatique pour une étape supprimée. Préserver les profils, les sauvegardes, les échéances et la répétition espacée.
- C4. Vérifier `app/app.js` (dont `exOral` et `enregistreur`), `app/logic.js`, les sources et générateurs, les contrôles de profils et `ARCHITECTURE.md`. Adapter les exigences historiques de type `oral` en maintenant le contrôle pédagogique équivalent. Garder la compatibilité des anciens identifiants si nécessaire.
### Preuves et transmission
Ajouter des tests avant/après, dont une sonde qui échoue au moindre appel au micro, même si la permission est déjà accordée. Vérifier les 26 séances, les dialogues, un ancien profil avec carte longue et difficulté de prononciation, le parcours sans voix système et la lecture hors ligne des 29 MP3. Documenter les adaptations de tests, rejouer les contrôles MAD-009 sur la version finale et préserver MAD-002. Actualiser le cache, le rapport et le suivi. Pousser dans main puis transmettre les deux diffs à Astra. Aucune publication ni dépense.

### Prochaine action
Astra contre-audite les [corrections des points 1 à 4](docs/audits/MAD-009_010_corrections.md). Historique : [contre-audit MAD-009 et MAD-010](docs/audits/MAD-009_010_contre_audit.md).

---

## MAD-011 — Audio intégré complet, voix masculine neutre et commandes d'écoute

- Priorité : P0 (bloque l'usage autonome et toute nouvelle séance) · Statut : **À AUDITER** · Responsable actuel : Astra · Prochain intervenant : Astra (contre-audit).
- Branche : `main` · Commit de référence : `de52398` (code fonctionnel `5bd85c7`) · Pull Request : aucune.
- Dépendances : conserver les acquis MAD-001/MAD-002/F1 et les corrections MAD-009/MAD-010 ; leur contre-audit indépendant reste ouvert. MAD-004 (validation humaine) reste distinct de la réalisation technique. Le propriétaire autorise ici l'extension audio aux contenus existants, pas de nouvelles leçons, de dépense ou de publication.
- Diagnostic reproductible : [MAD-011_diagnostic_audio.md](docs/audits/MAD-011_diagnostic_audio.md).

### Objectif

L'élève doit entendre immédiatement la prononciation exacte du texte arabe en cliquant sur un petit haut-parleur placé à côté de la lettre (nom ou syllabe appropriée), du mot ou du texte à écouter. Une voix masculine unique, claire, neutre, en arabe standard (fuṣḥā), sans accent dialectal marqué, enregistrée au préalable sous forme de fichiers audio intégrés. Même résultat sur Android, iPhone, ordinateur et hors ligne après installation. Aucun appel à la synthèse vocale de l'appareil (même en secours), aucune demande de parler ou d'utiliser le micro. Aucun son n'est généré sur le téléphone au moment du clic.

### Périmètre et ordre de réalisation

1. **Inventaire et voix.** Partir de `docs/v4/referentiel_audio.md` (696 cibles historiques, pas un nombre final de fichiers), le rapprocher des 26 séances actuelles, des 29 fiches alphabet, du Lexique, cartes, révisions et épreuves. Construire un inventaire machine-lisible de toutes les cibles réellement destinées à l'écoute, y compris les variantes vocalisées pertinentes, avec identifiants stables, texte exact, usages et références aux écrans. Dédupliquer les prononciations strictement identiques, jamais les harakāt, les durées, les désinences ou les variantes de sens. Calculer le manque par séance, catégorie et écran. Examiner la voix Piper ClArTTS déjà utilisée et autorisée ; fournir au propriétaire un échantillon téléchargeable/écoutable (noms de lettres dont alif/bāʾ, syllabes brèves/longues, sons proches, mots et une phrase). Vérifier acoustiquement et linguistiquement l'échantillon ; demander son avis sur le timbre avant une production massive si nécessaire, sans bloquer l'inventaire et l'intégration technique. Ne pas changer de moteur ou transmettre des données à un prestataire sans accord ; aucune dépense. Une validation automatique ne vaut pas approbation linguistique humaine.
2. **Priorité immédiate aux débutants.** Générer avec cette même voix les noms des 28 lettres et de la hamza, leurs syllabes (brèves/longues, soukoun en contexte, tanwīn, chadda selon le cas), les contrastes utiles, tous les mots d'exemple et de position des fiches, puis tout ce qui est écoutable dans A-001 à A-015. Traiter les formes nues en faisant écouter le nom de la lettre ou une syllabe explicitement vocalisée (pas de consonne nue synthétisée) ; distinguer nom, phonème et mot. Respecter les cas particuliers de ا et ء. Débit naturel intelligible, possibilité de lent (sans changer le timbre) et ×3. Contrôler particulièrement les emphatiques et les contrastes ح/خ, س/ص, د/ض, etc.
3. **Vocabulaire et suite de l'existant.** Compléter les leçons B-001 à B-006 et les révisions R-001 à R-005, le Lexique (mots principaux, formes lexicales et mots hors livre présentés comme écoutables), exemples corrigés, phrases, albums, dialogues, cartes, quiz/dictées, reprises dans Mes erreurs et épreuves existantes. Ne laisser aucune cible prévue sans fichier ; expliquer et tester toute exclusion pédagogique (ex. solution cachée avant une réponse). Les mots visibles uniquement comme distracteurs ne doivent pas fournir d'indice auditif qui révèle la réponse ; ne pas retirer un audio pédagogique existant sans justification.
4. **Lecteur et interface.** Réutiliser `lecteur.js` et les composants communs. Un pictogramme haut-parleur cohérent, petit visuellement avec une zone tactile d'au moins 44 px, accessible en mode clair/sombre et au clavier, placé contre chaque cible écoutable, notamment avant tout apprentissage de mot/lettre. Sur les cartes de lettre, résoudre le texte affiché vers le nom arabe ou la syllabe attendue ; ne pas appeler le lecteur avec une lettre nue. Le clic doit jouer le bon fichier, sans lancer une synthèse système. Retour visuel pendant lecture, arrêt lors du changement de cible/écran, relance possible ; ne pas ajouter de lecture automatique imposée. L'icône ne disparaît plus silencieusement : en cas de panne exceptionnelle, afficher un contrôle indisponible avec explication/réessai et, si exercice d'écoute, activité visuelle hors score (F1). Ne jamais afficher de bouton factice qui prétend fonctionner. Adapter les réglages, diagnostic et textes « pas de voix » à la source intégrée ; garder compatibilité des anciens profils et réglages utiles (vitesse, lecture automatique facultative).
5. **Production et distribution.** Généraliser `scripts/sons.py`, qui pointe actuellement sur le CSV A-004. Produire des MP3 mono réellement décodables, non muets, volume régulier, sans coupure de phonème ni bruit de fond gênant. Associer fichier et texte vocalisé, durée, taille, hash, source, licence/attribution, réglages et statut provisoire/validé. Réutiliser les 29 MP3 s'ils sont corrects ; si remplacement, documenter la raison et contrôler leurs tests. Noter les variantes contextuelles nécessaires. Générer automatiquement la liste des fichiers à mettre en cache depuis le catalogue (ou générer de façon déterministe une liste contrôlée) ; ne plus gérer à la main une liste de milliers de chemins dans `sw.js`. Vérifier tailles, quota et téléchargement complet ; cache versionné, mise à jour atomique préservant les anciennes installations et sauvegardes. Aucun chargement de modèle IA en temps réel côté appareil. Préparer l'aperçu privé avec les assets audio et vérifier les chemins/format ; ne pas mettre l'aperçu en ligne sans accord explicite (MAD-007).

### Fichiers concernés et preuves

`app/app.js`, `app/lecteur.js`, `app/style.css`, `app/content/fr/sons.json`, `app/sons/`, `scripts/sons.py`, contrôle de couverture (dans le pipeline de contenu et/ou script dédié), `app/sw.js`, `tests/recette.js`, tests unitaires et E2E, ressources de contenu si strictement nécessaire, `ARCHITECTURE.md`, `PEDAGOGY.md` si nécessaire, référentiel audio régénéré. Ne pas modifier les réponses, la notation ni les objectifs pour contourner un défaut audio. Ne pas créer de leçon.

### Critères d'acceptation (tous obligatoires)

- **C1 Couverture réelle.** 100 % des cibles écoutables de l'inventaire actuel reliées à un fichier présent et décodable ; liste des éventuelles exclusions justifiées, sans exclusions artificielles. Rapport par catégorie (29 noms de lettres, phonèmes, mots d'alphabet, vocabulaire, phrases, exercices) et par séance (26/26). Toute future séance avec une cible non couverte doit faire échouer le contrôle de livraison. Tester une piste supprimée, un fichier corrompu et une erreur de correspondance. Ne pas compter les voix simulées, la seule présence d'un bouton ou un fichier silencieux comme audio disponible.
- **C2 Voix uniforme.** Une seule voix masculine standard et neutre, même timbre sur tous les appareils ; documenter le modèle, licence, provenance et les corrections phonétiques. Vérifier les différences brève/longue et les mots proches ; solliciter l'avis du propriétaire sur l'échantillon. Tous les MP3 restent provisoires tant qu'un arabophone ne les a pas approuvés dans MAD-004. Séparer « générés », « valides techniquement », « écoutés humainement » et « approuvés ».
- **C3 Zéro dépendance système.** Avec `speechSynthesis` absent, puis avec une fausse voix dont `speak()` échoue au moindre appel, toutes les cibles couvertes fonctionnent (lecture via le fichier identifié, pas de repli). Tester aussi une piste manquante/illisible, lente, interrompue ; diagnostic clair, aucun crédit auditif si lecture incomplète. Aucun appel au micro. Adapter les anciens tests qui vérifiaient l'ancienne politique de repli, justifier chaque adaptation et garder les cas de panne/interruption/F1.
- **C4 Interface et pédagogie.** Contrôler de vrais clics sur noms et syllabes dès A-001/A-002, les 29 fiches, les mots et exemples (ex. بَيْتٌ, كِتَابٌ), les cartes, dictées, dialogues et reprises. Pour chaque famille d'écran, vérifier l'icône visible, le bon texte associé au fichier, la lecture jusqu'à la fin, le mode lent/×3 là où pertinent, sans chevauchement ni fuite de solution. Contrôler écran 320 px et téléphones simulés en clair/sombre, clavier et accessibilité ; captures avant/après.
- **C5 Hors ligne et mise à jour.** Tester la lecture intégrale du catalogue réel après installation et coupure réseau, sans voix système ; test `MAJ` depuis une version antérieure, cache HTTP compris ; aucune perte de profil ni brouillage des versions. Tester un vrai appareil Android/iPhone et Safari si possible, sinon le mentionner explicitement comme restant à valider. Distinguer preuves PWA et aperçu Claude ; ne pas confondre dépôt mis à jour avec aperçu publié.
- **C6 Non-régression.** Contrôles de contenu, défauts provoqués V4, profils, unitaires, recette T01-T20 et cas nommés, affichage, E2E des 26 séances ; conserver notamment MAD-001/F1, MAD-002, MAD-009/MAD-010, `MAJ`, `ORAL_memoire`, `DIALOGUE_changement`, reprise d'écoutes, sauvegarde et calendrier. Pas de réussite annoncée sans preuve. Les tests dont le comportement attendu évolue au titre de C3 sont adaptés sans affaiblir les garanties.

### Résultats des tests

Pas encore exécutés pour MAD-011 : cadrage Astra uniquement. Baseline du diagnostic : 29 MP3 sur le pilote (21 noms/syllabes + 8 textes), 3/29 noms de lettres, 0/79 mots distincts des fiches alphabet, 2/75 entrées non-lettres de `mots.json` couvertes par correspondance exacte du lecteur, 0/83 phrases, 0/97 mots hors livre, 0 approbation humaine. Le bilan de Claude pour MAD-009/010 ne couvre que les 29 fichiers existants.

**Livraison Claude Code (14 décembre 2026)** : [MAD-011_livraison.md](docs/audits/MAD-011_livraison.md), preuves `docs/audits/preuves_MAD-011/`.
- C1 : 1 474 cibles inventoriées (`MAD-011_inventaire.csv`), 1 474 fichiers présents, décodables, non muets, au bon texte ; 61 exclusions justifiées (aucun haut-parleur, sauf phrases à trou jamais lues) ; rapport par catégorie, par séance 26/26 et par écran (`MAD-011_couverture.md`) ; `build_contenu.py` refuse toute cible sans son ; `scripts/test_sons.py` (piste supprimée, corrompue, muette, modifiée, mauvais texte, son sans cible, séance sans son) : 0 échec.
- C2 : une voix (Piper ClArTTS, homme) ; licences et corrections phonétiques documentées ; brève 0,15 s / longue 0,34 s contrôlées sur 81 paires ; échantillon envoyé, avis du propriétaire en attente ; générés 1 474, valides 1 474, écoutés 0, approuvés 0.
- C3 : `speechSynthesis` absent puis piégé : jamais appelé (unitaires, `MAD011`, essais complets) ; pistes absente, illisible, lente, interrompue, tardive : jamais créditées (F1) ; 0 appel au micro ; anciens tests adaptés avec justification.
- C4 : `MAD011` : 53 écrans, 1 145 haut-parleurs, 831 vrais clics au bon fichier, 0 indisponible, lent et ×3 ; captures avant/après 390 px clair et 320 px sombre.
- C5 : 1 474 / 1 474 sons lus hors ligne après installation, morceau servi en 206 ; `MAJ` depuis 9de4849 et 5bd85c7 sans perte. Safari, iPhone et Android réels : restent à valider.
- C6 : contenu, défauts V4, profils, unitaires 76/76, T01-T20 20/20, cas nommés 53/53 et `MAD011`, affichage 0 défaut, essais complets ordinateur et iPhone SE simulé (26 séances, 0 voix de l'appareil, 0 son indisponible, 0 micro).

### Prochaine action

Astra contre-audite MAD-011 (C1 à C6) sur `main`. Le propriétaire donne son avis sur le timbre (`docs/audits/MAD-011_echantillon/`). MAD-004 (écoute par un arabophone) reste requis avant toute validation des sons. Ne lancer ni B-007, ni MAD-008, ni publication.

---

## MAD-013 — Voix F pour toutes les lettres et tous les mots, fiches à 7 positions, appli simplifiée
- Priorité : P1 · Statut : **À AUDITER** · Responsable actuel : Astra (audit) · Prochain intervenant : Astra, puis arabophone (MAD-004)
- Dépendances : MAD-012 (voix F) · Branche : `main` · Commit de référence : `612d678` · Pull Request : aucune
### Objectif
Ordre du propriétaire du 17 décembre 2026 (`DECISIONS.md`) :
- la voix F remplace Piper pour les lettres et les mots, avec un débit posé et des harakat justes ;
- les phrases n'ont plus de son ;
- chaque fiche de lettre a les 7 positions ;
- l'appli est plus simple, et son code et ses fichiers sont rangés.
### Périmètre
1. Pistes des lettres : 7 positions (َ ُ ِ, longues, أَ…ْ), puis tanwīn et chadda ; ا et ء adaptés (`pistes_lettre` = `pistesLettre`).
2. Plus de son pour un texte de plus d'un mot : aucune commande affichée, pas d'« indisponible » ; les exercices dont la consigne était un son de phrase sont adaptés.
3. Production par une seule commande (`scripts/sons.py produire`) :
   - VoxCPM2 local, voix F (référence `docs/audits/MAD-012_voix/F/reference.wav`) ;
   - contrôles automatiques (durée, silences, timbre, Whisper pour les mots, brève plus courte que la longue) ;
   - jusqu'à 5 seeds par son, traitement studio, MP3 ;
   - liste d'écoute des sons douteux.
4. Lots : lettres, puis mots ; chacun intégré, contrôlé et poussé.
5. Navigation simplifiée, fiches de lettres claires, code et fichiers inutiles retirés ; tests mis à jour.
### Critères d'acceptation
- C1 Tous les contrôles de `ARCHITECTURE.md` verts (recette, affichage, e2e : 0 son indisponible, 0 micro).
- C2 Chaque lettre et chaque mot écoutable a un son F ; aucun son de phrase ; aucun son Piper restant.
- C3 Aucune voyelle étirée artificiellement ; chaque son garde sa seed et ses mesures ; les douteux sont listés pour MAD-004.
- C4 Fiches de contexte, `STATUS.md`, `CHANGELOG.md` et relais à jour.
### Livré (18 décembre 2026)
- Compte rendu : [MAD-013_livraison.md](docs/audits/MAD-013_livraison.md) ; interface : [MAD-013_interface.md](docs/audits/MAD-013_interface.md) ; écoute : `docs/audits/MAD-013_ecoute.html`.
- C1 : contrôles verts, sauf `verifier` (13 refus brève/longue sur 10 paires de lettres, écrits tels quels).
- C2 : 979/979 sons F ; aucun son de phrase ; aucun son Piper.
- C3 : aucun étirement ; seed et mesures gardées pour chaque son ; 89 douteux listés.
- C4 : fiches de contexte, `STATUS.md`, `CHANGELOG.md`, relais à jour.
### Suite (18 décembre 2026)
- Synthèse arrêtée ; le propriétaire enregistre les 822 sons (`docs/audits/MAD-013_a_enregistrer.html`) ; plan d'intégration : `docs/audits/MAD-013_reprise.md`.
- Ergonomie (modèle : applis d'apprentissage populaires, principes seulement) : indicateurs en tête de l'accueil, proposition de délais en bas, titre du niveau hors du dessin, grande lettre et « Écouter » après les formes, son manquant « à venir ».
- 5 sons de tanwīn des séances remis ; contrôles : contenu « problemes: aucun », V4, profils, pannes de sons 0 échec, unitaires 77/77, recette 20/20, affichage 0 défaut, e2e ordinateur et iPhone SE propres, cas V18offre, V29, V4lettres, MAJ, MAD011, MAD013 réussis ; `verifier` non relancé.
### Prochaine action
Propriétaire : enregistrer les 17 parties. Claude Code : découper, nettoyer, intégrer. Astra : audit de MAD-013.

## MAD-012 — Recherche et conception de la voix arabe définitive (VoxCPM2, VoiceStudio)

- Priorité : P1 · Statut : **À AUDITER** (étude et prototypes livrés ; sélection par le propriétaire attendue) · Responsable actuel : propriétaire (écoute), Astra (audit) · Prochain intervenant : propriétaire, puis Astra.
- Branche : `main` · Pull Request : aucune · Ordre du propriétaire du 15 décembre 2026 (phases 1 à 5) ; la voix Piper ClArTTS actuelle est rejetée par le propriétaire.
- Contraintes : aucun son de MADINA modifié, appli inchangée, VoiceStudio non modifié, 1 474 fichiers non générés, rien publié, aucune dépense, aucun envoi à un prestataire ; aucune prononciation déclarée validée par un test automatique.

### Livré
- Compte rendu : [MAD-012_livraison.md](docs/audits/MAD-012_livraison.md) (étude, méthode, comparaison, recommandation, limites, commandes pour refaire).
- Voix A, B, C (Voice Design VoxCPM2, `openbmb/VoxCPM2` révision `7936080b…`, seeds 1101, 2202, 3303, 30 étapes, cfg 2,0) : démonstrations `docs/audits/MAD-012_voix/demo_voix_{A,B,C}.wav`, 41 tests isolés, 9 séries et leurs découpes par voix, WAV 48 kHz 24 bits ; page locale `docs/audits/MAD-012_voix/comparer.html` ; `parametres.json`, `mesures.json`.
- Script reproductible : `scripts/voix.py` (`generer`, `analyser`, `choisir`, `studio`, `compter`).
- 16 décembre 2026 (demande du propriétaire : voix plus professionnelle, son studio, plus standardisée) : voix E (présentateur, seed 5525) et F (présentatrice, seed 6606), référence choisie parmi 4 seeds chacune ; traitement studio (copie `studio/` : niveau commun, coupe-bas, compression douce, sans étirement vérifié) pour A, C, D, E, F ; démonstrations `demo_voix_{E,F}.wav` et `demo_voix_{A,C,D,E,F}_studio.wav` ; page à 6 voix (697 lecteurs).

### Résultat (mesures automatiques, à confirmer à l'oreille)
- Voix E : la plus uniforme (timbre 0,95, 19/22 isolés reconnus), mais brèves trop longues (بُ plus long que بُو), séries moins bien découpées (6/9), غَ isolé raté. Voix F : hauteur la plus régulière (phrases 202 à 204 Hz), timbre 0,94, mais بِ/بِي et بُ/بُو mal distingués, ضَ isolé raté. Studio : écart de niveau entre fichiers ramené de 0,8 à 2,9 dB à 0 à 0,4 dB.
- Voix D (féminine, ajoutée à la demande du propriétaire, seed 4404) : phrases exactes, 18/22 en découpe, mais brève et longue presque indistinctes.
- B écartée (timbre instable, dérapages). A : timbre le plus stable, meilleures découpes (19/22 mots reconnus par Whisper). C : meilleurs isolés (17/22), voyelles longues les plus nettes, mais enregistrement très faible et hauteur variable.
- Syllabes seules fragiles (modèle instable sous une seconde) : méthode à trouver avant toute production.

### Suite
- 16 décembre 2026 : le propriétaire trouve F bien ; essai F sur les 29 noms de lettres et 22 mots de l'appli (`docs/audits/MAD-012_voix/essai_F/`, compte rendu section 4 ter) : récitations complètes, 2 lettres reprises (seed 6607), doutes à écouter (ع, ك, ح, خ, ظ, ق).
- Propriétaire : écouter l'essai F (alphabet et mots) et décider si l'on poursuit avec F. Puis MAD-004 : écoute par un arabophone. La production des 1 474 fichiers attend ces deux validations et un nouvel ordre.

## MAD-014 — Missions de correction du 24 décembre 2026, sauf audio
- Priorité : P1 · Statut : **À AUDITER** · Responsable actuel : Astra (audit) · Prochain intervenant : propriétaire (décisions), Astra (audit)
- Dépendances : revérification A (patch `muse`) · Branche : `muse` (aucune fusion sans accord) · Commits : `404368c`, `9e8987f`, `754c1cd`, `d23ac61`, `0bf659c`, lot 6 · Pull Request : aucune
### Objectif
Ordre du propriétaire (24 décembre 2026) : « Applique ce que muse a dit sauf pour les audio ».
### Périmètre
- Lots 0, 1 (sauf 1.4, 1.5), 3, 4 (sauf 4.2, 4.3), 5 (direction 1), 6 ; recommandations claires appliquées (direction artistique 1, révisions a + b).
- Exclus : lot 2 et tout l'audio ; lots 7, 8, émojis, intercalage (questions au propriétaire).
### Critères d'acceptation
- Contrôles de `ARCHITECTURE.md` verts, sauf les rouges nommés dus aux 2 sons ة/ى absents (build : 2 lignes ; cas MAD011 ; e2e « sons indisponibles [ى, ة] »).
- Aucune fusion dans `main`, aucune publication, aucun push forcé.
### État
Fait et poussé sur `muse`. Détail et reprise : `docs/audits/MAD-014_reprise.md`.

## MAD-015 — Propositions du « Document unique MADINA pour Claude » (24 décembre 2026), sauf audio
- Priorité : P1 · Statut : **À AUDITER** · Responsable actuel : Astra (audit) · Prochain intervenant : propriétaire (décisions), Astra (audit)
- Dépendances : MAD-014 · Branche : `muse` (aucune fusion sans accord) · Pull Request : aucune
### Objectif
Appliquer les propositions de la Partie II qui ne touchent ni l'audio ni une décision réservée au propriétaire.
### Périmètre
- Faits : P-05, P-02, P-13, P-11, P-06, P-09 ; après décisions du propriétaire (24 déc.) : P-08 (8 cartes par séance B), P-03 / lot 4.3 (intercalage dans « S'entraîner »), licence : aucune.
- Exclus : P-01, P-04, P-07, P-12 (audio, précache) ; rappel d'ouverture et ancien item au quiz (P-03) ; P-14, P-15 (différés) ; P-10 (fait en MAD-014).
### Critères d'acceptation
- Unitaires (`app/mad015.test.mjs`, dont `entrelacer` ≥ 15 %), `test_v4.py` (variante d'ordre), build : charge B bloquante et conforme, cas recette `MAD015` (item mêlé venu d'une séance déjà faite), affichage 0 défaut (`#/lettres`, `#/progres`).
- Rouges attendus inchangés (ة/ى sans son).
### État
Fait et poussé sur `muse`. Reprise : `docs/audits/MAD-015_reprise.md`.

## MAD-016 — Refonte « 5 étoiles » : contenu et écrans (24 décembre 2026)
Statut : À AUDITER. Demande du propriétaire : corriger le contenu, d'abord les premiers cours, et rendre l'appli simple et vendable, dans `main`, avec des agents. Fait : voir `docs/audits/MAD-016_reprise.md`.

## MAD-017 — Accompagnement pas à pas (24 décembre 2026)
Statut : À AUDITER. Demande du propriétaire : leçon avant toute question, révisions, progression douce, erreurs reprises avec mesure. Fait : voir `CHANGELOG.md` et `PEDAGOGY.md` (« Structure d'une séance », « Règles permanentes »). Reste : essai avec de vrais débutants ; durées réelles.

## MAD-018 — Tri du document « hors audio » (24 décembre 2026)
Statut : À AUDITER. Fait, écarté, différé et raisons : `docs/audits/MAD-018_tri.md`. Reste : essai par de vrais débutants (propriétaire), puis décider de la banque EPR-A, du journal v2 et des révisions proposées.

## MAD-019 — Police arabe et mise en page des textes (24 décembre 2026)
Statut : À AUDITER. Fait : voir `CHANGELOG.md`. Reste : avis du propriétaire sur son téléphone ; proposition visuelle de Gemini à étudier avant toute refonte.
