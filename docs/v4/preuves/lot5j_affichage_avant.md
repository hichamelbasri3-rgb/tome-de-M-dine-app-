# Lot 5J : essais d'affichage, résultats avant correction

Commande : `node tests/affichage.js` (code du commit 6506b39, plus la vérification de largeur des onglets ajoutée ensuite).

- 10 défauts : à 320 px, clair et sombre, sur les 5 écrans hors séance : libellés « Parcours » et « Vocabulaire » collés (grille de 6 colonnes pour 5 onglets depuis le lot 5A).
- Après passage à 5 colonnes : 10 défauts « onglets de largeurs inégales, Vocabulaire (60 px dans 60 px) » : la colonne de « Vocabulaire » s'élargit, la pastille de l'onglet actif ne suit plus et rogne le mot (visible en sombre).
- D9 : `node tests/recette.js V4d9` → ÉCHEC « 390 px clair : barre transparente au-dessus de 2 texte(s) (fond rgba(0, 0, 0, 0)) ».
