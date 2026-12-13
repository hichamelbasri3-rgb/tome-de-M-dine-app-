# MAD-009 : fiche de reprise (pour Claude Code)

Fiche courte à relire après une coupure de contexte, à la place de l'historique de la conversation. Elle est tenue à jour à chaque commit de MAD-009.

## Où on en est
- **Étape 1 (F1 et MAD-002) :** corrigée et testée. Preuves avant/après dans `docs/audits/preuves_MAD-009/`.
- **Étape 2 (sons A-004) :** déjà fait :
  - `scripts/sons.py` : synthèse locale Piper ClArTTS, téléchargement accepté par le propriétaire le 13 décembre 2026 ;
  - 29 fichiers `app/sons/*.mp3` et `app/content/fr/sons.json`, tous au statut « provisoire » ;
  - `app/lecteur.js`, lecteur commun, avec 12 tests unitaires.

  **Reste à intégrer :** le branchement dans `app.js` (voir la suite).
- **Étape 3 (pédagogie A-004, B-001, A-001) :** pas commencée.

## Suite, dans l'ordre
1. **Étape 2 : brancher `lecteur.js` dans `app.js`.**
   - `parler()` devient une enveloppe du lecteur. Remplacer la condition `voixArabe` par « un son est disponible pour ce texte ».
   - Mode lent (×0,75), ×3 et le dialogue « tout » passent par le lecteur.
   - Supprimer la règle CSS qui masque `.son` sous `.sans-voix`.
   - Charger `sons.json` au démarrage. Ajouter `lecteur.js`, `sons.json` et `sons/*.mp3` au précache de `sw.js`.
   - Ajouter « Tester le son » : il essaie le fichier et la voix, et affiche le résultat en clair.
   - Sur `voiceschanged`, rafraîchir les commandes sans effacer la réponse.
   - Reprise des écoutes le jour même quand le son revient. Attention : V04 vérifie aujourd'hui « pas le jour même sans voix ».
   - Bilan : séparer « vérifiées » et « écoutes à faire ».
   - Leçon A-004 : séries Nom / Son / Mot, une à la fois, avec ×3 et auto-écoute ; bloc de comparaison حَ/خَ. Ne jamais envoyer une consonne nue au moteur.
   - Tests recette du lecteur : absence, retard, échec, silence, réussite, interruption, piste illisible (bloquer `**/sons/**`).
   - Dans les tests F1, bloquer `sons/` pour garder le cas « sans son ».
   - Consigner l'accord ClArTTS dans `DECISIONS.md`.
2. **Étape 3 : par un script rejouable `work/v4/mad009_contenu.py`.**
   - A-004 : 3e notion « Entendre ح et خ » (حَ/خَ, puis حِ/خِ, puis حَالٌ/خَالٌ), une écoute guidée puis une sans modèle, une dictée de syllabe en vocalisation, une réécoute comparée après une erreur.
   - B-001 : suite d'objets (🖊️ قَلَمٌ, 📖 كِتَابٌ, ordre مَا|هَٰذَا؟, 🚪 هَٰذَا بَابٌ).
   - A-001 q3/q5 : ordre بَا|بٌ et دَ|ا|رٌ, consignes sans l'ordre des lettres.
   - Protocole MAD-005.
3. **Preuves :**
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
