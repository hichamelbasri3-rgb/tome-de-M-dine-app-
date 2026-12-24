# Contexte : hors ligne et mise à jour

## Règles
- Toute modification de séance ou de code de l'appli : changer `VERSION` dans `app/sw.js` (sinon les installations gardent l'ancien code ; erreur déjà commise avec MAD-010).
- Fichiers téléchargés à neuf à l'installation (`cache: 'reload'`) ; mise à jour refusée si un fichier manque ; anciens caches `mam-*` effacés ; cache `madina-rappel` gardé.
- Sons : la liste vient de `sons.json` (rien à recopier) ; requêtes par morceaux (Range) servies en 206 ou 416 (Safari).

## Fichiers et tests
- `app/sw.js` ; `ARCHITECTURE.md` (« Hors ligne »).
- `node tests/recette.js MAJ` (depuis `9de4849`) et `MAJ_DEPUIS=5bd85c7 node tests/recette.js MAJ` ; `MAD011` (catalogue entier hors ligne, 206).

## Pièges connus
- Ne rien changer (catalogue, `VERSION`) pendant qu'une passe de tests tourne : échecs parasites.
- Lecture hors ligne en parallèle sous forte charge : délais dépassés ; relancer seul avant de conclure.
- Non testé : Safari, vrais iPhone et Android (13,7 Mo de sons à la première installation).

## État (24 décembre 2026, revérification A, branche `muse`)
- `VERSION` = `mam-2026-12-24-mad019-1` (MAD-019 : Scheherazade New 500/700 remplace Amiri dans le précache ; MAD-018, MAD-017, MAD-016 ; MAD-014 : Amiri 400/700 + Source Serif 4 woff2 précachées ; Manrope retirée, certificat et fiche d'écriture en Source Serif 4 ; Noto Naskh précachée en woff2, 123 464 o au lieu du TTF de 307 592 o, conversion sans perte). Lecture dans le seul cache de la version ; repli navigation hors ligne vers `index.html` ; échec d'installation du précache (822 sons, 13,7 Mo, tout-ou-rien) signalé à l'utilisateur avec réessai ; rechargement de mise à jour jamais pendant séance, épreuve ou cartes.
