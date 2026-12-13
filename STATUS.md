# STATUS : état de MADINA

- Dernière mise à jour : 13 décembre 2026 (Astra, MAD-001).
- Version : V4 généralisée (G1 à G6) ; service worker `mam-2026-12-12-g4-1`.
- Branche de développement : `main`. Audit sur `audit/MAD-001-pilotes`.
- Dernier commit fonctionnel : `8d7ba8f` (G6 ; `main` avancé jusqu'à lui).
- Dernier commit audité : `8d7ba8f` sur la base `e5a1d5f` (MAD-001, À CORRIGER).

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai dans Claude non mise à jour.
- La généralisation (B-007 et la suite) attend le contre-audit MAD-001.

## Dernière livraison
- G1 à G6 (12 décembre 2026) ; fusion dans `main`, puis travail direct dans `main` (13 décembre 2026).
- MAD-000 : organisation du dépôt (13 décembre 2026, à auditer).

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâche active
MAD-001 : audit indépendant des cinq pilotes (A-001, A-002, A-004, B-001, B-006) et de B-005, par Astra (À CORRIGER). [Rapport](docs/audits/MAD-001_audit_pilotes.md).

## Prochaines priorités
1. MAD-001 : corrections F1 à F7 (Claude Code), puis contre-audit (Astra).
2. MAD-002 : durée de B-005 (propriétaire).
3. MAD-000 : audit de l'organisation (Astra).

## Tests (sur `8d7ba8f`, preuves dans `docs/v4/preuves/g6_*`)
- **Réussis** :
  - contenu : aucun problème, 26 séances ;
  - défauts provoqués V4 : 37 cas conformes ; profils : 0 échec ;
  - unitaires : 61 sur 61 ; recette T01-T20 : 20 sur 20 ; 33 démonstrations nommées ;
  - affichage : 352 cas, 0 défaut ;
  - essais complets ordinateur et iPhone SE simulé (Chromium) sans erreur.
- **Échecs** : aucun.
- **Non exécutés** : Safari, vrais téléphones, voix arabes, lecteur d'écran, vrai changement de jour.
- **Validations humaines restantes** :
  - essai des séances par le propriétaire ;
  - relecture par un arabophone (696 pistes audio, 167 segments nouveaux, prononciations « à relire ») ;
  - essai à dix personnes.

## Décisions en attente
- Durée de B-005 : 53 minutes estimées (MAD-002).
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et la suite : attendre le retour de l'audit MAD-001 (décision du 13 décembre 2026).

## Documents utiles
`TASKS.md` (fiche MAD-001), `docs/v4/rapport_tests.md`, `docs/v4/tableau_seances.md`, `docs/v4/journal_decisions.md`.

## Prochain intervenant
Claude Code.

## Prochaine action exacte
Lire le rapport sur `audit/MAD-001-pilotes`. Reproduire F1 sur A-004.e5.2 sans voix, corriger F1 à F7 et tester. B-007 reste bloquée.
