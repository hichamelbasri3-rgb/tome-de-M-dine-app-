# STATUS : état de MADINA

- Dernière mise à jour : 14 décembre 2026 (Astra, contre-audit MAD-009 et MAD-010).
- Version : V4 généralisée (G1 à G6), corrections MAD-001, MAD-009 (étapes 1 à 3 et contre-audit A à E), MAD-010 ; service worker `mam-2026-12-14-mad010-2` (corrigé : `mad009-4` restait en place après MAD-010).
- Branche commune pour le développement et les audits : `main`.
- Dernier commit fonctionnel : `dcc118c` (MAD-010), après `9de4849` (MAD-009 A à E).
- Dernier commit audité : `dcc118c` (MAD-001 et MAD-002 validés sur le périmètre audité, MAD-009 et MAD-010 À CORRIGER).

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai privée dans Claude mise à jour le 13 décembre 2026 sur `3e5b655` (version `1797174396-8e99`).
- Priorité du propriétaire : pédagogie et audio avant toute nouvelle leçon.

## Dernière livraison
- Contre-audit MAD-009/010, points 1 à 4 : nouvelle version du cache, fichiers téléchargés à neuf à la mise à jour (essai depuis 9de4849) ; « Masquer le modèle et écrire de mémoire » sans transcription pendant l'écriture ; dialogue coupé net à chaque changement, sans « null » ; avis « en attente » recalculé à l'arrivée d'une voix. Compte rendu : `docs/audits/MAD-009_010_corrections.md`.
- MAD-010 sur installation neuve : l'élève écoute et répond en silence. Plus de micro ni d'invitation à parler (37 textes dans 13 séances, contrôle permanent) ; exercices `oral` : écouter, cacher le modèle, écrire, comparer ; dialogue en jeu de rôle écrit ; Retenir « de mémoire ». Compte rendu : `docs/audits/MAD-010_livraison.md`.
- MAD-009, contre-audit A à E : écoute jugée au premier envoi (F1) ; B-001 sans son et reprises filtrées ; arrêt au changement d’écran ; protocole MAD-005 en deux listes ; ClArTTS : un locuteur homme. Compte rendu : `docs/audits/MAD-009_corrections.md`.
- MAD-009 étape 2 : 29 modèles sonores A-004 (synthèse locale, **provisoires**, 0 approuvé par un humain), lus hors ligne ; lecteur commun ; « Tester le son » ; séries Nom / Son / Mot et comparaison ح/خ dans la leçon.
- MAD-009 étape 3 : A-004 (ح/خ entendus et comparés, écoute guidée puis sans modèle, dictée de syllabe, réécoute après erreur), B-001 (suite d'objets), A-001 (coupure de liaison jugée), protocole MAD-005.
- MAD-001 (F1 à F7 sur les pilotes) et MAD-002 (B-005 en deux jours, ≈ 23 puis 30 min, calendrier) : validés.
- MAD-000 : organisation du dépôt (à auditer).

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Séance sur deux jours (B-005) ; écoute hors score si le son n'a pas été entendu avant la réponse (F1) ; phrase inédite sans aide.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâches actives
Corrections du [contre-audit MAD-009 et MAD-010](docs/audits/MAD-009_010_contre_audit.md), points 1 à 4 : À AUDITER.

## Prochaines priorités
1. Astra contre-audite les corrections des points 1 à 4 (`docs/audits/MAD-009_010_corrections.md`).
2. Écoute des 29 modèles sonores par un arabophone (MAD-004), puis essai MAD-005 avec de vrais débutants.
3. Décision du propriétaire avant toute généralisation. MAD-008 reste à cadrer.

## Tests de Claude Code (MAD-009, MAD-010 et contre-audit 1 à 4, preuves dans `docs/audits/preuves_MAD-009/`, dont `…/contre_audit2/`)
- **Réussis** :
  - contenu : aucun problème, 26 séances ; défauts provoqués V4 et profils : 0 échec ; sons : 29 prévus, 29 décodables, 0 approuvé par un humain ;
  - unitaires : 76 sur 76 (dont 15 du lecteur) ; recette T01-T20 : 20 sur 20 ; 53 cas nommés réussis (dont `MAJ`, `ORAL_memoire`, `DIALOGUE_changement`, `B_avis`, `MAD010silence`, `F1corrigeTardif`, `C_sequence`, `B_modele`, `B_reprise`, `MAD002calendrier`, `MAD009son`) ;
  - hors ligne sans voix : 29 fichiers sur 29 lus jusqu'au bout ;
  - affichage : 0 défaut (et albums A-004, B-001) ; essais complets ordinateur et iPhone SE simulé (Chromium) sans erreur, 0 appel au micro, aucune invitation à parler ;
  - captures avant/après des deux pilotes, et des nouveaux écrans en clair et en sombre.
- **Échecs** : aucun après correction ; les nouveaux scénarios échouent sur l'ancien code (MAD-009 : 4 ; MAD-010 : 3, et 20 appels au micro dans l'essai complet).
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
Astra.

## Prochaine action exacte
Astra contre-audite le diff des corrections 1 à 4. Aucune généralisation ni publication.
