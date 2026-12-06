# Essai de MADINA par 100 grands débutants (simulés)

Date : 6 décembre 2026. Version essayée : le contenu actuel de `app/` (séances A-001 à A-015, B-001 à B-006, R-001 à R-005).

Deux mots reviennent dans tout le rapport :

- **mesuré** : ce que le navigateur a réellement fait, affiché ou enregistré pendant l’essai (parcours, écrans, erreurs, tailles, captures). C’est vérifiable.
- **avis simulé** : ce qu’une personne de ce profil dirait probablement. Les 100 personnes sont **inventées** ; leurs avis sont une estimation, pas des témoignages réels.

## 1. Méthode

- 100 profils inventés et tous différents (âge de 11 à 78 ans, métier, motivation, aisance avec le téléphone, lecture, vue, ouïe, doigts, appareil, voix arabe ou non, rythme, jours, régularité, manière de faire). Aucun pseudo ni nom réel.
- Chaque personne a **réellement joué** l’application dans Chromium (Playwright), avec l’écran, le doigt et le thème de son appareil : création du profil, réglages, séances jour après jour (la date du navigateur avance), cartes à 4 notes, Album, Lexique, Ma semaine, Progrès, Mes erreurs, sauvegarde, hors ligne, micro refusé, séance quittée, geste retour, séance refaite, saut en avant.
- Ses réponses suivent son profil : un taux d’erreur propre, plus élevé à l’écoute si le son est coupé ou si l’ouïe est faible, etc.
- À chaque écran, l’outil a mesuré : erreurs du navigateur, écran vide ou bloqué, texte parasite (« undefined », « NaN »…), débordement sur le côté, zones à toucher de moins de 44 px, taille de l’arabe.
- Période simulée : du 7 décembre 2026 au 4 janvier 2027 (de 1 jour à 4 semaines selon la personne ; la moitié sur 2 semaines ou plus).
- J’ai aussi lu toutes les séances construites avec les yeux d’un débutant.

**Limites (à lire avant les chiffres)** :
- Les **durées** sont **estimées** par un calcul (vitesse de lecture, temps pour répondre, âge, aisance, doigts), pas chronométrées sur de vraies personnes. Elles donnent un ordre de grandeur.
- Les **taux de réussite** viennent du taux d’erreur attribué à chaque profil : ils ne mesurent pas la difficulté réelle d’une question. Ils servent seulement à vérifier que l’application réagit bien aux erreurs (cartes, mention « à consolider », frein des mots nouveaux).
- **Safari n’a pas pu être essayé** (ni iPhone ni iPad réels) : les « iPhone » de l’essai sont Chromium avec l’écran et le doigt d’un iPhone. Le comportement propre à Safari (voix, micro, installation, stockage) reste à vérifier sur un vrai appareil.
- Le navigateur de l’essai n’a pas de voix arabe : pour les 49 personnes « avec voix », une voix factice a été branchée (elle enregistre ce qui est lu, sans son).
- 30 personnes ont été rejouées une seconde fois après une erreur de **mon** script (pas de l’application) : il ne revenait pas à l’accueil après les Réglages. Seule la seconde partie compte.

## 2. Le panel

| Âge | Personnes | iPhone | Android récent | Android ancien | Tablette | Ordinateur | Aisance numérique moyenne (1 à 5) | 15 min | 30 min | 45-60 min |
|---|---|---|---|---|---|---|---|---|---|---|
| 11-17 ans | 10 | 3 | 3 | 3 | 1 | 0 | 4.5 | 4 | 5 | 1 |
| 18-25 ans | 17 | 7 | 5 | 2 | 1 | 2 | 4.7 | 4 | 8 | 5 |
| 26-40 ans | 33 | 12 | 11 | 6 | 2 | 2 | 3.9 | 12 | 16 | 5 |
| 41-55 ans | 18 | 4 | 4 | 8 | 2 | 0 | 3.1 | 11 | 5 | 2 |
| 56-65 ans | 11 | 2 | 2 | 4 | 2 | 1 | 2.9 | 5 | 5 | 1 |
| 66-78 ans | 11 | 2 | 1 | 2 | 5 | 1 | 1.9 | 7 | 4 | 0 |
| **Total** | **100** | 30 | 26 | 25 | 13 | 6 | 3.6 | 43 | 43 | 14 |

- Motivations : famille 25 · textes religieux 18 · curiosité 12 · belle-famille 11 · travail 9 · voyage 8 · enfants 6 · engagement 5 · littérature 4 · études 2.
- Régularité prévue : régulier 30 · irrégulier 24 · très régulier 18 · abandon rapide 10 · pause de 2 semaines 6 · week-end 5 · longues séances 4 · une seule fois 3.
- Lecture : 2 dyslexiques, 13 pour qui le français est une langue seconde, 8 lecteurs lents. Vue : 31 presbytes, 8 malvoyants légers. Audition faible : 6. Doigts gros ou tremblants : 15.
- Voix arabe installée sur l’appareil : 49 ; sans voix arabe : 51. Thème sombre du téléphone : 31. Animations réduites : 26.
- 40 personnes ont déjà essayé d’apprendre l’arabe et abandonné.


## 3. Chiffres mesurés

### Ce qui a été joué (mesuré)

