# MAD-015 : reprise (branche `muse`, « Document unique MADINA pour Claude » du 24 décembre 2026)

Document reçu du propriétaire le 24 décembre 2026, sans autre consigne. La Partie I reprend les missions déjà faites en MAD-014 (vérifiées, 4.1 compris). La règle « sauf audio » reste appliquée.

## Fait
- P-05 : `etatProtection` (logic.js), `blocProtection()` dans Réglages → Sauvegarde ; transfert guidé en 3 étapes.
- P-02 : `entreeJournal`, `ajouterJournal`, `fusionJournal` ; écrit dans `noterCarte` ; `etat.journal` + `etat.journalResume` ; contrôlé par `validerSauvegarde`.
- P-13 : `statsJournal` → bloc « Mémoire » de Progrès (régularité et cartes dues y étaient déjà).
- P-11 : `exportAnki` → bouton « Exporter mes mots » (Sauvegarde).
- P-06 : `ecranLettres()` (`#/lettres`, bouton sur l'écran Alphabet) ; `poidsLettre`, `tirerLettre`, `noterLettre` ; `etat.lettres` contrôlé à l'import.
- P-09 : `jugerLibre(...).admise`, `jugerOrdre` ; build : variantes d'ordre = mêmes mots ; ARCHITECTURE (normalisation, provenance).
- P-08 : build, ligne « charge B » (`CHARGE_B_MAX = 8`) : B-001, B-002, B-004, B-005, B-006 à 12.
- Tests : `app/mad015.test.mjs` (6 tests), `test_v4.py` (P-09), cas recette `MAD015`, écrans `lettres` et `progres` dans `tests/affichage.js`.

## Non fait, et pourquoi
- Audio (exclu) : P-01, P-04, P-07, P-12.
- Décisions du propriétaire : P-03 (intercalage, lié à 4.3) ; couper les séances B à 8 mots (P-08) ; licence du contenu (P-09).
- Différés par le document : P-14, P-15. P-10 : fait en MAD-014 (relecture arabophone à faire).
- Non vérifié : import réel du TSV dans Anki ; Safari et vrais téléphones (avertissement 7 jours, `persisted()`).
