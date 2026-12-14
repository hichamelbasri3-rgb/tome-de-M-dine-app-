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