| | Nombre |
|---|---|
| Séances ouvertes | 763 |
| Séances finies jusqu’au bilan | 737 |
| Séances quittées au milieu (volontairement, par 14 personnes) | 14 |
| Séances vides (R-002, voir Erreurs) | 12, chez 4 personnes |
| Plantages de l’application | 0 |
| Erreurs dans la console du navigateur | 0 |
| Écrans vides ou bloqués (hors R-002) | 0 |
| Texte parasite (undefined, null, NaN) | 0 |
| Débordement sur le côté (toutes les tailles d’arabe choisies par le panel) | 0 |
| Jours d’étude simulés | 700 (7 en moyenne par personne) |
| Cartes révisées (4 notes) | 6 626 notes données : À revoir 1 954, Difficile 846, Bien 3 167, Facile 659 |

Séances finies par personne : de 1 à 18 (59 personnes en ont fini 7 ou plus). 19 personnes ont atteint le module B, 10 ont fait B-006, 5 ont fait R-001.

### Taux de réussite (mesuré, mais dépend du profil simulé)

- Moyenne au mini-quiz final : 70 %. 238 séances sur 737 (32 %) ont atteint 80 % ; les autres ont reçu la mention « à consolider ».
- Par forme d’exercice, le classement est cohérent avec les profils : écoute 75 %, choix 72 %, vrai-faux 72 %, ordre 68 %, relier 65 %, écrire 60 %, libre 55 %, « trouver l’erreur » 49 %, rédaction 38 %.

### Temps par séance (estimé), comparé aux 30 minutes prévues

| Sorte de séance | Séances | Moyenne | Médiane | Plus de 30 min | Plus de 45 min |
|---|---|---|---|---|---|
| Écriture (A-001 à A-015) | 658 | 18 min | 17 min | 7 | 0 |
| Grammaire (B-001, B-002, B-003, B-006) | 55 | 33 min | 31 min | 29 | 6 |
| Lecture (B-004) | 8 | 41 min | 41 min | 8 | 1 |
| Expression (B-005) | 8 | 50 min | 46 min | 8 | 5 |
| Révision (R-001) | 5 | 21 min | 21 min | 0 | 0 |
| Test (R-005) | 3 | 17 min | 17 min | 0 | 0 |

- Selon l’âge : 11-17 ans 19 min, 18-40 ans 18 min, 41-60 ans 21 min, 61-78 ans **27 min** en moyenne (surtout des séances d’écriture).
- Selon la lecture : lecteurs habituels 18 min, lecteurs lents 22 min, français langue seconde **33 min**.
- Personnes ayant choisi **15 min par jour** : 239 séances, 22 min en moyenne ; **193 sur 239 dépassent 15 min**.
- Dans B-005, l’étape « S’entraîner » prend à elle seule 33 min en moyenne (la rédaction guidée : environ 10 min).

### Problèmes techniques par sorte d’appareil (mesuré)

| Appareils | Personnes | Plantages | Débordements | Zones à toucher sous 44 px repérées |
|---|---|---|---|---|
| iPhone (SE, 12 Mini, 13 Mini, 14 Plus, 15, 15 Pro Max) | 30 | 0 | 0 | tuiles de lettres, jours de la semaine, calendrier du mois |
| Android récent (Pixel 5, 7, 9, Galaxy A55, S24, Z Flip 7) | 26 | 0 | 0 | tuiles de lettres, jours de la semaine |
| Android ancien ou petit (Galaxy S5, S8, S9+, Moto G4) | 25 | 0 | 0 | tuiles de lettres, jours de la semaine (37 px de large sur écran de 320 px) |
| Tablettes (iPad Mini, iPad 7, Galaxy Tab S4) | 13 | 0 | 0 | tuiles de lettres |
| Ordinateur | 6 | 0 | 0 | tuiles de lettres |

Autres mesures :
- Hors ligne : 7 personnes ont coupé le réseau après le premier jour ; toutes ont fini leurs séances du jour sans réseau.
- Micro refusé (1 personne) : message clair (« Micro refusé : autorisez-le… ou dites-le simplement à voix haute »), la séance continue.
- Pseudo d’une lettre : refusé avec « Choisissez un pseudo de 2 à 20 caractères. »
- Geste retour pendant une séance (9 personnes) : la fenêtre « Quitter la séance ? » apparaît à chaque fois ; « Annuler » garde la séance.
- Le message « Bon retour » est apparu chez 80 personnes après 3 jours d’absence ; le bandeau « Pensez à sauvegarder » chez 97 personnes (voir Remarques).
- Le frein des mots nouveaux s’est déclenché 14 fois (surtout en B-005 et B-006, chez les personnes en retard dans leurs cartes).

## 4. Avantages

**Mesurés :**
- Solide : 763 séances sur 21 appareils différents, sans plantage, sans erreur, sans écran vide (hors R-002), sans texte parasite, sans débordement, y compris en taille d’arabe « Grande » ou « Très grande » sur des téléphones de 320 à 375 px, et « Maximale » sur tablette et ordinateur.
- Fonctionne hors ligne après la première visite.
- Les sorties sont bien protégées : ✕ et geste retour demandent toujours confirmation, et le message dit que l’avancée sera perdue.
- Le micro refusé, un pseudo trop court, une date de départ future sont bien gérés.
- Toutes les séances sont libres : 5 personnes ont sauté directement à B-006, 3 au test R-005, sans blocage.
- Les séances d’écriture tiennent bien en moins de 30 min (18 min en moyenne).
- Les révisions de cartes, le frein des mots nouveaux et la mention « à consolider » réagissent comme prévu aux erreurs.

