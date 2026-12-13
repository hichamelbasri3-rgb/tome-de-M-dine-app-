# MAD-001 — Audit indépendant des pilotes V4

**À CORRIGER** · Astra · 13 décembre 2026 · référence fonctionnelle `8d7ba8f` · instantané de main `e5a1d5f` · comparaison GitHub depuis `cd1f726`.

Les cinq pilotes proposent bien trois exemples par notion. Conserver cette structure. Suspendre B-007 jusqu'au contre-audit. Le problème prioritaire touche la mesure des acquis.

## Méthode et limites

Lecture des données livrées, des contrôles et des fonctions de rendu. Rejeu local avec Playwright et Chromium 131, profils fictifs, application inchangée. Lanceur adapté au navigateur disponible. Pour les sondes ciblées, reprendre au volet Exercices avec les réponses précédentes déjà enregistrées, sans compétence initiale. Contrôler le texte visible et le profil mam_v1 après Continuer. Les références de séance désignent `app/content/fr/seances/<id>.json`. Les numéros de ligne concernent la version auditée.

21/21 tests unitaires des fichiers logic et lot4bis. 16 cas navigateur distincts réussis dans les relances ciblées (T16, T19, V25, V26, V27, V29 à V33, V4lettres, V4volets, V4album, G1bdecouverte, G1correction, G2dialogue). Une exécution lancée sans serveur accessible a été écartée et rejouée avec son propre serveur. Aucun de ces succès ne couvre à lui seul les sondes ci-dessous. Pas de nouvelle recette exhaustive des 26 séances.

## C7 — Constats et tests à ajouter

### P0 — F1. Une dictée sans son valide une écoute

1. Désactiver speechSynthesis avant chargement. A-004, exercices 17/19, **A-004.e5.2**, indice « sous ». L'écran annonce « Écoute à vérifier » et donne taḥta.
2. Saisir تَحْتَ, voir le corrigé, continuer. Dans le profil, enCours.reponses contient {juste:true} sans statut. competences["A004.ecoute"].ok passe de 0 à 1. Aucune entrée dans ecoutes pour cet item. Même absence de report sur B-006.e9.3 avec الْمَسْجِدُ نَظِيفٌ. (compétence de phrase nominale).
3. Dans `app/app.js` exLibre puis suiteItems (981–985, 1193–1196), le statut explicite seul passe avant le contrôle audio puis devient indéfini. enregistrerTentative (1138–1148) crédite la compétence. V25 teste A-004.q3, pas cette branche.
4. Donner priorité à l'indisponibilité audio, y compris pour le papier. Tester A-004.e5.1, e5.2 et B-006.e9.3, réponse juste et fausse, voix absente, muette ou en panne. Exiger non-juge, écoute à reprendre, aucun effet sur maîtrise, carte, score ou difficulté. Ajouter un témoin avec audio disponible.

### P1 — F2. La règle reste accessible pendant le transfert

Dans les six séances, aller au dernier exercice t2. « Revoir la règle » reste visible (sonde 320 px). B-001, 23/23, demander le nom d'un objet proche. Ouvrir la règle montre la solution مَا هَٰذَا؟. L'aide est enregistrée, ce qui réduit le risque de faux score, mais l'essai autonome manque. Dans app/app.js, entrainer transmet regle à toute la série (1521–1528), suiteItems l'affiche sans exclure _aToi égal à 2 (1190). Tester l'absence de règle, d'indice et de rappel avant la première réponse t2, puis rendre l'aide disponible après tentative. Conserver les aides de t1.

### P1 — F3. La réponse est dictée ou la production se limite à un choix

A-001.t1 et t2 donnent les lettres dans l'ordre. Au 14/14, « bāʾ, rāʾ, puis dāl » est exactement la suite contrôlée par clavierLettres. Garder t1 guidé. Pour t2, montrer deux assemblages d'un mot déjà observé et faire construire celui qui respecte la coupure, sans donner la suite ordonnée. Ne pas exiger de vocabulaire inconnu. A-002 et A-004, a_toi et inedite sont quatre QCM. Garder la reconnaissance en amont et faire produire en t2, par exemple construire نُو avec des tuiles ou placer le tanwīn entendu avec une variante visuelle hors score. Tester le geste attendu et la distinction des signes. Ne pas valider une voyelle avec un comparateur qui l'efface.

