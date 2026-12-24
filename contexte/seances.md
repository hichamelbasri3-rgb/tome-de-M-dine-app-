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

## MAD-017 (24 décembre 2026)
- Aucune question avant la leçon ; exercices du plus guidé au plus autonome ; premier exemple de chaque notion résolu ; deux jours si la durée estimée dépasse 30 min (A-015, B-001 à B-006). Tout est contrôlé par `build_contenu.py` ; script rejouable `work/mad017_seances.py`.
- Le rappel des séances d'avant est composé par l'appli : inutile de l'écrire en module A.

## MAD-016 (24 décembre 2026)
- Leçon et exemples : un écran par idée (`ecransLecon`, `app/logic.js`) ; un titre ne reste jamais seul ; détails repliés ; reprise à l'écran quitté.
- Une leçon de lettre s'appuie sur des mots qui contiennent la lettre : `work/mad016_lettres.py` ; A-001 contrôlée par `test_v4.py`.
- Conseil « Pour une question semblable » : seulement après une erreur. Rien de mêlé avant A-005.
- Aucune note de travail dans le texte de l'élève.

## MAD-015 (24 décembre 2026)
- `variantes` : textes pour `libre`, autres ordres des mêmes mots pour `ordre` (contrôlés) ; retour « Juste (forme admise) » / « Ordre admis lui aussi ».
- Charge B (décision du propriétaire, 24 déc.) : 8 mots nouveaux en carte au plus par séance B, contrôle bloquant ; le surplus reste en découverte (`"carte": false`, `work/mad015_charge_b.py`).
- Intercalage (P-03) : l'appli mêle à « S'entraîner » jusqu'à 1 item sur 5 des séances du même module déjà faites (`entrelacer`) ; inutile d'en écrire dans le contenu (les `"ancien": true` écrits comptent).
- Licence du contenu : aucune pour l'instant.

## MAD-019 (24 décembre 2026) : mise en page des textes
- Rien à écrire de spécial : `aere()` et `consigne()` (`app/app.js`) coupent les textes à l'affichage, une phrase par ligne avec majuscule, jamais dans une parenthèse, une citation ou une phrase arabe.
- Une énumération s'écrit avec `\n` dans `fr` (un élément par ligne). Une consigne s'écrit « Amorce : question ? (note longue) ».
- « ؟. » est refusé par `build_contenu.py` : le « ؟ » suffit.

## MAD-018 (24 décembre 2026)
Sens des mots de découverte pris sur la forme exacte ; vrai/faux du module A équilibrés (contrôle : 60 % au plus) ; une lettre ne peut être proposée dans une question notée avant sa leçon ; motifs « . : », « . = », « ؟ ? » et « ā’ » interdits. Script : `work/mad018_contenu.py`. Seuil du quiz affiché en réponses (`seuilQuiz`). Révisions R numérotées 22 à 26 : à décaler quand B-007 arrivera (le build refuse un numéro en double).