**Avis simulés :**
- Ton calme, sans points ni classement : apprécié, surtout par les plus âgés et ceux qui ont déjà abandonné une méthode (40 personnes).
- « Bon retour » sans reproche après une absence (80 personnes l’ont vu).
- L’album, avec ses petits textes et ses dessins, plaît (24 personnes qui l’ont ouvert).
- La translittération aide beaucoup les dyslexiques et les lecteurs lents.
- La taille de l’arabe réglable rend les lettres lisibles pour les presbytes qui ont trouvé le réglage (23).

## 5. Inconvénients

**Mesurés :**
1. **Les séances du module B sont longues** pour des débutants : 33 min en grammaire, 41 min en lecture, 50 min en expression (estimé). B-004 et B-005 dépassent 30 min pour toutes les personnes qui les ont faites.
2. **Le rythme « 15 min » ne tient pas** : l’application prévoit une séance sur deux jours, mais une séance ne peut pas être coupée. La quitter fait tout perdre (la fenêtre le dit) ; en revenant, elle repart à l’étape 1 (reproduit, voir captures `quitter-1-avant.png` et `quitter-2-apres.png`). Résultat : 193 séances sur 239 des « 15 min » dépassent 15 min. La reprise d’une séance commencée est prévue au lot 2.
3. **Sans voix arabe sur l’appareil (51 personnes)**, les exercices d’écoute montrent le son en lettres latines : c’est conforme à la décision prise, mais l’exercice devient de la lecture de translittération (par exemple « hādhā » : le « dh » donne la réponse ذ).
4. Le **français** est plus long à lire que l’arabe : 33 min par séance pour les personnes dont le français est une langue seconde.
5. Agrandir l’arabe ne grandit pas le français (l’interface reste en 14,5 à 16 px).

**Avis simulés :**
- « Beaucoup de boutons et d’écrans » (21 personnes peu à l’aise avec le téléphone) : 20 à 50 écrans par séance (mesuré : 20 en A-001, 50 en B-004).
- 7 personnes presbytes n’ont pas trouvé le réglage de la taille (il est dans Réglages, rien ne le signale ailleurs).

## 6. Critiques (avis simulés, appuyés sur les mesures)

- « On m’annonce 30 minutes, j’en passe 45 » (lecture, expression).
- « J’ai quitté pour aller chercher mes enfants : tout était perdu. »
- « L’écoute sans voix arabe, ce n’est pas de l’écoute. »
- « Dès la première séance, on me montre des signes que je ne connais pas encore » (tanwine, chadda, petit alif de هَٰذَا) : voir Difficultés.
- 18 personnes venues pour les textes religieux : déçues de ne pas en trouver, tout en comprenant que l’application enseigne la langue (décision du 5 décembre 2026 ; je ne recommande rien qui la contredise).

## 7. Erreurs

### 7.1 Bugs reproduits (mesuré)

**Bug 1 — gênant (presque bloquant pour la suite) : après B-006 et R-001, l’accueil propose chaque jour une révision vide (R-002).**
- Où : Accueil, bouton « Commencer la séance » ; séance R-002 (n° 72).
- Pourquoi : l’accueil propose la première séance non faite dans l’ordre de `index.json`. Après B-006 (n° 21) vient R-001 (n° 71), puis R-002 (n° 72). R-002 reprend les leçons 13 à 23, pas encore construites : la page dit « Les séances que cette révision reprend ne sont pas encore construites. Elle se remplira au fur et à mesure. » avec seulement « Retour à l’accueil ». Elle n’est jamais marquée faite, donc l’accueil la propose encore le lendemain, et les jours suivants. R-003, R-004 et R-005 ne sont plus jamais proposées (seulement dans la liste du parcours).
- Reproduire : créer un profil ; finir A-001 à B-006 puis R-001 ; revenir à l’accueil, toucher « Commencer la séance » : page vide ; revenir le lendemain : même proposition. Script : `repro/r002.js` (raccourci : les 22 séances sont marquées faites dans la sauvegarde, puis 3 jours simulés : R-002 proposée les 8, 9 et 10 décembre, jamais marquée faite).
- Vu chez : 4 personnes sur 4 arrivées à ce point (n° 3, 24, 43, 94), sur Pixel 7, Galaxy S8, Pixel 5, Galaxy S9+ ; la personne 43 l’a eue 5 jours de suite.
- Captures : `repro/r002-1-accueil.png`, `repro/r002-2-page-vide.png`, `captures/p043-seance-vide-R-002.png`.

**Bug 2 — mineur : mots coupés en deux dans les Réglages.**
- Où : Réglages → Apparence, boutons « Thème » et « Taille de l’arabe ».
- Ce qu’on voit : « Automatiqu / e » et « Maximal / e » sur deux lignes, sans tiret.
- Appareils : iPhone SE (375 px : les deux mots) et iPhone 15 (393 px : « Maximale ») ; pas sur Galaxy S5, Galaxy S8 (360 px, police plus petite) ni Pixel 7 (412 px).
- Reproduire : ouvrir Réglages sur un écran de 375 px de large. Script : `repro/coupures.js`.
- Captures : `repro/coupures-iPhone_SE_3rd_gen_.png`, `repro/coupures-iPhone_15.png`.

**Point mineur — une séance finie après minuit compte pour le lendemain.**
- Mesuré : une séance finie le mardi soir à 0 h 10 est enregistrée au mercredi. Une personne qui étudie chaque soir du lundi au vendredi, en finissant deux fois après minuit, voit une série de 3 jours au lieu de 5 (`repro/nuit.mjs`). Vu chez les 13 personnes « du soir ». Le changement de jour à 3 h est déjà prévu au lot 2 ; ce n’est donc pas un oubli, seulement une confirmation.

