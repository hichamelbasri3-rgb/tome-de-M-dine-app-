# MAD-014 : reprise (branche `muse`, document « Missions de correction » du 24 décembre 2026)

Ordre du propriétaire (24 décembre) : « Applique ce que muse a dit sauf pour les audio ».
- Branche `muse` (poussée), aucune fusion dans `main`, rien publié, aucun push forcé.
- Exclus (audio) : lot 2 entier, 1.4 (format des sons), 1.5 (catalogue des sons), 4.2 (items d'écoute), doublon de son طُلّاب.
- Recommandations claires appliquées : direction artistique 1, révisions (a)+(b).

## Fait
- Patch muse `404368c` ; lot 1 `9e8987f` ; lot 3 `754c1cd` ; lot 4 `d23ac61` ; lot 5 `0bf659c` ; lot 6 (commit « MAD-014 lot 6 »).
- Lot 6 : cibles < 44 px bloquantes (`tests/affichage.js`, la zone d'une case à cocher comprend son libellé ; exception : mots touchables d'une phrase) ; grilles de 7 jours pleine largeur à ≤ 360 px ; `.tableau-defile` focusable (`role="region"`) ; `th scope="col"` ; canevas de tracé `role="img"` + consigne liée ; boutons de forme `aria-pressed` ; `NotoNaskhArabic.woff2` (conversion sans perte, licence OFL sans nom réservé, rendu identique au pixel sur 3 écrans) ; `font`/`font-size` en rem (identique au pixel sur 8 écrans) ; `suivi()` + déconnexion dans `router()` ; `rafraichirSiPassif()` après fusion d'onglets et changement de jour.
- Recette : aide `repondre` (tri raté) corrigée ; le cas G5revision échouait au hasard quand le tri B-001.e1.1 était tiré.

## Rouges attendus (sons ة/ى absents, audio exclu)
`build_contenu.py` (2 lignes « cible sans fichier son ») ; cas MAD011 ; e2e « sons indisponibles [ى, ة] ». Régénérer `index.json`/`mots.json` seulement en ignorant ces 2 lignes (commande dans l'historique de la session), jamais en affaiblissant le contrôle.

## Non fait
- Version de cache tirée du contenu (facultative) ; sous-ensemble de police (non nécessaire après woff2).
- Questions au propriétaire : émojis du contenu ; intercalage (règle 1/5 ou règle réécrite) ; cap (usage perso ou publication, lot 7) ; lot 8 ; choix final de la direction artistique sur vrai téléphone ; fusion de `muse` dans `main`.
- Relecture arabophone avant fusion : formes au féminin de B-005, formulation du tanwīn des formules (A-004).
- Remarque contenu : le conseil de B001.vocab (« Associez chaque mot à son image, puis réécoutez-le ») s'affiche aussi pour le tri B-001.e1.1, qui n'a ni image ni son.
