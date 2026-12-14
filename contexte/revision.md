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

## État (14 décembre 2026)
- MAD-001 et MAD-002 validés ; aucune modification de cette partie par MAD-011.
