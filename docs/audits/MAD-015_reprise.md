# MAD-015 : reprise (branche `muse`, « Document unique MADINA pour Claude » du 24 décembre 2026)

Document reçu du propriétaire le 24 décembre 2026, sans autre consigne. La Partie I reprend les missions déjà faites en MAD-014 (vérifiées, 4.1 compris). La règle « sauf audio » reste appliquée.

## Fait
- P-05 : `etatProtection` (logic.js), `blocProtection()` dans Réglages → Sauvegarde ; transfert guidé en 3 étapes.
- P-02 : `entreeJournal`, `ajouterJournal`, `fusionJournal` ; écrit dans `noterCarte` ; `etat.journal` + `etat.journalResume` ; contrôlé par `validerSauvegarde`.
- P-13 : `statsJournal` → bloc « Mémoire » de Progrès (régularité et cartes dues y étaient déjà).
- P-11 : `exportAnki` → bouton « Exporter mes mots » (Sauvegarde).
- P-06 : `ecranLettres()` (`#/lettres`, bouton sur l'écran Alphabet) ; `poidsLettre`, `tirerLettre`, `noterLettre` ; `etat.lettres` contrôlé à l'import.
- P-09 : `jugerLibre(...).admise`, `jugerOrdre` ; build : variantes d'ordre = mêmes mots ; ARCHITECTURE (normalisation, provenance).
- P-08 (décision du propriétaire : « fais le mieux selon toi ») : `CHARGE_B_MAX = 8` bloquant ; `work/mad015_charge_b.py` passe 4 mots par séance B-001, B-002, B-004, B-005, B-006 en découverte (`"carte": false`) : on garde les mots grammaticaux, puis les plus travaillés dans la séance, puis les plus fréquents dans le livre. Essentiels : 106 → 86.
- P-03 / lot 4.3 (« la meilleure règle, choisis-la ») : `entrelacer` (logic.js) ; `entrainer` charge les 4 dernières séances faites du même module (`anciensDe`, partagé avec `approfondir`), items marqués `_mele` (hors tentative, `data-mele` sur le badge) ; e2e : `passerMeles`.
- Licence : aucune pour l'instant (propriétaire) ; ARCHITECTURE et DECISIONS.
- Tests : `app/mad015.test.mjs` (7 tests), `test_v4.py` (P-09), cas recette `MAD015`, écrans `lettres` et `progres` dans `tests/affichage.js`.

## Non fait, et pourquoi
- Audio (exclu) : P-01, P-04, P-07, P-12.
- P-03 : rappel d'ouverture (6-8 anciens en tête) et 1-2 anciens au quiz non faits : le quiz valide la séance ; la séance B a déjà son `rappel`.
- Décisions restantes du propriétaire (après essai de la page `muse`) : émojis, cap, fusion dans `main`.
- Différés par le document : P-14, P-15. P-10 : fait en MAD-014 (relecture arabophone à faire).
- Non vérifié : import réel du TSV dans Anki ; Safari et vrais téléphones (avertissement 7 jours, `persisted()`).
