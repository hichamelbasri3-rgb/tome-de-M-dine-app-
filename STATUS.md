# STATUS : état de MADINA

- Dernière mise à jour : 14 décembre 2026 (Claude Code, corrections A à E du contre-audit MAD-009).
- Version : V4 généralisée (G1 à G6), corrections MAD-001, MAD-009 (étapes 1 à 3 et contre-audit A à E) ; service worker `mam-2026-12-14-mad009-4`.
- Branche commune pour le développement et les audits : `main`.
- Dernier commit fonctionnel : `MAD-009 : corrections A à E` (14 décembre 2026).
- Dernier commit audité : `62c4637` (MAD-002 VALIDÉ, MAD-001 F1 et MAD-009 À CORRIGER).

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai privée dans Claude mise à jour le 13 décembre 2026 sur `3e5b655` (version `1797174396-8e99`).
- Priorité du propriétaire : pédagogie et audio avant toute nouvelle leçon.

## Dernière livraison
- MAD-009, contre-audit A à E : écoute jugée au premier envoi (F1) ; B-001 sans son et reprises filtrées ; séquences coupées net ; protocole MAD-005 en deux listes ; ClArTTS : un locuteur homme. Compte rendu : `docs/audits/MAD-009_corrections.md`.
- MAD-009 étape 2 : 29 modèles sonores A-004 (synthèse locale, **provisoires**, 0 approuvé par un humain), lus hors ligne ; lecteur commun ; « Tester le son » ; séries Nom / Son / Mot et comparaison ح/خ dans la leçon.
- MAD-009 étape 3 : A-004 (ح/خ entendus et comparés, écoute guidée puis sans modèle, dictée de syllabe, réécoute après erreur), B-001 (suite d'objets), A-001 (coupure de liaison jugée), protocole MAD-005.
- MAD-001 : F2 à F7 validés sur les pilotes ; F1 corrigé (point A), à auditer.
- MAD-002 : B-005 en deux jours, coupure après les exemples corrigés (≈ 23 puis 30 min) ; calendrier validé.
- MAD-000 : organisation du dépôt (à auditer).

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Séance sur deux jours (B-005) ; écoute hors score si le son n'a pas été entendu avant la réponse (F1) ; phrase inédite sans aide.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâches actives
MAD-009 (corrections A à E) : À AUDITER. MAD-010 (sans parole ni micro) : en cours, commit distinct.

## Prochaines priorités
1. Claude Code corrige MAD-009, en priorité F1, puis réalise MAD-010 (parcours sans prise de parole ni micro, écoute conservée). MAD-002 est validé.
2. Écoute des 29 modèles sonores par un arabophone (MAD-004), puis essai MAD-005 avec de vrais débutants.
3. Décision du propriétaire avant toute généralisation. MAD-008 reste à cadrer.

## Tests de Claude Code (MAD-009 et corrections A à E, preuves dans `docs/audits/preuves_MAD-009/` et `…/corrections/`)
- **Réussis** :
  - contenu : aucun problème, 26 séances ; défauts provoqués V4 et profils : 0 échec ; sons : 29 prévus, 29 décodables, 0 approuvé par un humain ;
  - unitaires : 76 sur 76 (dont 15 du lecteur) ; recette T01-T20 : 20 sur 20 ; 47 cas nommés réussis (dont `F1corrigeTardif`, `C_sequence`, `B_modele`, `B_reprise`, `MAD002calendrier`, `MAD009son`) ;
  - hors ligne sans voix : 29 fichiers sur 29 lus jusqu'au bout ;
  - affichage : 0 défaut (et albums A-004, B-001) ; essais complets ordinateur et iPhone SE simulé (Chromium) sans erreur ;
  - captures avant/après des deux pilotes, et des nouveaux écrans en clair et en sombre.
- **Échecs** : aucun après correction ; les 4 nouveaux scénarios échouent sur l'ancien code (défauts reproduits).
- **Non exécutés** : Safari, vrais téléphones, voix arabes réelles, lecteur d'écran ; page d'essai Claude (mise à jour non autorisée).
- **Validations humaines restantes** :
  - essai des séances par le propriétaire ;
  - relecture par un arabophone (696 pistes audio, 167 segments nouveaux, prononciations « à relire ») ;
  - essai à dix personnes.

## Décisions en attente
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et la suite : attendre le contre-audit et la décision pédagogique après MAD-009.
## Prochain intervenant
Claude Code (MAD-010), puis Astra.

## Prochaine action exacte
Réaliser MAD-010 dans un commit distinct, puis transmettre les deux diffs à Astra. Ne pas généraliser.
