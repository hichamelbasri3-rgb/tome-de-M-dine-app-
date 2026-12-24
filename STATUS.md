# STATUS : état de MADINA

- Dernière mise à jour : 24 décembre 2026 (MAD-017 : accompagnement pas à pas, dans `main` ; rien publié).
- Version : V4 généralisée (G1 à G6), MAD-001, MAD-009 à MAD-017 ; service worker `mam-2026-12-24-mad017-2`.
- Branche commune : `main`. `muse` (MAD-014, MAD-015) fusionnée dans `main` le 24 décembre 2026 sur ordre du propriétaire (« améliore tout dans main directement »).
- Dernier commit fonctionnel : voir `git log` sur `main` (MAD-017).
- MAD-014 à MAD-017 À AUDITER. MAD-009/010 : corrections `5bd85c7` À AUDITER. MAD-011, MAD-012 (voix F choisie), MAD-013 À AUDITER. MAD-001/MAD-002 validés sur leur périmètre.

## Situation actuelle
<!-- chiffres:debut (scripts/chiffres.py) -->
- Séances avec contenu : 21 (+ 5 révisions R) sur 300 annoncées ; épreuves : 1.
- Sons : 822 fichiers pour 824 cibles, 13691683 octets ; 157 marqués douteux ; 0 validés par un humain.
<!-- chiffres:fin -->
- Rien n'est publié ; page d'essai privée de la branche `muse` créée le 24 décembre 2026 à la demande du propriétaire (« Permet moi de voir l'appli avec muse ») : https://claude.ai/artifact/A9BtBxm4G9ZvSJK46ioT9e, version `1798142587-7f61` (MAD-017, contenu de `main`, MAD-016). Page de `main` mise à jour le 18 décembre 2026 sur demande du propriétaire (« Envoi le lien de l'appli »), version `1797636224-e25b`, 822 sons (`work/page_essai/construire.py`).
- Audio : 824 cibles, 822 fichiers intégrés (13,7 Mo), voix F (VoxCPM2) ; 2 noms de lettres à enregistrer (ة تَاءٌ مَرْبُوطَةٌ, ى أَلِفٌ مَقْصُورَةٌ, commande « à venir » affichée) ; aucun son de phrase ; aucune voix de l'appareil ; tous provisoires, 0 écouté par un humain (MAD-004). Les anciens chiffres 979 sons / 89 douteux décrivaient le lot d'avant la refonte des lettres. Pas de nouvelle leçon.

