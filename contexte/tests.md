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

## État (14 décembre 2026, MAD-011)
- Tout vert : unitaires 76/76, T01-T20 20/20, 53/53 cas nommés, `MAD011`, `MAJ` (deux versions), affichage 0 défaut, e2e ordinateur et iPhone SE simulé.