### P1 — F4. Sur papier, le pourquoi disparaît

B-001.t2, laisser le clavier vide comme proposé, puis « Voir le corrigé ». L'élève lit le modèle et choisit Juste ou À revoir. L'explication sur مَا et هَٰذَا présente dans a_toi.inedite.correction manque. exLibre (app/app.js 943–946) quitte avant fin (977–979). Reproduire sur les t1/t2 libres de B-001, B-005 et B-006. Partager le rendu explicatif entre clavier et papier en conservant l'autoévaluation. Vérifier la présence de la justification avant le choix. Revoir aussi B-001.e2.1 et e2.2, dont le corrigé traduit simplement la phrase. Expliquer le mot distinctif entendu.

### P2 — F5. Du texte parasite et un conseil hors sujet

Reprendre F1. Deux « null » visibles autour du conseil sur A-004.e5.2 et B-006.e9.3. Dans fin, zone.append reçoit directement des valeurs nulles (977–979). Filtrer les éléments absents et tester le texte rendu avec et sans explication. Pour تَحْتَ le conseil compare les débuts ج ح خ alors que le mot débute par ت. Donner un repère sur le ح au milieu, par exemple تَ + حْ + تَ. Vérifier aussi جَيْبٌ.

### P2 — F6. Les contrôles de prérequis ignorent l'ordre des écrans

Dans scripts/build_contenu.py, bloc P03, vus_par_n inclut exercices, quiz et album de la séance courante avec m <= n. P13 exclut l'album courant mais inclut le quiz. Sur copie, placer le même mot inédit dans un exemple et le quiz courant, puis dans l'album et le quiz seuls. Par lecture, le mot entre déjà dans l'ensemble autorisé. Tester ces mutations dans scripts/test_v4.py. Ne créditer que les introductions effectivement antérieures. C'est une lacune du contrôle, pas la preuve d'un mot fautif dans les pilotes.

### P3 — F7. Documentation à synchroniser

Dans docs/v4/rapport_tests.md, P13 est encore « à arbitrer » malgré la décision du 12 décembre. P06 annonce une réponse écrite pour les pilotes. Aligner la grille sur les formes réellement testées et conserver la distinction entre reconnaissance et production. Dans docs/v4/referentiel_audio.md, A-002.m.1 a une translittération vide pour ا. Préciser le nom de la lettre et illustrer sa fonction avec بَا, sans assimiler le nom au son long. Corriger le générateur, puis régénérer.

## C1 — Grille des cinq pilotes

C = conforme sur le périmètre indiqué, N = non conforme, ? = non vérifiable. Les preuves communes portent sur le même moteur. Un résultat commun ne signifie pas que chaque scénario a été rejoué cinq fois.