**Points mineurs d’ergonomie (mesuré)** :
- Zones à toucher un peu sous 44 px : tuiles de lettres étroites (alif) dans « écrire » : 42-43 px de large (95 personnes) ; boutons des jours (L M M J V S D) à la création du profil et dans Réglages : 43 px, et 37 px sur les écrans de 320 px (Galaxy S9+, iPhone SE 1re génération) ; cases du calendrier du mois : 38 à 44 px.
- Sur un grand téléphone (iPhone 15), au premier écran de l’accueil, le bouton « Commencer la séance » est caché sous la barre du bas : il faut faire défiler (capture `repro/contraste-accueil-dark.png`).

Rien d’autre n’a été reproduit : aucun plantage, aucune erreur de console, aucune réponse juste comptée fausse. (Les quelques décalages notés pendant l’essai venaient de mon script, qui confondait parfois deux exercices d’écoute aux mêmes choix ; ils ne figurent pas ici.)

### 7.2 Erreurs dans le contenu (lecture des fichiers de séance)

| Séance | Endroit | Erreur | Proposition |
|---|---|---|---|
| A-002 | Questions fréquentes | « cette application les affiche toujours » (les voyelles) : faux depuis la décision du 6 décembre (voyelles retirées peu à peu à partir du Tome 2) | dire « les affiche toujours pendant les Tomes 1 ; elles s’effacent peu à peu ensuite » |
| A-004 | Quiz, vrai-faux حَقِيبَةٌ | le corrigé dit « ج a un point dessous », la leçon dit « un point à l’intérieur » | « un point à l’intérieur » |
| A-008 | Leçon et questions | « la arrière de la langue » (deux fois) | « l’arrière de la langue » |
| A-006 | Leçon | « ز (z) et ج (dj) ne se confondent pas à l’oreille : écoutez bien » : phrase qui se contredit | à reformuler ; l’exercice d’écoute de رَجُلٌ propose ج ز ذ alors que le mot contient aussi ر |
| B-006 | Leçon et questions | « La séance suivante l’explique » et « (les lettres solaires, à la séance suivante) » ; or les lettres solaires sont déjà enseignées en A-012 et utilisées en B-001 (as-sarīru) | dire « vu en A-012 » |
| B-006 | Album | titre « Le repas » ; le texte parle du lit, de la chaise, du bureau, puis du pain et du lait | titre à revoir (par exemple « Dans la maison ») |
| B-006 | Exercice « ordre » | le corrigé « صَغِيرٌ ؟ » a une espace avant ؟, et ؟ n’est pas dans les étiquettes | enlever l’espace ou ajouter ؟ aux étiquettes |
| B-005 et appli | Translittération | le texte écrit « hali d-darsu », l’application affiche « hali ad-darsu » ; de même « mina al-hindi », « waraḥmatu allāhi » alors que B-006 enseigne que le a de l’article ne se prononce pas après un mot | aligner la translittération automatique sur la règle enseignée |

## 8. Difficultés par séance

(Lecture du contenu + temps estimé ; les taux de réussite par séance ne sont pas donnés, car ils reflètent surtout les profils simulés.)

| Séance | Temps estimé (moyenne) | Difficulté pour un grand débutant |
|---|---|---|
| A-001 | 16 min | Dictée de دَرْسٌ au quiz avec س et ر, pas encore enseignées. |
| A-002 | 16 min | Bonne entrée ; la question sur les voyelles contredit la suite (voir 7.2). |
| A-003 | 19 min | Les nombres font apparaître tanwine, chadda, hamza et ة avant leur explication (le texte le reconnaît) : charge lourde. |
| A-004 | 21 min | Corrigé ج contradictoire. |
| A-005 | 19 min | هَٰذَا avec un petit alif, expliqué seulement en B-003. |
| A-006 | 19 min | Phrase ز / ج confuse ; écoute de رَجُلٌ ambiguë. |
| A-007 à A-011 | 18 à 19 min | Rythme régulier ; lettres emphatiques (A-008, A-009) difficiles à distinguer sans voix arabe. |
| A-012 | 20 min | Lettres solaires et lunaires : dense, mais clair. |
| A-013 à A-015 | 17 à 25 min | A-015 (bilan) est la plus longue du module A (25 min). |
| B-001 | 35 min | Première séance en 6 étapes : la leçon et les exercices dépassent 30 min. |
| B-002 | 32 min | مَا / مَنْ avec images : bien ; un peu long. |
| B-003 | 29 min | Le petit alif enfin expliqué (à avancer). |
| B-004 (lecture) | 41 min | Lecture chronométrée, questions, dictée, oral : trop pour 30 min. |
| B-005 (expression) | 50 min | Jeu de rôle et rédaction guidée : la rédaction prend environ 10 min ; l’oral et la rédaction supposent « vous êtes de France » (aussi en B-004). |
| B-006 | 38 min | Mots مُبْتَدَأ et خَبَر nouveaux, 12 adjectifs : séance la plus chargée en notions. |
| R-001 | 21 min | Bien dosée ; reprend surtout les cartes faibles. |
| R-005 (test) | 17 min | 30 questions ; fait trop tôt par 3 personnes pressées : résultat bas, mais rien n’est bloqué (conforme). |

## 9. Demandes et attentes (avis simulés, nombre de personnes)

