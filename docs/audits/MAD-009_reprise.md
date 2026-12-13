# MAD-009 : fiche de reprise (pour Claude Code)

Fiche courte à relire après une coupure de contexte, à la place de l'historique de la conversation. Elle est tenue à jour à chaque commit de MAD-009.

## Où on en est
- **Étape 1 (F1 et MAD-002) :** faite, commit `f671cd2`. Preuves avant/après dans `docs/audits/preuves_MAD-009/`.
- **Étape 2 (sons A-004, lecteur commun) :** faite (commit « MAD-009 : étape 2 »). Tests : `MAD009son`, `lecteur.test.mjs`. Script de contenu : `work/v4/mad009_contenu.py 2`.
- **Étape 3 (pédagogie A-004, B-001, A-001) :** faite (commit « MAD-009 : étape 3 »). Livraison : `MAD-009_livraison.md`. Transmission à Astra envoyée.
- **Suite :** attendre le contre-audit d'Astra et la décision du propriétaire. Ne rien généraliser.

## Suite, dans l'ordre
1. **Étape 3 : par un script rejouable `work/v4/mad009_contenu.py`.**
   - A-004 : 3e notion « Entendre ح et خ » (حَ/خَ, puis حِ/خِ, puis حَالٌ/خَالٌ), une écoute guidée puis une sans modèle, une dictée de syllabe en vocalisation, une réécoute comparée après une erreur.
   - B-001 : suite d'objets (oral 🖊️ répéter, oral 📖 répondre, libre 🔑 demander مَا هَٰذَا؟, libre 🪑 هَٰذَا كُرْسِيٌّ.).
   - A-001 : q3 ordre بَا|بٌ (pièges بَ|ابٌ) ; q5 qcm « combien de groupes dans دَرْسٌ ? » (les pièces de lettres non liantes seraient identiques à l'écran).
   - Protocole MAD-005 : `docs/audits/MAD-005_protocole_pilotes.md` (écrit).
2. **Preuves :**
   - toutes les commandes d'`ARCHITECTURE.md` ;
   - captures des deux pilotes ;
   - `docs/audits/MAD-009_livraison.md`, avec des comptes séparés ;
   - mettre à jour STATUS, CHANGELOG, TASKS et `VERSION` dans `sw.js` ;
   - push, puis transmission à Astra.

## Garde-fous
- Aucune publication, y compris la page d'essai privée, aucune dépense et aucun service externe sans accord.
- Aucune nouvelle leçon, aucune généralisation.
- La voix de synthèse reste « provisoire » tant qu'un arabophone ne l'a pas écoutée (MAD-004).
- La voix ClArTTS (`ar_JO-clartts-medium.onnx`, sha256 `51b34b7b…8a09`) n'est pas dans le dépôt. Pour la récupérer, voir `scripts/sons.py`.
