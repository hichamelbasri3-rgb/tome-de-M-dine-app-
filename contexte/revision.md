# Contexte : révision, cartes, profil

## Règles
- Cartes à 4 notes (À revoir, Difficile, Bien, Facile) ; délais `essai` (modèle du cahier, profils neufs) ou `valides` (1, 3, 7, 14, 30, 90 j, décision du 5 décembre 2026) ; plafond quotidien `revisionsMax` puis entraînement libre sans effet.
- Erreur : la carte repart en boîte 1 ; raisons par compétence (`ecoute`, `ecriture`, `reemploi`, clé historique `prononciation`) ; Mes erreurs reprend chaque difficulté sous une autre forme.
- Écoute non entendue jusqu'au bout : « à vérifier », la carte garde boîte et date (F1, V25).
- Aucun profil perdu : toute sauvegarde ancienne est complétée sans perte (migrations dans `app/logic.js`).

## Fichiers
- `app/logic.js` (`reviser`, `planifier`, `sensCarte`, `effetNote`, `delaiAffiche`, migrations, `.ics`) ; `app/app.js` (révision, `plafondAtteint`, Mes erreurs, réglages).
- État `localStorage` `mam_v1` : `ARCHITECTURE.md` (« Données sur l'appareil »).

## Tests
- `node --test app/*.test.mjs` ; recette `V12` à `V33`, `V18*`, `G5revision`, `MAD002calendrier`, `B_reprise`, `B_avis` ; fixtures `tests/fixtures/`.

## État (24 décembre 2026, revérification A, branche `muse`)
- MAD-001 et MAD-002 validés. Sauvegarde durcie : import après épreuve réparé (format `dernier.verdict`), réglages validés/normalisés (listes blanches `logic.js`), copies illisibles en liste bornée horodatée, version future jamais écrasée, « Tout effacer » complet (copies + cache rappel), restauration d'avant-import réversible. Tests : `app/reverification.test.mjs`.
- MAD-014 (branche `muse`) : titres R-001 à R-005 « sur les séances disponibles » ; R-002 vide masquée ; test annoncé comme diagnostic partiel ; deux onglets : l'écran passif (Accueil, Séances, Cartes, Ma semaine, Progrès, Mes erreurs) est redessiné après la fusion (`rafraichirSiPassif`).
- MAD-015 (branche `muse`) : items mêlés à « S'entraîner » (P-03) comptés pour leur séance comme en révision ; journal local des réponses notées (`etat.journal`, 5 000 au plus, P-02), écrit par `noterCarte`, fusionné entre onglets ; Progrès → « Mémoire » (P-13) ; export TSV des mots pour Anki (P-11).
- MAD-016 : Révision, Progrès et Réglages en rubriques repliées ; proposition de rythme seulement après une première révision ; aucun item mêlé avant A-005.
- MAD-017 : chaque séance commence par 3 questions reprises des séances faites (2 de la précédente, 1 plus ancienne ; `rappelAncien`) ; après une erreur, essai aidé puis essai sans aide (`L.aider`), la difficulté n'est comptée qu'une fois ; jour 2 d'une séance longue : cartes dues puis vérifications du jour 1.
- MAD-018 : `revisionsMax` vaut 30 par défaut ; après 7 jours d'absence et plus de 12 cartes dues, `cartesReprise` propose 12 cartes, boîtes hautes d'abord ; `ecranCartes` introduit aussi les mots en attente ; `statsJournal` ignore les erreurs d'exercice (note -1) et borne les oublis à 30 jours.