| Demande | Personnes | Remarque |
|---|---|---|
| Entendre un vrai son même sans voix arabe sur l’appareil | 51 | La voix du téléphone est un choix pris ; à noter seulement. |
| Pouvoir reprendre une séance quittée | 14 | Déjà prévu au lot 2. |
| Des séances plus courtes, ou adaptées au rythme de 15 min | 20 | |
| Des explications en français plus simple, des phrases plus courtes | 13 | |
| Un texte français plus grand, pas seulement l’arabe | 23 | |
| Trouver plus facilement le réglage de la taille | 7 | |
| Moins d’écrans et de boutons | 21 | |
| Lire des textes religieux | 18 | **Contraire à la décision du 5 décembre 2026** (l’application n’enseigne que la langue) : signalé, pas recommandé. |
| Savoir quel jour compte quand on étudie après minuit | 13 | Prévu au lot 2 (jour qui change à 3 h). |

Aucune personne simulée n’a demandé de points ou de classement ; 3 personnes âgées disent apprécier leur absence.

## 10. Remarques diverses

- Le bandeau « Pensez à sauvegarder votre progression » s’affiche dès le lendemain de la première séance, puis tous les jours tant qu’on n’a pas exporté (97 personnes l’ont vu, 11 seulement ont exporté). Il risque de devenir un décor qu’on ne lit plus.
- Avec 15 min par jour et 5 jours par semaine, la fin prévue du parcours tombe en 2029 (mesuré à l’accueil) ; cela peut décourager un débutant dès le premier jour.
- Le conseil « Sur l’écran d’accueil » pour iPhone se ferme bien avec « Compris ».
- Les 4 notes des cartes ont toutes servi ; « À revoir » représente 30 % des notes, ce qui est normal pour des débutants.
- La file des mots « en attente » monte jusqu’à 36 chez les personnes en retard dans leurs cartes : le frein fonctionne, mais ces mots n’arrivent que lentement.

## 11. Dix recommandations, par ordre de priorité

1. **Corriger la proposition de l’accueil** : ne jamais proposer une révision dont les séances sources ne sont pas construites (ou la passer), pour que R-003 à R-005 restent atteignables (bug 1).
2. **Raccourcir B-004, B-005, B-006 et B-001**, ou les couper en deux séances : elles dépassent 30 min (estimé 35 à 50 min) (§ 3, § 8).
3. **Reprendre une séance quittée** (lot 2) : indispensable pour le rythme de 15 min (§ 5).
4. **Corriger les 8 erreurs de contenu** du tableau 7.2 (A-002, A-004, A-006, A-008, B-005, B-006).
5. **Aligner la translittération** automatique sur la règle enseignée (a de l’article muet après un mot).
6. **Alléger A-001 et A-003** : ne pas utiliser de lettres ni de signes encore inconnus au quiz ; expliquer le petit alif de هَٰذَا dès sa première apparition.
7. **Sans voix arabe** : dire clairement, au début de chaque exercice d’écoute, qu’il s’agit d’une lecture du son en lettres latines, et rappeler où installer une voix (l’aide existe dans Réglages → Voix).
8. **Signaler le réglage de taille** dès la création du profil, et envisager une taille du français réglable.
9. **Petites corrections d’affichage** : mots coupés dans Réglages (bug 2), zones à toucher de 37 à 43 px, bouton « Commencer la séance » caché sous la barre du bas.
10. **Espacer le bandeau de sauvegarde** (par exemple une fois par semaine) et vérifier sur un vrai iPhone (Safari) la voix, le micro, l’installation et la sauvegarde, que cet essai n’a pas pu couvrir.

## 12. Annexe : les 100 personnes (inventées)

Séances finies = mesuré. Avis = avis simulé.