## Dernière livraison
- MAD-017 (24 décembre) : plus de question avant la leçon ; 3 questions de rappel par séance ; exercices du plus guidé au plus autonome ; essai aidé puis sans aide après une erreur ; deux jours au-delà de 30 min.
- MAD-016 (24 décembre) : séances A et B relues et corrigées (A-001 : uniquement des mots avec ب, contrôle dans `test_v4.py`) ; leçon et exemples en écrans courts (`ecransLecon`) ; ouverture en une touche ; Accueil, Séances (25 disponibles), Alphabet, Progrès, Réglages raccourcis. Reprise : `docs/audits/MAD-016_reprise.md`.
- MAD-015 (24 décembre, `muse`) : protection de la progression lue et dite (P-05, avertissement iPhone 7 jours, transfert en 3 étapes) ; journal local borné des réponses notées (P-02) et mémoire dans Progrès (P-13) ; export TSV pour Anki (P-11) ; entraînement des lettres réversible à tirage pondéré, `#/lettres` (P-06) ; variantes admises nommées, ordres admis (P-09) ; charge B signalée par le build (P-08 : 5 séances à 12 mots pour une cible de 8, à décider). Reprise : `docs/audits/MAD-015_reprise.md`.
- MAD-013, suite (18 décembre) : synthèse arrêtée ; liste des 822 sons à enregistrer par le propriétaire (`docs/audits/MAD-013_a_enregistrer.html`, plan d'intégration dans `MAD-013_reprise.md`) ; sons actuels gardés d'ici là. Ergonomie : accueil (indicateurs sous le salut, proposition de délais en bas), titre du niveau au-dessus du château, grande lettre et « Écouter » juste après les formes sur la fiche, son manquant « à venir » ; 5 sons de tanwīn des séances remis.
- MAD-013 : voix F (979 sons à l'époque, aucun étirement, 89 douteux d'alors) ; plus de son de phrase (14 exercices réécrits) ; fiches de lettres à 7 positions (tanwīn et chadda retirés ensuite) ; navigation à 5 entrées. Compte rendu : `docs/audits/MAD-013_livraison.md`.
- MAD-011 : haut-parleur à côté de chaque cible (29 fiches, 26 séances, épreuve, Lexique, cartes, Mes erreurs) ; lettre seule → son nom ; son absent → « son indisponible », jamais crédité ; catalogue entier hors ligne ; contrôle de couverture à chaque livraison. Compte rendu : `docs/audits/MAD-011_livraison.md`.

## Fonctionnalités opérationnelles
- Séance en volets : Rappel, Leçon, Exemples corrigés, Exercices (« À vous de jouer »), Synthèse (schéma d'album), Quiz.
- Aides par notion, conseils par compétence, corrections expliquées ; cartes à 4 notes, Mes erreurs, révisions R, épreuves, certificats.
- Séance sur deux jours (A-015, B-001 à B-006) ; écoute hors score si le son n'a pas été entendu avant la réponse (F1) ; phrase inédite sans aide.
- Hors ligne, profil local, sauvegarde et restauration, rappels par agenda.

## Tâches actives
- **MAD-016 — À AUDITER** : [reprise](docs/audits/MAD-016_reprise.md) ; relecture arabophone demandée (liste dans la reprise).
- **MAD-015 — À AUDITER** : [reprise](docs/audits/MAD-015_reprise.md) ; reste au propriétaire : émojis, cap.
- **MAD-014 — À AUDITER** : [reprise](docs/audits/MAD-014_reprise.md) ; relecture arabophone de B-005.
- **MAD-013 — À AUDITER** : Astra ; [livraison](docs/audits/MAD-013_livraison.md) ; `verifier` refuse 10 paires brève/longue de lettres (à juger à l'oreille).
- **MAD-012 — À AUDITER** : étude des voix ([livraison](docs/audits/MAD-012_livraison.md)) ; F choisie par le propriétaire le 17 décembre 2026.
- **MAD-011 — À AUDITER** : Astra ; [livraison](docs/audits/MAD-011_livraison.md), inventaire et couverture dans `docs/audits/`.
- MAD-009/010 : corrections des quatre points À AUDITER par Astra.

## Prochaines priorités
1. Astra audite MAD-013, puis contre-audite MAD-011 (et MAD-009/010).
2. MAD-004 : écoute des 822 sons actuels par un arabophone (liste des douteux à régénérer sur le lot actuel), enregistrement des 2 noms ة/ى, puis MAD-005 (essai réel).
3. Pas de nouvelle leçon (MAD-006), ni publication ou mise à jour de l'aperçu sans accord ; MAD-008 reste à cadrer.

## Tests de Claude Code (MAD-013, état livré ; détail dans `docs/audits/MAD-013_livraison.md`)
- **MAD-016 (24 déc.)** : unitaires 99/99 ; défauts V4, profils, sons 0 échec ; affichage 0 défaut ; recette 20/20 ; cas nommés : tous réussis sauf MAD011 (attendu) ; e2e ordinateur et iPhone SE simulé : seul « sons indisponibles [ى, ة] ». Après cette série, seuls des signes de ponctuation ont changé (contrôles de contenu, unitaires et 2 cas rejoués).
- **MAD-015 (24 déc., `muse`)** : unitaires 97/97 ; défauts V4 (dont variante d'ordre), profils, sons 0 échec ; affichage 0 défaut (écrans `lettres` et `progres` ajoutés) ; recette 20/20 ; cas nommés 9/10 (MAD011 rouge attendu) ; cas `MAD015` réussi (intercalage compris) ; e2e : seul « sons indisponibles [ى, ة] » ; import réel dans Anki non essayé.
- **MAD-017 (24 déc.)** : unitaires 101/101 ; défauts V4, profils, sons 0 échec ; affichage 0 défaut ; recette et cas nommés : 78 sur 79, MAD011 rouge attendu (sons ة/ى absents) ; G1parcours et MAD009pedagogie adaptés au nouvel ordre puis rejoués ; e2e ordinateur et iPhone SE simulé : seul « sons indisponibles [ى, ة] ».
- **Réussis (18 déc.)** : défauts V4, profils, pannes de sons : 0 échec ; unitaires 77/77 ; recette T01-T20 20/20 ; affichage 0 défaut ; essais complets ordinateur et iPhone SE simulé. **Revérification 24 déc.** : unitaires 83/83, défauts V4/profils/sons 0 échec ; `build_contenu.py` signale uniquement les 2 sons ة/ى manquants ; recette/affichage/e2e non rejoués (Playwright absent de l'environnement).
- **Échecs** : `sons.py verifier` relancé le 24 décembre 2026 sur le lot actuel : 824 cibles, 822 fichiers décodables et non muets, 0 approuvé par un humain, 85 fautes (83 brève/longue + 2 fichiers ة/ى manquants). Les « 13 refus » dataient d'avant la refonte.
- **Non exécutés** : Safari, vrais téléphones, lecteur d'écran ; écoute humaine des sons ; page d'essai Claude sur un vrai téléphone (à faire par le propriétaire).
- **Validations humaines restantes** : timbre (propriétaire), sons et prononciations (arabophone, MAD-004), essai à dix personnes.

## Décisions en attente
- Points du cahier « à arbitrer » (`DECISIONS.md`).

## Blocages
- B-007 et suite : attendre l'audit et la validation de MAD-011 ; MAD-004 et MAD-005 restent distincts.
## Prochain intervenant et action exacte
Propriétaire : enregistrer les 17 parties (`docs/audits/MAD-013_a_enregistrer.html`) ; Claude Code les découpe, nettoie et intègre (`docs/audits/MAD-013_reprise.md`). Astra : audit de MAD-013, puis contre-audit de MAD-011. Pas de publication, dépense ou nouvelle leçon.
