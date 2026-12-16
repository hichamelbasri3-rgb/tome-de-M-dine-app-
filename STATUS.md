# STATUS : état de MADINA

- Dernière mise à jour : 16 décembre 2026 (Claude Code, MAD-012 complété : voix studio E et F, traitement studio, À AUDITER).
- Version : V4 généralisée (G1 à G6), MAD-001, MAD-009, MAD-010, MAD-011 ; service worker `mam-2026-12-14-mad011-2`.
- Branche commune pour le développement et les audits : `main`.
- Dernier commit fonctionnel : voir `git log` (MAD-011, après `3f99b05`).
- MAD-009/010 : corrections `5bd85c7` À AUDITER. MAD-011 À AUDITER. MAD-012 À AUDITER (choix de voix par le propriétaire). MAD-001/MAD-002 validés sur leur périmètre.

## Situation actuelle
- 26 séances construites (A-001 à A-015, B-001 à B-006, R-001 à R-005), au format V4 (révisions R adaptées).
- Rien n'est publié ; page d'essai privée dans Claude mise à jour le 14 décembre 2026 sur `22b6d9c` (version `1797285303-62f8`), avec les 1 474 sons (accord du propriétaire : « Envoi le lien de l'appli pour que je test »).
- Audio : 1 474 sons intégrés (une voix d'homme, ClArTTS), toutes les cibles écoutables couvertes ; aucune voix de l'appareil ; tous provisoires jusqu'à MAD-004. Pas de nouvelle leçon.

## Dernière livraison
- MAD-011 : haut-parleur à côté de chaque cible (29 fiches, 26 séances, épreuve, Lexique, cartes, Mes erreurs) ; lettre seule → son nom ; son absent → « son indisponible », jamais crédité ; catalogue entier hors ligne ; contrôle de couverture à chaque livraison. Compte rendu : `docs/audits/MAD-011_livraison.md`.
- Contre-audit MAD-009/010, points 1 à 4 (`5bd85c7`) et MAD-010 (silence, sans micro) : comptes rendus `docs/audits/MAD-009_010_corrections.md`, `MAD-010_livraison.md`.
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
- **MAD-012 — À AUDITER** : voix Piper rejetée par le propriétaire ; six voix VoxCPM2 ([livraison](docs/audits/MAD-012_livraison.md)) ; B écartée ; E (homme) et F (femme), voix « studio » demandées le 16 décembre ; F jugée bien par le propriétaire, essai F sur l'alphabet et 22 mots de l'appli livré (`MAD-012_voix/essai_F/`), décision attendue.
- **MAD-011 — À AUDITER** : Astra ; [livraison](docs/audits/MAD-011_livraison.md), inventaire et couverture dans `docs/audits/`.
- MAD-009/010 : corrections des quatre points À AUDITER par Astra.

## Prochaines priorités
1. Astra contre-audite MAD-011 (et MAD-009/010).
2. Le propriétaire écoute les voix de MAD-012 (`docs/audits/MAD-012_voix/`) et choisit ; MAD-004 (écoute par un arabophone), puis MAD-005 (essai réel).
3. Pas de nouvelle leçon (MAD-006), ni publication ou mise à jour de l'aperçu sans accord ; MAD-008 reste à cadrer.

## Tests de Claude Code (MAD-011, état livré ; détail dans `docs/audits/MAD-011_livraison.md`)
- **Réussis** : contenu « problemes: aucun » (couverture des sons comprise) ; défauts V4, profils, pannes de sons provoquées : 0 échec ; sons : 1 474 prévus, 1 474 valides, 0 approuvé ; unitaires 76/76 ; recette T01-T20 20/20 ; 53 cas nommés sur 53 (liste `preuves_MAD-009/contre_audit2/liste_cas.txt`) ; `MAD011` (vrais clics sur 53 écrans, voix piégée jamais appelée, 1 474/1 474 sons hors ligne) ; `MAJ` depuis 9de4849 et 5bd85c7 ; essais complets ordinateur et iPhone SE simulé (26 séances, 0 voix de l'appareil, 0 son indisponible, 0 micro, 0 erreur console) ; affichage 0 défaut.
- **Échecs** : aucun sur l'état livré ; tests adaptés avec justification (voir le compte rendu).
- **Non exécutés** : Safari, vrais téléphones, lecteur d'écran ; écoute humaine des sons ; page d'essai Claude sur un vrai téléphone (à faire par le propriétaire).
- **Validations humaines restantes** : timbre (propriétaire), sons et prononciations (arabophone, MAD-004), essai à dix personnes.

## Décisions en attente
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et suite : attendre l'audit et la validation de MAD-011 ; MAD-004 et MAD-005 restent distincts.
## Prochain intervenant et action exacte
Propriétaire : écouter l'essai F (alphabet, mots) et décider si l'on poursuit avec F. Astra : audit de MAD-012 (`docs/audits/MAD-012_livraison.md`) et contre-audit de MAD-011. Pas de publication, dépense ou nouvelle leçon.