| N° | Personne (inventée) | Appareil | Séances finies (dernière) | Avis en une phrase (avis simulé) |
|---|---|---|---|---|
| 1 | Inès, 12 ans, collégienne en 5e ; famille, 15 min, irrégulier | iPhone SE (3rd gen) (sans voix arabe) | 3 (B-002) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 2 | Yanis, 14 ans, collégien en 3e ; famille, 30 min, régulier | Galaxy A55 | 6 (A-005) | Agréable, sans pression, je reviens volontiers. |
| 3 | Sofiane, 16 ans, lycéen en 1re ; textes religieux, 30 min, très régulier | Pixel 7 (sans voix arabe) | 7 (R-001) | Bien jusqu’à la séance 21, puis bloqué par une révision vide proposée chaque jour. |
| 4 | Maëlle, 11 ans, élève de 6e ; curiosité, 15 min, week-end | iPad Mini (sans voix arabe) | 12 (A-012) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 5 | Nour, 17 ans, lycéenne en terminale ; famille, 30 min, très régulier | iPhone 15 | 10 (A-010) | Sobre, clair, je continue. |
| 6 | Adam, 13 ans, collégien en 4e ; aider sa petite sœur, 15 min, abandon rapide | Moto G4 (sans voix arabe) | 2 (A-002) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 7 | Lina, 15 ans, lycéenne en seconde ; voyage, 30 min, irrégulier | iPhone 13 Mini | 8 (A-008) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 8 | Ethan, 12 ans, collégien en 5e ; curiosité, 60 min, longues séances | Galaxy S9+ (sans voix arabe) | 9 (A-007) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 9 | Kenza, 16 ans, lycéenne en 1re ; famille, 30 min, régulier | Pixel 9 | 9 (A-009) | Les lettres se mettent en place doucement. |
| 10 | Rayan, 17 ans, apprenti boulanger ; textes religieux, 15 min, irrégulier | Galaxy S5 (sans voix arabe) | 6 (A-006) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 11 | Camille, 19 ans, étudiante en licence de langues ; études, 60 min, très régulier | iPhone 15 | 18 (B-003) | Les lettres se mettent en place doucement. |
| 12 | Mehdi, 21 ans, étudiant en BTS ; famille, 30 min, régulier | Pixel 7 | 7 (A-007) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 13 | Clara, 22 ans, étudiante en histoire ; littérature, 45 min, très régulier | Desktop Chrome (sans voix arabe) | 14 (A-014) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 14 | Ibrahim, 20 ans, étudiant en mécanique ; textes religieux, 30 min, régulier | Galaxy A55 (sans voix arabe) | 4 (B-003) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 15 | Jade, 24 ans, étudiante infirmière ; voyage, 15 min, irrégulier | iPhone 13 Mini | 5 (A-005) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 16 | Théo, 23 ans, étudiant en informatique ; curiosité, 60 min, longues séances | Pixel 9 | 9 (A-007) | Agréable, sans pression, je reviens volontiers. |
| 17 | Salma, 18 ans, bachelière, en année de césure ; famille, 30 min, très régulier | iPhone 15 Pro Max | 11 (A-011) | Sobre, clair, je continue. |
| 18 | Hugo, 25 ans, étudiant en master de relations internationales ; travail, 45 min, régulier | Desktop Chrome (sans voix arabe) | 5 (A-005) | On sent un vrai cours, progressif. |
| 19 | Aya, 19 ans, étudiante en droit ; textes religieux, 30 min, régulier | iPhone SE (3rd gen) | 9 (A-009) | Sobre, clair, je continue. |
| 20 | Lucas, 22 ans, étudiant en géographie, part en Jordanie ; voyage, 30 min, très régulier | Galaxy S24 | 11 (A-011) | On sent un vrai cours, progressif. |
| 21 | Imane, 20 ans, étudiante en pharmacie ; famille, 15 min, pause de 2 semaines | iPhone 14 Plus | 6 (A-006) | Les lettres se mettent en place doucement. |
| 22 | Bilal, 24 ans, étudiant en alternance ; textes religieux, 30 min, abandon rapide | Moto G4 (sans voix arabe) | 3 (A-003) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 23 | Manon, 21 ans, étudiante en arts ; curiosité, 30 min, week-end | iPad (gen 7) (sans voix arabe) | 6 (A-006) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 24 | Karim, 23 ans, étudiant étranger (Sénégal), français langue seconde ; textes religieux, 30 min, régulier | Galaxy S8 (sans voix arabe) | 8 (R-001) | Bien jusqu’à la séance 21, puis bloqué par une révision vide proposée chaque jour. |
| 25 | Elsa, 18 ans, étudiante en classe préparatoire ; curiosité, 15 min, une seule fois | iPhone 15 | 1 (A-001) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 26 | Samir, 35 ans, ouvrier de nuit dans la logistique ; famille, 15 min, irrégulier | Galaxy S5 (sans voix arabe) | 9 (A-009) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 27 | Nadia, 42 ans, infirmière en horaires décalés ; famille, 15 min, irrégulier | Galaxy A55 | 9 (A-009) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 28 | Julien, 38 ans, cadre pressé dans la banque ; travail, 15 min, abandon rapide | iPhone 15 Pro Max | 3 (A-003) | Pratique, mais une séance quittée recommence à zéro. |
| 29 | Sarah, 31 ans, enseignante de français ; belle-famille, 30 min, très régulier | iPhone 15 | 11 (A-011) | Agréable, sans pression, je reviens volontiers. |
| 30 | Mohamed, 45 ans, chauffeur de taxi ; famille, 15 min, irrégulier | Galaxy S8 (sans voix arabe) | 6 (B-005) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 31 | Aurélie, 36 ans, mère au foyer de trois enfants ; belle-famille, 15 min, irrégulier | iPhone SE (3rd gen) | 6 (A-006) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 32 | Thomas, 29 ans, développeur web ; curiosité, 60 min, longues séances | Desktop Chrome (sans voix arabe) | 9 (A-007) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 33 | Fatima, 52 ans, aide-soignante ; textes religieux, 15 min, régulier | Galaxy S5 (sans voix arabe) | 4 (B-003) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 34 | Leïla, 34 ans, comptable ; famille, 30 min, régulier | Pixel 7 | 5 (A-005) | Sobre, clair, je continue. |
| 35 | Nicolas, 41 ans, ingénieur, mission au Qatar ; travail, 45 min, très régulier | Galaxy S24 | 12 (A-012) | Sobre, clair, je continue. |
| 36 | Amina, 28 ans, vendeuse en boulangerie ; textes religieux, 30 min, irrégulier | Moto G4 (sans voix arabe) | 7 (A-007) | Utile, mais le français des explications est parfois difficile. |
| 37 | Pierre, 47 ans, professeur d'histoire-géographie ; littérature, 45 min, régulier | iPad Mini | 10 (A-010) | Agréable, sans pression, je reviens volontiers. |
| 38 | Yasmine, 33 ans, assistante maternelle ; enfants, 15 min, régulier | iPhone 13 Mini | 7 (A-007) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 39 | Omar, 39 ans, plombier à son compte ; famille, 15 min, abandon rapide | Galaxy S8 (sans voix arabe) | 2 (A-002) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 40 | Émilie, 30 ans, infirmière de bloc, gardes de 12 h ; voyage, 15 min, pause de 2 semaines | iPhone 15 | 6 (A-006) | Les lettres se mettent en place doucement. |
| 41 | Rachid, 44 ans, cuisinier ; famille, 30 min, irrégulier | Galaxy A55 (sans voix arabe) | 6 (A-006) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 42 | Chloé, 26 ans, graphiste ; belle-famille, 30 min, très régulier | iPhone 15 Pro Max | 12 (A-012) | On sent un vrai cours, progressif. |
| 43 | Youssef, 37 ans, agent de sécurité de nuit ; textes religieux, 30 min, irrégulier | Pixel 5 (sans voix arabe) | 8 (R-001) | Bien jusqu’à la séance 21, puis bloqué par une révision vide proposée chaque jour. |
| 44 | Anaïs, 32 ans, cheffe de projet ; travail, 60 min, régulier | Desktop Chrome (sans voix arabe) | 14 (A-014) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 45 | Hakim, 40 ans, chauffeur de bus ; famille, 15 min, week-end | Galaxy S24 (sans voix arabe) | 7 (A-007) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 46 | Sophie, 35 ans, pharmacienne ; belle-famille, 30 min, régulier | iPhone 14 Plus | 9 (A-009) | Les lettres se mettent en place doucement. |
| 47 | Mustapha, 48 ans, conducteur de travaux ; famille, 15 min, abandon rapide | Moto G4 (sans voix arabe) | 3 (A-003) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 48 | Laura, 29 ans, orthophoniste ; curiosité, 30 min, très régulier | Pixel 9 | 10 (A-010) | On sent un vrai cours, progressif. |
| 49 | Djamel, 50 ans, gardien d'immeuble ; textes religieux, 15 min, irrégulier | Galaxy S5 (sans voix arabe) | 5 (A-005) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 50 | Marine, 28 ans, employée de banque ; voyage, 15 min, une seule fois | iPhone 15 | 1 (A-001) | Sobre, clair, je continue. |
| 51 | Ali, 33 ans, ambulancier ; textes religieux, 30 min, régulier | Galaxy S9+ (sans voix arabe) | 8 (A-008) | Agréable, sans pression, je reviens volontiers. |
| 52 | Céline, 40 ans, secrétaire médicale ; enfants, 30 min, week-end | iPad (gen 7) (sans voix arabe) | 7 (A-007) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 53 | Abdel, 36 ans, magasinier ; famille, 30 min, pause de 2 semaines | Galaxy A55 (sans voix arabe) | 6 (A-006) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 54 | Patricia, 46 ans, aide à domicile ; belle-famille, 15 min, irrégulier | Galaxy S8 (sans voix arabe) | 5 (A-005) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 55 | Kader, 31 ans, éducateur spécialisé ; famille, 30 min, régulier | Pixel 7 | 7 (A-007) | Sobre, clair, je continue. |
| 56 | Mathilde, 27 ans, journaliste ; travail, 45 min, très régulier | iPhone 13 Mini | 10 (A-010) | Les lettres se mettent en place doucement. |
| 57 | Bruno, 55 ans, artisan menuisier ; belle-famille, 15 min, abandon rapide | Moto G4 (sans voix arabe) | 4 (A-004) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 58 | Nadège, 44 ans, cadre administrative ; engagement, 30 min, régulier | iPhone 15 | 6 (A-006) | Sobre, clair, je continue. |
| 59 | Hicham, 38 ans, chauffeur VTC ; famille, 15 min, irrégulier | Galaxy S24 | 7 (A-007) | Pratique, mais une séance quittée recommence à zéro. |
| 60 | Isabelle, 53 ans, enseignante en maternelle ; enfants, 30 min, régulier | iPad Mini | 8 (A-008) | Les lettres se mettent en place doucement. |
| 61 | Sébastien, 42 ans, commercial itinérant ; travail, 15 min, pause de 2 semaines | iPhone 14 Plus | 6 (A-006) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 62 | Malika, 49 ans, femme de ménage ; textes religieux, 15 min, irrégulier | Galaxy S5 (sans voix arabe) | 7 (A-007) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 63 | Vincent, 51 ans, médecin généraliste ; engagement, 30 min, très régulier | iPhone 15 Pro Max | 12 (A-012) | Les lettres se mettent en place doucement. |
| 64 | Farid, 46 ans, routier ; famille, 15 min, week-end | Galaxy S8 (sans voix arabe) | 7 (A-007) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 65 | Christine, 58 ans, cadre de santé ; belle-famille, 30 min, régulier | iPhone 15 | 5 (A-005) | Agréable, sans pression, je reviens volontiers. |
| 66 | Abdelkader, 62 ans, ancien ouvrier, préretraité ; textes religieux, 15 min, irrégulier | Moto G4 (sans voix arabe) | 6 (B-005) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 67 | Martine, 61 ans, retraitée de l'enseignement ; curiosité, 30 min, très régulier | iPad (gen 7) (sans voix arabe) | 10 (A-010) | Sobre, clair, je continue. |
| 68 | Gérard, 64 ans, retraité de la SNCF ; voyage, 15 min, abandon rapide | Galaxy S5 (sans voix arabe) | 3 (A-003) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 69 | Zohra, 59 ans, aide-cuisinière ; famille, 15 min, régulier | Galaxy S8 (sans voix arabe) | 7 (A-007) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 70 | Philippe, 57 ans, ingénieur proche de la retraite ; littérature, 60 min, très régulier | Desktop Chrome (sans voix arabe) | 18 (B-003) | Sobre, clair, je continue. |
| 71 | Dominique, 60 ans, infirmière libérale ; engagement, 30 min, irrégulier | Pixel 5 | 6 (A-006) | Agréable, sans pression, je reviens volontiers. |
| 72 | Rachida, 56 ans, cantinière ; textes religieux, 15 min, régulier | Galaxy A55 | 4 (B-003) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 73 | Alain, 63 ans, retraité de la poste ; belle-famille, 30 min, régulier | iPhone SE (sans voix arabe) | 9 (A-009) | Sobre, clair, je continue. |
| 74 | Hassan, 58 ans, chauffeur de car ; famille, 15 min, irrégulier | Galaxy S9+ (sans voix arabe) | 6 (A-006) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 75 | Brigitte, 65 ans, retraitée, ancienne comptable ; voyage, 30 min, régulier | iPad Mini (sans voix arabe) | 8 (A-008) | On sent un vrai cours, progressif. |
| 76 | Jean, 72 ans, retraité, ancien instituteur ; curiosité, 30 min, régulier | iPad (gen 7) (sans voix arabe) | 6 (A-006) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 77 | Monique, 68 ans, retraitée, veuve ; belle-famille, 15 min, abandon rapide | Galaxy S5 (sans voix arabe) | 4 (A-004) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 78 | Ahmed, 75 ans, retraité, ancien maçon ; textes religieux, 15 min, irrégulier | Galaxy Tab S4 (sans voix arabe) | 7 (B-006) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 79 | Françoise, 70 ans, retraitée, bénévole associative ; engagement, 30 min, régulier | iPhone 15 | 9 (A-009) | On sent un vrai cours, progressif. |
| 80 | Michel, 78 ans, retraité, ancien artisan ; curiosité, 15 min, une seule fois | Galaxy Tab S4 (sans voix arabe) | 1 (A-001) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 81 | Danielle, 67 ans, retraitée, grand-mère ; enfants, 15 min, irrégulier | iPhone SE (3rd gen) | 6 (A-006) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 82 | Robert, 71 ans, retraité de l'industrie ; voyage, 30 min, régulier | Desktop Chrome (sans voix arabe) | 8 (A-008) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 83 | Mounira, 66 ans, retraitée, ancienne couturière ; textes religieux, 15 min, abandon rapide | Galaxy S8 (sans voix arabe) | 4 (A-004) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 84 | Yvette, 74 ans, retraitée ; curiosité, 15 min, régulier | iPad Mini | 12 (A-012) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 85 | Saïd, 69 ans, retraité, ancien chauffeur ; famille, 15 min, irrégulier | Galaxy A55 (sans voix arabe) | 8 (R-001) | Contenu sérieux, mais les séances dépassent mes 15 minutes. |
| 86 | Odile, 73 ans, retraitée, ancienne libraire ; littérature, 30 min, très régulier | iPad (gen 7) (sans voix arabe) | 7 (A-007) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 87 | Lounès, 30 ans, doctorant en sociologie ; études, 45 min, très régulier | Galaxy Z Flip 7 | 14 (A-014) | Sobre, clair, je continue. |
| 88 | Morgane, 34 ans, policière ; travail, 15 min, irrégulier | iPhone 12 Mini | 6 (A-006) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |
| 89 | Aïcha, 26 ans, aide-soignante en Ehpad, nuits ; famille, 15 min, pause de 2 semaines | Galaxy S5 (sans voix arabe) | 7 (A-007) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 90 | Romain, 33 ans, militaire ; travail, 30 min, régulier | Pixel 5 (sans voix arabe) | 8 (A-008) | Sobre, clair, je continue. |
| 91 | Noémie, 25 ans, serveuse ; belle-famille, 15 min, abandon rapide | iPhone 12 Mini | 3 (A-003) | Les lettres se mettent en place doucement. |
| 92 | Walid, 29 ans, technicien fibre optique ; famille, 30 min, régulier | Galaxy Z Flip 7 | 10 (A-010) | Agréable, sans pression, je reviens volontiers. |
| 93 | Agathe, 31 ans, architecte ; curiosité, 45 min, très régulier | iPad Mini | 13 (A-013) | On sent un vrai cours, progressif. |
| 94 | Moussa, 27 ans, agent d'entretien, français langue seconde (Mali) ; textes religieux, 30 min, irrégulier | Galaxy S9+ (sans voix arabe) | 8 (R-001) | Bien jusqu’à la séance 21, puis bloqué par une révision vide proposée chaque jour. |
| 95 | Elodie, 37 ans, maman solo, caissière ; enfants, 15 min, irrégulier | iPhone SE (sans voix arabe) | 9 (A-009) | Clair et calme ; dommage que l’écoute se fasse en lettres latines sans voix arabe. |
| 96 | Benjamin, 36 ans, kinésithérapeute ; belle-famille, 30 min, très régulier | Pixel 9 | 8 (A-008) | Agréable, sans pression, je reviens volontiers. |
| 97 | Houria, 43 ans, agente d'accueil en mairie ; famille, 30 min, régulier | iPhone SE | 7 (A-007) | Sobre, clair, je continue. |
| 98 | Arthur, 20 ans, étudiant en école de commerce ; travail, 60 min, longues séances | Galaxy S24 | 9 (A-007) | Sobre, clair, je continue. |
| 99 | Zineb, 28 ans, assistante de direction ; textes religieux, 30 min, régulier | iPhone 15 | 4 (B-003) | Agréable, sans pression, je reviens volontiers. |
| 100 | Gaëlle, 45 ans, sage-femme, gardes ; engagement, 15 min, pause de 2 semaines | Pixel 7 | 7 (A-007) | Je m’accroche, mais je fais beaucoup d’erreurs au quiz. |

Fichiers de l’essai (hors dépôt) : scripts, résultats bruts et avis complets dans `/tmp/claude-0/s/433374043117/scratchpad/panel100/` (`panel.json`, `results/`, `stats.json`, `personnes.json`, `repro/`, `captures/`).
