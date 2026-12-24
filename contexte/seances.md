# Contexte : séances (contenu pédagogique)

## Règles impératives
- Contenu **original** ; des livres, seulement notions et mots ; jamais Coran, hadith, du'a, poésie ni phrases des livres ; **aucune référence de verset** (`AGENTS.md`).
- Aucune nouvelle leçon sans tâche cadrée et accord (B-007 bloqué : MAD-006).
- Élève silencieux : ni micro, ni « dites, répétez, lisez à voix haute » (MAD-010 ; contrôle `PAROLE`).
- Explications classiques, sans métaphore ni émoji.
- Modifier un JSON contenant de l'arabe par un script Python `-I`, rejouable dans `work/`.
- Tout texte arabe écoutable ajouté doit recevoir son fichier son (`audio.md`).

## Où lire
- Structure, format V4, guide, règles permanentes : `PEDAGOGY.md` (sections « Structure d'une séance », « Format V4 », « Guide de construction », « Règles permanentes »).
- Formats JSON, champs, identifiants, contrôles : `ARCHITECTURE.md` (« Application : fichiers, séances, formats », « Identifiants, compétences, contrôles »).
- Décisions : `DECISIONS.md`.

## Fichiers
- `app/content/fr/seances/<id>.json`, `epreuves/`, `grammaire.json`, `hors_livre.json` ; `index.json` et `mots.json` générés.
- Mots admis : `inventaire/` (banque du relevé).

## Après une modification de séance
1. `python3 -I scripts/build_contenu.py` (`problemes: aucun`), `test_v4.py`, `test_profils.py`.
2. Sons : `sons.py inventaire`, `fabriquer`, `verifier`.
3. `VERSION` dans `app/sw.js` ; `ETAT` dans `scripts/bilan_seances.py` ; fiche `TASKS.md`, `STATUS.md`, `CHANGELOG.md`.

## État (14 décembre 2026)
- 26 séances : A-001 à A-015, B-001 à B-006, R-001 à R-005 (format V4) ; épreuve A.
- MAD-011 : seule retouche de contenu, رِيالٌ → رِيَالٌ (fiche ا, `work/mad011_riyal.py`).
- MAD-013 (`work/mad013/phrases_sans_son.py`) : les 14 exercices dont la consigne était un son de phrase (B-001 à B-006) sont devenus des lectures (phrase écrite, choix en images), une traduction (dictées B-004, B-006) ou un choix de phrase (quiz B-006) ; consignes, conseils et libellés « écoutez » de ces exercices → « lisez » ; aucun mot arabe ajouté ni retiré. Un exercice `audio` d'un seul mot reste une écoute ; une phrase ne reçoit jamais de son.

## MAD-015 (24 décembre 2026, branche `muse`)
- `variantes` : textes pour `libre`, autres ordres des mêmes mots pour `ordre` (contrôlés) ; retour « Juste (forme admise) » / « Ordre admis lui aussi ».
- Charge B signalée par le build (cible 8 mots nouveaux évalués ; 5 séances à 12) : couper est une décision du propriétaire.
