# MAD-013 : livraison (18 décembre 2026)

Ordre du propriétaire du 17 décembre 2026 (`DECISIONS.md`, fiche MAD-013 de `TASKS.md`). Tout est dans `main`, depuis `cb54580` (cadrage).

## 1. Ce qui change pour l'utilisateur
- **Une seule voix, F** (VoxCPM2, présentatrice), pour chaque lettre et chaque mot : 979 sons, 17 Mo. Piper n'est plus utilisé ; crédits mis à jour (VoxCPM2, licence Apache 2.0).
- **Plus aucun son de phrase** (texte de plus d'un mot) : ni bouton, ni « indisponible ». 14 exercices de B-001 à B-006 qui reposaient sur un son de phrase sont devenus des exercices de lecture ou de traduction (`work/mad013/phrases_sans_son.py`).
- **Fiches de lettres** : nom, puis les 7 positions (َ ُ ِ, les trois longues, soukoun أَXْ), puis un bloc séparé « Tanwīn et chadda ». Cas adaptés : ا (بَا تَا سَا) et ء (أَ أُ إِ / آ أُو إِي / بَأْ).
- **Navigation** : Accueil, Alphabet, Séances, Révision, Profil ; bouton ×3 retiré. Détail : `docs/audits/MAD-013_interface.md`.
- Cache du service worker : `mam-2026-12-18-mad013-2`.

## 2. Production des sons
- Commande unique : `scripts/sons.py produire --lot lettres|mots` (voir `contexte/audio.md`). VoxCPM2 local sur processeur, clonage sur `docs/audits/MAD-013_reference.wav` (liste « ʿayn » récitée par F, seed 6606 : la plus posée et la plus régulière des 4 références essayées).
- Contrôles à chaque prise : durée de parole, silence intérieur, niveau, timbre (≥ 0,8 par rapport à F), Whisper large-v3 pour les mots d'au moins 3 lettres ; seeds 6606 à 6610 ; on garde la première prise sans défaut, sinon la meilleure, marquée « douteux ».
- Règle brève / longue (mêmes mesures que `verifier` : voyelle voisée et durée du son fini) : la longue doit dépasser 1,25 × la brève ; jusqu'à 10 prises pour la longue, puis 5 pour la brève, et la meilleure paire (`meilleure_paire`, testée). **Aucune voyelle n'est étirée.**
- Essai de ponctuation finale (rien, « . », « ، ») sur 8 syllabes × 2 seeds : aucun effet constant, non retenu.
- Total : 2 300 prises pour 979 sons.

## 3. Résultat des contrôles (état livré)
| Contrôle | Résultat |
|---|---|
| `build_contenu.py` | problemes: aucun |
| `test_v4.py`, `test_profils.py`, `test_sons.py` | 0 échec |
| `sons.py test` | 43 cas justes, `meilleure_paire` juste |
| `node --test app/*.test.mjs` | 77/77 |
| `tests/recette.js` | 20 réussis sur 20 |
| `tests/affichage.js` | 0 défaut |
| `tests/e2e.js` (ordinateur) | micro 0, voix de l'appareil 0, sons indisponibles aucun, erreurs console aucune |
| `tests/e2e.js` (iPhone SE simulé) | micro 0, voix de l'appareil 0, sons indisponibles aucun, erreurs console aucune |
| Cas nommés `MAD011`, `MAJ` | réussis (53 écrans, sons hors ligne ; mise à jour vers `mam-2026-12-18-mad013-2`) |
| `sons.py verifier --rapport` | **échec** : 979/979 fichiers décodables, mais 13 refus brève/longue sur 10 paires de lettres (ci-dessous) |


Refus de `verifier`, tels quels : L05.ii, L07.uu, L13.ii, L14.uu, L21.ii, L25.ii, L28.ii (voyelle longue pas 1,2 fois plus longue que la brève) ; L13.a, L13.i, L21.i, L22.u, L24.a, L28.i (son de la brève pas plus court que celui de la longue). Ces paires ont été reprises sans succès (jusqu'à 15 prises) : limite du modèle sur les syllabes isolées. Elles sont à juger à l'oreille ; si l'oreille confirme, il faudra un enregistrement humain (`sons.py importer`).

## 4. Sons douteux (à écouter en premier, MAD-004)
- 89 sur 979 : 24 lettres, 65 mots. Motifs : Whisper entend autre chose 78 (souvent une graphie phonétique juste, ex. « أسموك » pour اسْمُكَ, mais aussi de vraies fautes possibles, ex. ضَيْفٌ « دايفة », عَقْدٌ « أنت ذي ») ; longue pas plus longue que la brève 5 ; timbre éloigné 4 ; silence intérieur 2.
- Page locale : `docs/audits/MAD-013_ecoute.html` (douteux d'abord, puis tous les autres, par catégorie).
- Point faible connu : ع en début de mot, que Whisper entend souvent comme « أ ».

## 5. Limites
- Aucune écoute humaine : aucune prononciation n'est déclarée validée (tous les sons « provisoires »).
- Non essayé : Safari réel, vrais téléphones, lecteur d'écran ; page d'essai Claude non mise à jour (aucune autorisation).
- Production longue (environ 15 h de calcul) ; une coupure du conteneur reprend sans perte (catalogue écrit après chaque son).

## 6. Refaire
`cd <dossier du venv> && ./venv/bin/python scripts/sons.py produire --modele <VoxCPM2> --whisper <faster-whisper-large-v3> --lot lettres|mots [--refaire id,…]`, puis `verifier --rapport`, `ecoute`, contrôles de `ARCHITECTURE.md`.
