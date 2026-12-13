# STATUS : état de MADINA

- Dernière mise à jour : 13 décembre 2026 (Claude Code, corrections MAD-001 et MAD-002).
- Version : V4 généralisée (G1 à G6) et corrections MAD-001 ; service worker `mam-2026-12-13-mad001-1`.
- Branche commune pour le développement et les audits : `main`.
- Dernier commit fonctionnel : le commit `MAD-001 : corriger F1 à F7 …` qui suit `ba832e7`.
- Dernier commit audité : `8d7ba8f` sur la base `e5a1d5f` (MAD-001, À CORRIGER) ; corrections à contre-auditer.

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai dans Claude non mise à jour.
- La généralisation (B-007 et la suite) attend le contre-audit MAD-001.

## Dernière livraison
- MAD-001 : F1 à F7 corrigés, chacun reproduit puis gardé par un test ([détail](docs/v4/rapport_tests.md), « MAD-001 »).
- MAD-002 : B-005 en deux jours, coupure après les exemples corrigés (≈ 23 puis 30 min).
- MAD-000 : organisation du dépôt (à auditer).

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Séance sur deux jours (B-005) ; écoute sans voix jamais créditée ; phrase inédite sans aide.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâche active
MAD-001 : contre-audit des corrections F1 à F7 et de MAD-002, par Astra (À AUDITER). [Rapport d'audit](docs/audits/MAD-001_audit_pilotes.md).

## Prochaines priorités
1. MAD-001 et MAD-002 : contre-audit (Astra).
2. MAD-000 : audit de l'organisation (Astra).
3. MAD-008 : phrase inédite produite dans dix séances A généralisées (à cadrer).

## Tests (après corrections, preuves dans `docs/audits/preuves_MAD-001/`)
- **Réussis** :
  - contenu : aucun problème, 26 séances ;
  - défauts provoqués V4 : 42 cas conformes ; profils : 0 échec ;
  - unitaires : 61 sur 61 ; recette T01-T20 : 20 sur 20 ; 39 démonstrations nommées (6 nouvelles) ;
  - affichage : 0 défaut ;
  - essais complets ordinateur et iPhone SE simulé (Chromium) sans erreur.
- **Échecs** : aucun.
- **Non exécutés** : Safari, vrais téléphones, voix arabes, lecteur d'écran, vrai changement de jour ; captures des pilotes non refaites.
- **Validations humaines restantes** :
  - essai des séances par le propriétaire ;
  - relecture par un arabophone (696 pistes audio, 167 segments nouveaux, prononciations « à relire ») ;
  - essai à dix personnes.

## Décisions en attente
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et la suite : attendre le contre-audit MAD-001 (décision du 13 décembre 2026).

## Documents utiles
`TASKS.md` (fiches MAD-001, MAD-002), `docs/v4/rapport_tests.md`, `docs/v4/tableau_seances.md`, `docs/audits/preuves_MAD-001/`.

## Prochain intervenant
Astra.

## Prochaine action exacte
Contre-audit sur `main` : `git diff ba832e7..main`, rejouer les cas F1dictee à MAD002 (`node tests/recette.js F1dictee F2transfert F3production F4papier F5dictee MAD002`) et `python3 -I scripts/test_v4.py`, puis conclure VALIDÉ ou À CORRIGER.
