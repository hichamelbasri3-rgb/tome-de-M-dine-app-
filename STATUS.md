# STATUS : état de MADINA

- Dernière mise à jour : 13 décembre 2026 (Claude Code, MAD-009 en cours ; reprise : `docs/audits/MAD-009_reprise.md`).
- Version : V4 généralisée (G1 à G6), corrections MAD-001, MAD-009 (étapes 1 à 3) ; service worker `mam-2026-12-13-mad009-3`.
- Branche commune pour le développement et les audits : `main`.
- Dernier commit fonctionnel : `3e5b655`.
- Dernier commit audité : `3e5b655` (MAD-001 et MAD-002, À CORRIGER).

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai privée dans Claude mise à jour le 13 décembre 2026 sur `3e5b655` (version `1797174396-8e99`).
- Priorité du propriétaire : pédagogie et audio avant toute nouvelle leçon.

## Dernière livraison
- MAD-009 étape 1 : F1 corrigé (aucune écoute créditée sans lecture allée au bout) ; calendrier de B-005 corrigé (2, puis 1, puis 0 créneau). Preuves avant/après : `docs/audits/preuves_MAD-009/`.
- MAD-009 étape 2 : 29 modèles sonores A-004 (synthèse locale, **provisoires**, 0 approuvé par un humain), lus hors ligne ; lecteur commun ; « Tester le son » ; séries Nom / Son / Mot et comparaison ح/خ dans la leçon.
- MAD-009 étape 3 : A-004 (ح/خ entendus et comparés, écoute guidée puis sans modèle, dictée de syllabe, réécoute après erreur), B-001 (suite d'objets), A-001 (coupure de liaison jugée), protocole MAD-005.
- MAD-001 : F2 à F7 validés sur les pilotes ; F1 à contre-auditer.
- MAD-002 : B-005 en deux jours, coupure après les exemples corrigés (≈ 23 puis 30 min) ; calendrier à contre-auditer.
- MAD-000 : organisation du dépôt (à auditer).

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Séance sur deux jours (B-005) ; écoute indisponible à revoir (F1) ; phrase inédite sans aide.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâches actives
MAD-009 **À AUDITER** par Astra : étapes 1 à 3 livrées ([compte rendu](docs/audits/MAD-009_livraison.md)). Rien n'est généralisé. Suivi : `docs/audits/MAD-009_reprise.md`.

## Prochaines priorités
1. Contre-audit d'Astra : MAD-009 (avec F1 de MAD-001 et le calendrier de MAD-002).
2. Écoute des 29 modèles sonores par un arabophone (MAD-004), puis essai MAD-005 avec de vrais débutants.
3. Décision du propriétaire avant toute généralisation. MAD-008 reste à cadrer.

## Tests de Claude Code (MAD-009, preuves dans `docs/audits/preuves_MAD-009/`)
- **Réussis** :
  - contenu : aucun problème, 26 séances ; défauts provoqués V4 et profils : 0 échec ; sons : 29 prévus, 29 décodables, 0 approuvé par un humain ;
  - unitaires : 73 sur 73 (dont 12 du lecteur) ; recette T01-T20 : 20 sur 20 ; 43 cas nommés réussis (dont `F1avantDelai`, `MAD002calendrier`, `MAD009son`, `MAD009pedagogie`) ;
  - hors ligne sans voix : 29 fichiers sur 29 lus jusqu'au bout ;
  - affichage : 0 défaut (et albums A-004, B-001) ; essais complets ordinateur et iPhone SE simulé (Chromium) sans erreur ;
  - captures avant/après des deux pilotes, et des nouveaux écrans en clair et en sombre.
- **Échecs** : aucun (anciens scénarios adaptés au comportement demandé : V04, V27, G2dialogue, T01, V16 ; détail dans le compte rendu).
- **Non exécutés** : Safari, vrais téléphones, voix arabes réelles, lecteur d'écran ; page d'essai Claude (mise à jour non autorisée).
- **Validations humaines restantes** :
  - essai des séances par le propriétaire ;
  - relecture par un arabophone (696 pistes audio, 167 segments nouveaux, prononciations « à relire ») ;
  - essai à dix personnes.

## Décisions en attente
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et la suite : attendre le contre-audit et la décision pédagogique après MAD-009.
## Documents utiles
`TASKS.md` (fiches MAD-001, MAD-002), `docs/v4/rapport_tests.md`, `docs/v4/tableau_seances.md`, `docs/audits/preuves_MAD-001/`.

## Prochain intervenant
Claude Code.

## Prochaine action exacte
Suivre les trois étapes de MAD-009 dans [TASKS.md](TASKS.md), en commençant par MAD-001 F1 et MAD-002. Transmettre les preuves à Astra.
