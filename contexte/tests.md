# Contexte : tests et preuves

## Commandes
- Liste complète et résultats attendus : `ARCHITECTURE.md` (« Commandes »). Serveur : `(cd app && python3 -m http.server 8765)`.
- Rapides (moins de 2 min) : `build_contenu.py`, `test_v4.py`, `test_profils.py`, `test_sons.py`, `sons.py test`, `sons.py verifier`, `node --test app/*.test.mjs`.
- Longs : `node tests/recette.js` (T01-T20, environ 20 min) ; 53 cas nommés de `docs/audits/preuves_MAD-009/contre_audit2/liste_cas.txt` (environ 1 h 30) ; `MAD011` ; `tests/e2e.js` (ordinateur puis `TELEPHONE="iPhone SE"`, environ 25 min chacun) ; `tests/affichage.js`.

## Règles
- Sorties dans des fichiers ; n'afficher que le bilan et les échecs (économie de jetons).
- Aucun test désactivé pour obtenir du vert ; un test dont l'attente change est adapté avec sa justification en commentaire.
- Passe finale complète sur l'état stable avant « À AUDITER » ; ne rien modifier pendant une passe.
- Preuves : `docs/audits/preuves_<tâche>/`.

## Repères dans `tests/recette.js`
- `ouvrir(etat, hash, { sons, init, avant, horloge })` : sans `sons`, catalogue vide (aucun son).
- `voixSimulee(mode)` : faux lecteur audio (`parlante`, `muette`, `panne`, `interrompue`, `tardive`, `retard`, `absente`) ; la voix de l'appareil est un piège compté dans `__voixAppelee`.
- `tests/e2e.js` : sondes MAD-010 (micro) et MAD-011 (voix de l'appareil, « son indisponible ») ; attend la fin du son sur une carte d'écoute.
- MAD-013 : `MAD013` (fiche à 7 positions exactement, sans tanwīn ni chadda, aucune commande de son sur une phrase) ; `app/lettres.test.mjs` (pistes de l'appli = `pistes_lettre`, Python appelé par le test) ; T16 joue l'écoute au quiz sur A-013 (B-006 n'en a plus) ; T16 et V04 sur A-013 ; la dictée testée (F1*, MAD009son, B_reprise, B_avis…) est `A-015.e5.1` (un mot) au lieu de `B-006.e9.3` (phrase) ; B_modele, G2dialogue et DIALOGUE_changement vérifient que les phrases restent muettes (la coupure de lecture est couverte par `lecteur.test.mjs`).

## État (24 décembre 2026, revérification A)
- Unitaires 83/83 (dont `app/reverification.test.mjs` : app.js exécuté sous harnais DOM Node) ; défauts V4/profils/sons 0 échec ; `build_contenu.py` : seuls les 2 sons ة/ى manquants ; `verifier` : 85 fautes (voir `audio.md`). Recette T01-T20, affichage et e2e non rejoués ce jour-là (Playwright absent) ; derniers résultats connus : 18 décembre, tout vert.
- MAD-014 (24 décembre 2026, branche `muse`) : unitaires 90/90 (`app/a11y.test.mjs` : 6.2 tableau et tracé, 6.4 observateurs) ; `tests/affichage.js` bloque toute zone < 44 px (écrans `semaine` et `reglages` ajoutés ; zone d'une case à cocher = case + libellé ; exception : `.mot-touche, .ecoutable`) ; cas `MUSE` complété (deux onglets : Séances redessiné après fusion) ; aide `repondre` : tri raté = mauvaise colonne puis bonne. Rouges attendus : cas MAD011, e2e « sons indisponibles [ى, ة] », 2 lignes ة/ى du build.
- MAD-015 : `app/mad015.test.mjs` ; cas `MAD015` (protection, export Anki, journal, mémoire, entraînement des lettres, intercalage) ; `test_v4.py` : variante d'ordre ; affichage : écrans `lettres` et `progres` ; e2e : `passerMeles` répond aux items mêlés.
- MAD-016 : `app/ecrans.test.mjs` ; cas `MAD016ecrans`, `MAD016seance` ; `affichage.js` parcourt les écrans de A-003, B-001 et B-004 ; `test_v4.py` : mots de A-001 avec ب.
- MAD-017 : `app/mad017.test.mjs` ; cas `MAD017` (rappel, trois erreurs de suite) ; `MAD002` (jour 2) ; `e2e.js` vérifie le rappel et l'absence de question avant la leçon.
- MAD-019 : `app/mad019.test.mjs` (découpage des textes et des consignes).
- MAD-018 : `app/mad018.test.mjs` ; cas `MAD018` (reprise après absence, mots en attente) ; `.github/workflows/controles.yml` à chaque envoi dans `main` (seuls les 2 sons ة/ى sont attendus en rouge ; à retirer du fichier quand ils seront enregistrés).
