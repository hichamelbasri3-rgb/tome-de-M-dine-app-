# STATUS : état de MADINA

- Dernière mise à jour : 14 décembre 2026 (Astra, diagnostic audio et cadrage MAD-011).
- Version : V4 généralisée (G1 à G6), corrections MAD-001, MAD-009 (étapes 1 à 3 et contre-audit A à E), MAD-010 ; service worker `mam-2026-12-14-mad010-2` (corrigé : `mad009-4` restait en place après MAD-010).
- Branche commune pour le développement et les audits : `main`.
- Dernier commit fonctionnel : `5bd85c7` (4 corrections du contre-audit MAD-009/010).
- Dernier commit audité pour MAD-009/010 : `dcc118c` ; corrections `5bd85c7` À AUDITER. MAD-001/MAD-002 validés sur leur périmètre.

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai privée dans Claude mise à jour le 13 décembre 2026 sur `3e5b655` (version `1797174396-8e99`).
- Priorité P0 (MAD-011) : audio intégré masculin neutre exclusivement, alphabet et vocabulaire d'abord ; 29 MP3 actuels, 3/29 noms de lettres, 0/79 mots distincts de l'alphabet. Pas de nouvelle leçon.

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
- **MAD-011 — PRÊT (P0)** : Claude Code ; [diagnostic](docs/audits/MAD-011_diagnostic_audio.md), critères dans `TASKS.md`.
- MAD-009/010 : corrections des quatre points À AUDITER par Astra ; ne pas les déclarer validées au titre de MAD-011.

## Prochaines priorités
1. Claude exécute MAD-011 : échantillon et inventaire puis production/couverture audio, contrôles et remise à Astra.
2. Astra contre-audite MAD-009/010 et MAD-011 ; MAD-004 (relecture humaine), puis MAD-005 (essai réel).
3. Pas de nouvelle leçon (MAD-006), ni publication ou mise à jour de l'aperçu sans accord ; MAD-008 reste à cadrer.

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
  - relecture par un arabophone (référentiel historique de 696 cibles à actualiser par MAD-011, 167 segments nouveaux, prononciations « à relire ») ;
  - essai à dix personnes.

## Décisions en attente
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et suite : attendre l'audit et la validation de MAD-011 ; MAD-004 et MAD-005 restent distincts.
## Prochain intervenant et action exacte
Claude Code : lancer MAD-011 dans `main` selon `TASKS.md`, puis remettre à Astra. Pas de publication, dépense ou nouvelle leçon.