| Critère | A-001 | A-002 | A-004 | B-001 | B-006 | Preuve ou limite |
|---|---|---|---|---|---|---|
| P01 exemples | C | C | C | C | C | exemples_corriges, deux groupes de trois dans chaque fichier, direct, variation et contraste |
| P02 raisonnement de chaque correction | C | C | C | N | N | x1–x6 ont 3 ou 4 étapes chacun, t1/t2 expliqués dans les données, mais parcours papier F4 pour les deux B |
| P03 prérequis des exemples | C | C | C | C | C | formes observées avec aide en A, objets proches en B-001 et article + attribut en B-006 présentés en leçon. Réserve sur l'automate F6 |
| P04 lecture sans maîtrise | C | C | C | C | C | app.js, volet exemples hors suiteItems, V4volets compare competences avant/après |
| P05 retrait des aides | N | N | N | N | N | F2, règle accessible aux cinq t2 |
| P06 production autonome visée | N | N | N | C | C | F3 pour les A. B-001 et B-006 proposent bien une saisie libre sans modèle initial, réserve P05 |
| P07 progression sonore | C | C | C | C | C | alphabet commun, V4lettres sur 29 fiches, ordre nom, brèves, longues, soukoun, tanwīn, chadda selon lettre. Structure uniquement |
| P08 brèves et longues | C | C | C | C | C | pistes séparées du même alphabet, A-002 oppose بَ et بَا. Qualité acoustique à valider |
| P09 contraste avant exercice | C | C | C | C | C | x3 et x6 précèdent les exercices. Respectivement liaison, longueur, points et finales, question, détermination |
| P10 écoute indisponible | ? | ? | N | C | N | pas de dictée comparable établie sur les deux premières, F1, B-001.e2 passe par exChoix et le statut audio de suiteItems |
| P11 difficultés séparées | C | C | C | C | C | stockage commun par modalité, V27 et V28 hors anomalie de saisie F1 |
| P12 synthèse | C | C | C | C | C | V4album, nombre de trous du schéma par pilote dans l'ordre 3, 3, 4, 3, 3 |
| P13 album | C | C | C | C | C | décision du 12 décembre, découverte assistée non notée en A, G1bdecouverte. En B objets vus et phrases nominales. Réserve F6 |
| P14 transfert | N | C | C | C | C | t2, suite fournie en A-001, puis نُورٌ, حَجَرٌ, inversion de rôle, stylo cassé. Transfert de reconnaissance pour les deux QCM |
| P15 compréhension débutants | ? | ? | ? | ? | ? | MAD-005 non réalisé |
| P16 terminologie | C | C | C | C | C | contenu, formes liées, voyelles, tanwine expliqué comme voyelle doublée, fin -un, sujet et information |
| P17 vocalisation des exemples | C | C | C | C | C | lecture des 30 exemples, voir C3. Avis linguistique humain encore requis |
| P18 oral identifié | C | C | C | C | C | AUTO_EVALUES, exOral et T16, micro facultatif |
| P19 reprise | C | C | C | C | C | V4volets, reprise au volet et réponses conservées par suiteItems, sondes t2 sur les cinq |
| P20 reprise différée | C | C | C | C | C | V31, cartes à J+1. Mesure de rétention réelle non réalisée |

## C2 — Lot 4 bis

| Cas | Verdict | Contrôle indépendant |
|---|---|---|
| V25 | Non conforme sur les dictées libres | A-004.q3 passe les six situations de la recette, F1 échoue |
| V26 | Conforme | 30, 60, 100, 200, Cartes, Mes erreurs, R et deux onglets. Pas de garantie pour écritures simultanées à la milliseconde |
| V27 | Conforme | échecs écoute puis écriture conservés après lecture juste dans la copie B-001 |
| V28 | Conforme | test lot4bis de migration des raisons par compétence et V27 partagé |
| V29 | Conforme | import sans réglages, anciens délais, choix réversible |
| V30 | Conforme | compteurs invalides, modèle inconnu, raison et date illisibles refusés, ancien profil incomplet migré |
| V31 | Conforme | variante sans effet immédiat, retour écrit à J+1, remontée boîte 2 |
| V32 | Conforme en simulation | minuit sans recharge, trois cartes au nouveau jour, veille réelle à essayer |
| V33 | Conforme | deux échecs immédiats comptés une fois, nouvelle tentative distincte |
| V34 | Conforme en simulation sur le périmètre rejoué | T19, démarrage hors ligne, cache tiers intact, mise à jour incomplète refusée. Captures mobiles simulées. Installation réelle non vérifiable |

## C3 et C4 — Langue et corrections

Relecture textuelle des exemples, albums, dialogues et entrées du référentiel préfixées par les six identifiants (105 lignes, dont les reprises). Ni enregistrement humain ni validation de la voix de l'appareil. Les pistes communes des lettres sont distinctes de ce comptage.

