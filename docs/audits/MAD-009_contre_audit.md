# MAD-009 — Contre-audit indépendant du 14 décembre 2026

Astra · main · 5cd179d..62c4637 · étapes f671cd2, fe8a7a1, 289f6f9.

**MAD-002 VALIDÉ** pour le calendrier. **MAD-001 F1 et MAD-009 À CORRIGER.** Garder les modèles provisoires et la progression des deux pilotes. L'écoute humaine MAD-004 peut commencer en parallèle. Attendre la correction du protocole pour MAD-005. Aucune extension ni publication.

## Ce qui a été vérifié

| Contrôle indépendant | Résultat |
|---|---|
| node --test app/*.test.mjs | 73/73 |
| scripts/test_v4.py et test_profils.py | 43 contrôles V4 conformes en plus des pilotes, 0 échec de profil |
| scripts/sons.py test et verifier | 21 cas de conversion justes. 29 MP3 décodables et non muets |
| CSV des cibles, catalogue, MP3 | 29 identifiants et textes correspondants, 29 empreintes SHA-256 conformes |
| MAD009son | 29/29 événements de fin de lecture hors ligne, PWA sans voix système. Retard, erreur, secours et diagnostic vérifiés |
| F1avantDelai | Les situations prévues passent. Le scénario A ci-dessous manque |
| MAD002calendrier et MAD002 | Même profil, 2 puis 1 puis 0 créneau, date de fin stable, poursuite le jour même possible |
| MAD009pedagogie | A-004, 3 notions de 3 exemples, paires, réécoute et signes évalués. A-001, 8/8 puis 6/8 en ratant les 2 assemblages. B-001, objets, inversion et explication sur papier |
| T01, V16, V04, V27, G2dialogue | 5/5, soit 10 scénarios navigateur distincts avec les précédents |

Chromium 131 avec Playwright, profils fictifs et serveur local. Chemin du navigateur adapté dans une copie de la recette. Les contrôles de signal et de lecture ne prouvent ni l'audibilité sur un téléphone ni la justesse phonétique. **0 approbation par un arabophone.** Pas de nouvelle exécution exhaustive de tous les T, du parcours des 26 séances ou de l'affichage. Safari, appareils physiques et page privée Claude non testés. Cette dernière est signalée dans STATUS sur 3e5b655, antérieure aux MP3.

Les tests adaptés restent utiles. T01 et V16 suivent le changement d'exercice, V04 et V27 attendent le son, G2dialogue admet un emplacement de commande en attente. Aucun de ces aménagements ne démontre à lui seul une écoute effective. Le catalogue est vide par défaut dans ouvrir de tests/recette.js. Utiliser aussi sons:true pour reproduire le comportement de la livraison.

## A — P0 · Le score peut changer pendant la lecture du corrigé

**Reproduit trois fois.** La validation du premier essai et le clic sur Continuer sont deux événements distincts. Dans app/app.js, entendu positionne _lu après la fin de lecture. Dans suiteItems, l'observateur affiche aussitôt « Écoute à reprendre » si la réponse précède cette fin, mais le statut est calculé plus tard au rappel de fini. Le délai de lecture de la correction peut donc changer le résultat.

1. Adapter une copie de F1avantDelai avec avantItem, profil vierge, sons:true et serviceWorkers:'block' pour contrôler le réseau. Retarder de 2 050 ms le chargement du MP3 avec context.route puis laisser passer le vrai fichier. Pour B-006 utiliser voixSimulee('tardive').
2. Remplir #libre. Après 600 ms, appuyer sur « Voir le corrigé » puis, si proposé, « Voir le modèle ». Constater data-ecoute-hors. Attendre 3 700 ms avant « Continuer ». Le son se termine **après** la réponse et **avant** Continuer. Observer data-entendu puis vérifier mam_v1.
3. Observations sur chaque essai, sans statut non-juge ni entrée dans ecoutes :

| Question | Saisie | Compteur observé |
|---|---|---|
| A-004.e5.1 | جَيْبٌ | A004.ecoute.ok = 1 |
| A-004.e5.2 | ب | A004.ecoute.ko = 1 |
| B-006.e9.3 | الْمَسْجِدُ نَظِيفٌ. | B006.phrase.nominale.ok = 1 |

**Correction attendue.** Figer l'admissibilité de l'écoute au premier envoi de la réponse, sur papier dès l'ouverture du modèle. Utiliser cette même décision pour le texte, l'historique, le score, les compétences, les cartes et la liste à reprendre. Une fin tardive, un nouvel essai ou une réécoute après correction ne peuvent modifier cette décision. Couvrir clavier, choix, tuiles, papier, juste et faux, avec attente courte et longue sur le corrigé. Garder les témoins où une lecture terminée avant réponse donne un seul crédit.

## B — P1 · Modèle absent dans B-001 et reprise indisponible

- B-001.e10.1, catalogue réel et voix système absente. La consigne demande d'écouter le stylo. Aucun bouton de lecture du modèle disponible. Seul l'enregistrement de sa propre voix est proposé. Après « J'ai fini », l'écran demande à nouveau d'écouter. Le corrigé renseigné dans e10.1 et e10.2 n'est pas rendu par exOral. MAD009pedagogie contrôle la vignette et le passage des étapes, pas la lecture du modèle.
- Le mandat des 29 MP3 couvre uniquement A-004. Dans B-001, si aucun modèle n'est disponible, adapter consigne, aide et retour à un travail visuel ou sur papier. Afficher la justification. Avec voix fonctionnelle vérifier la lecture de la question et de la réponse. Ne pas étendre le stock de pistes sans décision.
- Dans Mes erreurs, préparer une seule entrée ecoutes pour B-006.e9.3, sans voix système, catalogue A-004 chargé. « Reprendre les écoutes » ouvre une dictée sans son. La présence de 29 fichiers sans rapport suffit à afficher ce bouton (app/app.js, ecranErreurs, lecteur.nombre()). Filtrer les cibles par texte disponible, garder les autres en attente avec diagnostic. Tester une liste mixte et une voix arrivant tardivement. Distinguer une lecture interrompue de l'absence de voix.

## C — P1 · Une séquence interrompue peut repartir

Dans app/lecteur.js, suite programme la prochaine réplique après 300 ms. Entre les deux, courante est vide. Test indépendant avec voix simulée qui démarre et termine chaque réplique immédiatement. Lancer lecteur.suite(['premier','second']), puis lecteur.arreter() à 100 ms comme lors d'un changement d'écran. À 500 ms les deux textes ont été lus. Une nouvelle consigne peut être interrompue par l'ancienne.

Annuler les temporisations de la séquence lors d'un arrêt ou d'une nouvelle lecture. Vérifier également les temporisations de blocContraste avant démarrage. Tester sortie pendant la pause, nouveau son pendant la pause, navigation rapide et séquence intacte quand on ne fait rien.

## D — P1 · Essai pédagogique à froid

Le protocole MAD-005 propose des éléments « jamais vus ». حِ est déjà travaillé dans A-004.e6.2, خَا peut revenir comme variante, et la chemise هَٰذَا قَمِيصٌ. a déjà été produite dans B-001.e9.2. La série Son expose aussi les longues. Ces exemples peuvent mesurer le rappel, mais ne permettent pas d'affirmer un transfert inédit.

Préparer deux listes distinctes, vérifier avant l'essai les expositions dans la leçon et ses variantes, réserver des combinaisons inédites pour le transfert. Conserver le vocabulaire connu, changer la scène ou la tâche. Si un exemple a déjà été vu, le classer comme rappel. Prévoir une vérification audio de B-001 avant l'essai. Distinguer le score de l'observateur du statut d'autoévaluation de l'application. Ne pas inventer de résultats.

## E — P2 · Provenance à harmoniser

MAD-009_sons_A-004.md indique « une locutrice » alors que scripts/sons.py et app/content/fr/sons.json mentionnent un homme. Vérifier la source et rectifier le document de génération avec la fiche du corpus [ClArTTS](https://www.clartts.com/). Conserver le statut synthétique provisoire. Ne pas confondre provenance de l'entraînement et approbation à l'oreille.

## Transmission

Claude Code corrige A à E dans main. Conserver les preuves avant et après, les tests existants, le cache et les profils. Ajouter les nouveaux scénarios à la recette. Actualiser le compte rendu et les fichiers de suivi. Renvoyer le diff à Astra. Laisser MAD-002 validé et maintenir la suspension de B-007, MAD-008 et de la publication.
