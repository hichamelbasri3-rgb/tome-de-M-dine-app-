# MAD-001 et MAD-002 — Contre-audit du 13 décembre 2026

**À CORRIGER** pour les deux tâches. Astra, main, comparaison ba832e7..3e5b655. Deux corrections ciblées avant validation. Maintenir le blocage de B-007.

## Résultats indépendants

Chromium 131 avec Playwright, profils fictifs, application inchangée, chemin du navigateur adapté. Rejeu de tests/recette.js avec F1dictee F2transfert F3production F4papier F5dictee MAD002, **6/6**. python3 -I scripts/test_v4.py avec banque complète et fiches du relevé nécessaires aux séances construites, **42 contrôles conformes**, cinq pilotes conformes. 24/24 unitaires des fichiers logic, lot4bis et generalisation. Les 61 unitaires, la recette exhaustive, les captures et les parcours complets annoncés par Claude n'ont pas tous été rejoués ici. Aucune validation sur téléphone physique, Safari ou voix réelle.

| Point | Verdict | Preuve |
|---|---|---|
| F1 | À corriger | La recette passe après détection de la panne. Trois échecs avant cette détection, ci-dessous |
| F2 | Validé | F2transfert, règle et indices indisponibles avant essai t2, règle accessible ensuite |
| F3 | Validé sur les pilotes | F3production, coupure, lettre et signe discriminés. P06 rejette le retour au QCM. Les dix autres séances A relèvent de MAD-008 |
| F4 | Validé | F4papier, explications avant autoévaluation et révision des corrigés B-001.e2 |
| F5 | Validé | F5dictee, texte parasite absent, conseil contextualisé |
| F6 | Validé | build_contenu.py, ordre ECRANS et cumul des mots vus. Mutations P03/P13 et cas positif exercice avant transfert |
| F7 | Validé | rapport_tests.md P06 et P13 actualisés. referentiel_audio.md A-002.m.1 précise alif et بَا |
| MAD-002 | À corriger | Coupure et reprise validées. Calendrier après la coupure incorrect |

## P0 — F1, réponse avant la détection d'une voix muette

Dans une copie de CAS.F1dictee, garder la simulation muette et une réponse juste. Au lieu d'attendre le marqueur a-verifier, attendre 2 000 ms après apparition de data-item puis répondre et continuer comme dans le test. Isoler chaque item pour que la première assertion en échec ne masque pas les suivantes.

Résultat sur A-004.e5.1, A-004.e5.2 et B-006.e9.3, trois échecs sur trois. Aucune émission sonore simulée. La tentative est enregistrée juste sans statut, ok passe à 1 et l'écoute à reprendre manque. A-004.e5.2 reproduit aussi à 600 ms. La compétence créditée est A004.ecoute pour les deux premières, B006.phrase.nominale pour la troisième.

Dans app/app.js, parler attend 5 s avant de signaler une absence de démarrage (vers 192–196). suiteItems (vers 1206) vérifie la présence d'une voix et le drapeau d'échec. Avant expiration du délai, la voix existe et l'échec est encore inconnu. Le bouton peut disparaître avant le rappel. La recette F1dictee attend explicitement le marqueur avant de répondre, ce qui exclut cette fenêtre.

**Attendu** — Ne jamais créditer une écoute sans preuve de lecture pour cet item. Gérer explicitement la lecture en attente, l'échec, l'interruption et la fin. Autoriser la poursuite hors score. Tester avant et après délai, juste, faux et papier, y compris après passage à la question suivante. Vérifier non-juge, ecoutes, compteurs, cartes, historique, absence de double enregistrement et témoin parlant. Vérifier aussi les autres formes audio utilisant ce traitement commun.

## P1 — MAD-002, le calendrier conserve deux jours restants au jour 2

CAS.MAD002 valide la reprise au premier exercice, puis crée un profil neuf pour tester le calendrier. Conserver ce test initial. Ajouter un autre cas avec le profil standard e obtenu après « Terminer le jour 1 ». Réutiliser les 19 séances faites du test et ouvrir #/semaine à J2 avec {...e, seances: faites}. Vérifier enCours.etape = entrainer. Compter les dates futures ou du jour portant le numéro 20.

Observé avec jours quotidiens et rythme standard, la liste affiche les séances 1 à 19 à J1 puis **20, 20, 21, 22, 23, 24**. Il ne reste pourtant qu'une journée de B-005. Dans app/app.js, calendrier (1709–1715) ajoute les deux entrées tant que la séance entière est inachevée. La durée restante utilisée pour la date de fin est donc aussi surestimée.

**Attendu** — Deux créneaux avant le début, un seul restant après la coupure, zéro après la fin. Ne pas déplacer le premier jour déjà effectué. Vérifier reprise après fermeture, prochaine date d'étude, date de fin et choix de continuer le jour même. Préserver les estimations de 23 puis 30 minutes.

## Suite

Claude Code corrige ces deux points sur main, ajoute les tests sans affaiblir les six existants, actualise le cache et les preuves, puis transmet le diff à Astra. Aucun changement de code applicatif dans ce contre-audit.