| Séance | Lignes | Points relus |
|---|---:|---|
| A-001 | 9 | بَابٌ, كِتَابٌ, كَلْبٌ distinguent les formes finales. دَرْسٌ et دَارٌ cohérents. Conserver l'aide de découverte |
| A-002 | 12 | بِي et سُوقٌ illustrent correctement la longueur. Nom d'alif à expliciter, F7 |
| A-004 | 12 | جَمَلٌ, بِخَيْرٍ, شُكْرًا illustrent -un, -in, -an. Pas de faute de terminaison relevée. Conseil de dictée F5 |
| B-001 | 24 | مَا هَٰذَا؟ et réponses masculines avec tanwīn cohérentes. Différencier réponse entendue et règle, F4 |
| B-006 | 21 | الْكِتَابُ جَدِيدٌ et السَّرِيرُ جَدِيدٌ corrects. x3 reprend x1 pour le contraste, conserver les deux formes comparées bien visibles |
| B-005 | 27 | كَيْفَ حَالُكَ؟ naturel pour l'interlocuteur masculin. مِنَ الْهِنْدِ et مِنْ فَرَنْسَا cohérents. G2dialogue rejoué, six répliques du premier échange, répétition, rôles inversés, changement de situation et micro facultatif |

Aucune erreur certaine de flexion ou de sens relevée dans ces exemples et albums. Contrôler à l'oreille avec MAD-004 les finales en pause, les oppositions brève/longue et ج ح خ. Les trois exemples par notion sont maintenus, y compris neuf exemples dans B-005. **C4 non satisfait** pour les raisons F2 à F5. Le conseil générique ne remplace pas l'explication locale.

## C5 — Durées

Estimations de app/content/fr/index.json, hors Album et approfondissement, rapprochées de lot5k_durees.md. Le modèle suppose notamment 150 mots français et 20 mots arabes par minute. Jugements de planification, sans mesure humaine.

| Séance | Minutes | Avis |
|---|---:|---|
| A-001 | 26,8 | Plausible mais serré au premier contact avec les formes et le tracé. Autoriser la pause |
| A-002 | 21,5 | Plausible, marge pour réécouter et écrire les six syllabes |
| A-004 | 23,2 | Plausible avec voix prête. Les reprises de dictée peuvent allonger le volet |
| B-001 | 33,3 | Plausible dans les 35–40 acceptées, dépasse 30. Pause après les exemples si nécessaire |
| B-006 | 36,7 | Plausible mais dense avec 14,8 min d'exercices et 5 de quiz. Conserver le fractionnement |
| B-005 | 53 | Trop long en une fois. MAD-002, garder les activités sur deux jours. J1 rappel 2,8 + leçon 12,3 + exemples 7,9 = 23. J2 exercices 22,8 + synthèse 3,6 + quiz 3,6 = 30 |

La coupure existe après les exemples (pointArret et arretApres). Tester la reprise le lendemain sans répéter la leçon. Réserver une marge si l'élève rejoue les dialogues. Demander à MAD-005 les durées par volet, pauses et abandons.

## C6 — Écrans

Captures régénérées avec tests/captures_pilotes.js, version actuelle seule, menu fixe masqué comme dans le script. 31 vues sombres obtenues à 390 × 844 dont B-005 et les deux vues sans voix. A-001 Leçon manquait au premier passage, reprise en clair à 320 × 568 avec délai augmenté. Inspection visuelle ciblée sur exemples A-001 et B-006, appariement A-002, exercice et fiche ج sans voix A-004, synthèse B-001, leçon et exercice B-005. Pas de collision visible sur ces zones. Les formes arabes et boutons se distinguent, les transcriptions secondaires sont petites. La capture sans voix des exercices commence par une question visuelle et ne prouve rien sur la dictée 17/19. Sondes complémentaires à 320 px en clair, F1, F4 et F5. Aucune conclusion sur Safari, TalkBack, VoiceOver ou la barre fixe.

## C8 — Transmission

1. Claude reprend MAD-001, corrige F1 en premier, puis F2 à F5, renforce les contrôles F6 et actualise F7. Reproduire chaque défaut avant correction, ajouter les tests, reconstruire le contenu depuis les sources, mettre à jour le cache et rejouer les contrôles touchés.
2. Propriétaire, arbitrer MAD-002. Astra, contre-audit du diff et des nouvelles preuves, puis MAD-000.
3. MAD-004 et MAD-005 restent nécessaires. MAD-006 et publication restent bloqués. Aucun changement de code dans cet audit.

**Conclusion — À CORRIGER.**
