# Rapport de tests V4 (lots 4 bis à 6, généralisation G1 à G6)

Date : 12 décembre 2026. Branche `ccr-ceb0d18e-now3g9` (rien n'est fusionné dans `main`, rien n'est mis en ligne).

## Environnement

- Conteneur Linux, Chromium et Playwright préinstallés ; serveur local `python3 -m http.server` (port 8765 : version actuelle ; port 8766 : ancienne version, commit `cd1f726`, pour les captures avant / après).
- Téléphones **simulés** dans Chromium (écran, doigt, navigateur d'iPhone SE). **Pas de Safari, pas de vrai téléphone, pas de voix arabe, pas de lecteur d'écran, pas de vrai clavier virtuel** : ces points demandent un essai sur appareil réel.

## Résultats (état final de la branche)

| Essai | Commande | Résultat |
|---|---|---|
| Contrôle du contenu | `python3 -I scripts/build_contenu.py` | problemes: aucun (26 séances) |
| Refus par type de séance (V2) | `python3 -I scripts/test_profils.py` | 0 échec |
| Défauts provoqués V4 (lot 6) | `python3 -I scripts/test_v4.py` | 0 échec : 17 défauts provoqués, tous refusés ; 5 pilotes intacts conformes (`preuves/lot6_defauts_provoques.txt`) |
| Tests unitaires | `node --test app/*.test.mjs` | 58 réussis, 0 échec |
| Recette T01 à T20 | `node tests/recette.js` | 20 réussis sur 20 (`preuves/lot6_recette_T.txt`) |
| Recette V01 à V34, V4 et démonstrations L | `node tests/recette.js <cas V et L>` | 28 réussis sur 28, dont V4volets, V4album, V4d9, V4lettres (`preuves/lot6_recette_V.txt`) |
| Essais d'affichage (5J) | `node tests/affichage.js` | 0 défaut sur 96 cas (2 thèmes × 8 formats × 6 écrans) |
| Essai complet, ordinateur | `node tests/e2e.js` | réussi : toutes les séances jouées, aucune erreur console, service worker actif, ouverture hors ligne |
| Essai complet, iPhone SE simulé | `TELEPHONE="iPhone SE" node tests/e2e.js` | réussi : mêmes constats |
| Captures avant / après des pilotes | `node tests/captures_pilotes.js` | 27 écrans, `captures/pilotes/` |

Preuves « avant / après » : `preuves/lot4bis_*` (V25 à V33 : défauts reproduits sur l'ancien code, puis corrigés), `preuves/lot5j_affichage_*` (5J), `preuves/lot5k_durees.md` (durées).

## Généralisation G3 à G6 (arbitrage du 12 décembre 2026)

Format V4 étendu, dans l'ordre demandé : pilotes → dialogues de B-005 (G2) → alphabet A-003 et A-005 à A-015 (G3) → tome 1 B-002 à B-005 (G4) → révisions R-001 à R-005 (G5) → audit (G6). Tableau par séance : `tableau_seances.md`.

| Essai | Commande | Résultat |
|---|---|---|
| Contrôle du contenu (21 séances V4 aux exigences des pilotes) | `python3 -I scripts/build_contenu.py` | problemes: aucun (26 séances) |
| Défauts provoqués, dont 4 cas G3 et 4 cas G4 | `python3 -I scripts/test_v4.py` | 0 échec, 37 cas conformes (36 défauts refusés, 1 cas admis à bon droit) ; les cas G3 et G4 échouent sur le contrôle d'avant (vérifié) (`preuves/g6_defauts_provoques.txt`) |
| Refus par type de séance | `python3 -I scripts/test_profils.py` | 0 échec |
| Tests unitaires | `node --test app/*.test.mjs` | 61 réussis, 0 échec (`preuves/g6_unitaires.txt`) |
| Recette T01 à T20 | `node tests/recette.js` | 20 sur 20 (`preuves/g6_recette_T.txt`) |
| Démonstrations nommées (V, L, V4, G1 à G5) | `node tests/recette.js <33 cas>` | 33 sur 33, dont `G5revision` (échoue sur l'ancienne logique) (`preuves/g6_recette_V.txt`) |
| Affichage, albums des 16 séances généralisées | `SEANCES=… node tests/affichage.js` | 0 défaut sur 352 cas (2 thèmes × 8 formats × 22 écrans) (`preuves/g6_affichage.md`) |
| Essai complet, ordinateur | `node tests/e2e.js` | réussi, aucune erreur console (`preuves/g6_e2e_ordinateur.txt`) |
| Essai complet, iPhone SE simulé | `TELEPHONE="iPhone SE" node tests/e2e.js` | réussi, aucune erreur console (`preuves/g6_e2e_iphone_se.txt`) |
| Captures comparatives téléphone (390 × 844) | `IDS=… ETIQUETTE=cb36545 node tests/captures_pilotes.js` | 80 écrans × avant / après, aucune erreur JS ; planches dans `captures/generalisation/` |

Incident pendant G4 : un essai iPhone lancé pendant l'écriture du contenu a échoué à B-002 (le navigateur avait gardé l'ancienne B-002, le script lisait la nouvelle). Rejoué après le changement de `VERSION` : réussi. Défaut d'affichage trouvé en G5 et corrigé : le bloc « Pour une question semblable » serrait le titre « Pas tout à fait » (journal J24).

Exception signalée : **B-005, 53 min estimées** (41,6 avant G4) ; à trancher : deux jours avec les points d'arrêt, ou contenu à alléger.

## Contrôles V25 à V34 (lot 4 bis)

| Contrôle | Statut | Périmètre de la preuve |
|---|---|---|
| V25 Écoute indisponible | vérifié automatiquement | recette V25, T16 ; sans voix : « Écoute à vérifier », hors score |
| V26 Plafond commun à tous les écrans | vérifié automatiquement | recette V26 (Cartes, Mes erreurs, révisions R, deux onglets) ; limite : deux réponses à la même milliseconde dans deux onglets (journal J5) |
| V27, V28 Une carte, plusieurs difficultés | vérifié automatiquement | recette V27 (copie d'essai de B-001), tests unitaires `lot4bis` (V27/V28, migration des raisons) |
| V29, V30 Restauration des profils | vérifié automatiquement | recette V29, V30 (ancien profil, choix réversible des délais) |
| V31 Erreur écrite, variante, lendemain | vérifié automatiquement | recette V31 (horloge simulée sur deux jours) |
| V32 Passage de minuit | vérifié automatiquement | recette V32 (horloge simulée) ; **essai sur appareil réel nécessaire** (vrai changement de jour, appli en veille) |
| V33 Échecs répétés sans double compte | vérifié automatiquement | recette V33 |
| V34 Mobile, hors connexion, mise à jour du cache | vérifié automatiquement (simulation) | e2e iPhone SE ; T-recette : ouverture hors ligne, mise à jour refusée si un fichier manque ; **essai sur appareil réel nécessaire** (Safari iPhone, Android installé, écran d'accueil) |

## Grille pédagogique P01 à P20

Périmètre : les cinq pilotes (A-001, A-002, A-004, B-001, B-006), sauf mention.

| Contrôle | Statut | Preuve et périmètre |
|---|---|---|
| P01 Trois exemples corrigés par notion principale | vérifié automatiquement | `build_contenu.py` (au moins 3, une application directe, une variation, un contraste) ; refus provoqués dans `test_v4.py` |
| P02 Chaque correction explique le raisonnement | vérifié automatiquement (forme) ; validation linguistique nécessaire (fond) | au moins deux étapes de raisonnement par exemple, correction expliquée pour « À vous de jouer » ; refus provoqués |
| P03 Les exemples respectent les prérequis | vérifié automatiquement (B-001, B-006) ; vérifié manuellement (module A) | contrôle complet, dans l'ordre des écrans depuis MAD-001 : tout mot des exemples, d'« À vous de jouer » et des aides doit avoir été montré dans une séance précédente ou dans un écran antérieur de la même séance (leçon, puis exemples, exercices, « À vous de jouer », album, quiz) ; refus provoqués (copie, mot montré seulement au quiz). Module A : mots montrés comme formes à observer, jamais notés |
| P04 Lire une correction ne confère aucune maîtrise | vérifié automatiquement | recette V4volets : étudier les exemples ne change ni compétences ni score |
| P05 Les aides diminuent progressivement | vérifié automatiquement | correction visible (exemples) → indice et rappel à la demande (« À vous de jouer », réussite notée « avec aide ») → phrase inédite sans aide → quiz sans aide ; recette V4volets |
| P06 Production autonome dans chaque leçon adaptée | vérifié automatiquement | depuis MAD-001 : la phrase ou le mot inédit (`a_toi.inedite`) d'un pilote est toujours une production (réponse écrite, écriture au clavier de lettres et de signes, ou assemblage de morceaux), jamais un choix ; la reconnaissance reste en amont (première tâche guidée d'A-002 et A-004). Refus provoqués : inédite en QCM, morceaux qui ne forment pas un mot connu |
| P07 Progression sonore de chaque lettre | vérifié automatiquement | recette V4lettres, 29 fiches : nom, brèves, longues, soukoun, tanwīn, chadda (cas propres à ا et ء) ; justesse des sons : validation linguistique nécessaire |
| P08 Voyelles brèves et longues distinguées | vérifié automatiquement | V4lettres (pistes séparées) ; A-002 : compétence centrale « brève ou longue », 7 questions au quiz (`matrice_competences.md`) |
| P09 Contrastes enseignés avant leur évaluation | vérifié manuellement | ordre des volets : l'exemple « contraste » (avec la forme comparée affichée, contrôlé) vient avant les exercices et le quiz ; fiches de lettres : rubrique « À ne pas confondre » |
| P10 Un problème d'écoute ne pénalise jamais | vérifié automatiquement | V25, T16, captures `A-004-*-sans-voix` |
| P11 Difficultés indépendantes persistantes | vérifié automatiquement | recette V27, tests unitaires V27/V28 |
| P12 Chaque leçon a une synthèse adaptée | vérifié automatiquement | « L'essentiel » et schéma à reconstruire obligatoires pour un pilote ; recette V4album, T16 |
| P13 L'Album respecte les acquis précédents | vérifié automatiquement (B-001, B-006) ; arbitré le 12 décembre 2026 (module A) | module B : tout mot d'album doit avoir été montré avant l'album (séance précédente ou écran antérieur), dans l'ordre des écrans depuis MAD-001 ; refus provoqué (mot montré seulement au quiz). Module A : P13 adapté (décision du 12 décembre) : un mot d'album peut contenir des lettres vues plus tard s'il est montré avec sens et translittération et jamais noté (A-001 : دَرْسٌ ; A-004 : مِفْتَاحٌ) ; contrôlé par G1b |
| P14 Transfert dans une situation différente | vérifié automatiquement (forme) ; vérifié manuellement (fond) | la phrase inédite doit différer de la première (refus provoqué) ; situations relues : objet différent, rôle inversé (B-001), autre phrase (B-006) |
| P15 Un débutant francophone comprend les réponses | essai sur appareil réel nécessaire | essai à dix personnes (`docs/protocole_essai_10.md`) ; non exécuté |
| P16 Vocabulaire grammatical expliqué dès son introduction | vérifié manuellement | B-006 : مُبْتَدَأ et خَبَر expliqués à leur première apparition ; B-001 : « fin -un » expliquée |
| P17 Vocalisation correcte des exemples | vérifié automatiquement (complétude) ; validation linguistique nécessaire | voyelles complètes sur chaque lettre, forme retenue ; justesse : `validation_linguistique.md` |
| P18 Autoévaluation orale identifiée | vérifié automatiquement | prononciation toujours marquée autoévaluée (V27) ; oral, lecture chronométrée : hors score ; micro refusé : la séance continue (T16) |
| P19 La navigation préserve la position et les réponses | vérifié automatiquement | V4volets : reprise au volet « Exemples corrigés », vérifications déjà faites non rejouées, retour à la même question après « Revoir la règle » ; première réponse gardée |
| P20 Une reprise différée vérifie la mémorisation | vérifié automatiquement | V31 (lendemain), Rappel de la séance suivante, cartes et Mes erreurs (recette V19) ; durée réelle de rétention : essai sur appareil réel nécessaire |

## Rapport comparatif des pilotes (avant cd1f726 / après V4)

Captures côte à côte : `captures/pilotes/` (27 écrans, téléphone 390 px, profil fictif). Durées estimées : `preuves/lot5k_durees.md`.

| Pilote | Point central (V4) | Avant | Après |
|---|---|---|---|
| A-001 | Entrer dans l'écriture sans connaissance préalable | leçon, exercices, quiz ; pas d'album | + 3 exemples corrigés expliqués par notion, « À vous de jouer » avec indice, 2 aides « Je n'ai pas compris », album nouveau avec schéma |
| A-002 | Voyelles et durées, à l'œil et à l'oreille | album sans schéma | + exemples corrigés, aides par partie (3), schéma de l'album ; écoute sans voix : « Écoute à vérifier » |
| A-004 | Articuler et distinguer ; cas sans voix | fiche de lettre : formes, tracé, trois syllabes (ji, ju, ja) ; pas d'écoute guidée | + fiche de lettre avec nom arabe, 6 pistes (son, lent, ×3), trois mots repérés, contrastes de sons ; sans voix : translittération et « Écoute à vérifier », aucune pénalité |
| B-001 | De l'objet à la question et à la réponse (Médine) | exercices et quiz | + progression stylo → livre → clé → question, puis rôle inversé (« À votre tour de demander ») |
| B-006 | Phrase nominale : expliquer, comparer, produire sans aide | exercices et quiz | + contrastes phrase / groupe nominal, phrase inédite sans aide, aides par partie, schéma |

**Durée** : les ajouts allongent chaque pilote de 5 à 9 minutes (estimation) ; B-001 (≈ 33 min) et B-006 (≈ 37 min) dépassent 30 minutes. Le point d'arrêt à 15 minutes est gardé (reprise aux exemples corrigés le lendemain). **À trancher** : raccourcir, couper en deux séances, ou garder.

**Dialogues de B-005** (vérification demandée, sans modification : B-005 n'est pas un pilote) : écouter, compléter et jouer un rôle sont présents (exercices oraux e9.1 et e9.2). **Manquent** : un temps « répéter » explicite, l'inversion des rôles (l'élève pose la question), le changement de situation. À ajouter lors de la généralisation, si tu la valides.

## Défauts trouvés et corrigés pendant les lots 5J à 6

| Défaut | Trouvé par | Correction |
|---|---|---|
| D9 : barre « Réviser la sélection » transparente sur le texte | recette V4d9 (échec avant) | fond plein |
| Barre du bas en 6 colonnes pour 5 onglets ; « Vocabulaire » rogné à 320 px | `tests/affichage.js` (10 défauts avant) | 5 colonnes égales, libellés resserrés sous 360 px |
| Deuxième aide d'une partie jamais affichée (A-001) | e2e | toutes les aides de la partie affichées |
| Règle de l'album cachée tant que le schéma n'est pas vérifié : chemins de T16 et de l'e2e à mettre à jour | recette T16, e2e | chemin des essais complété, attentes inchangées (journal J12) |
| Ligne « · nom de la lettre » commençant par un point isolé | captures | ligne propre |
| P13 non contrôlé | revue de la grille | nouveau contrôle dans `build_contenu.py` |

## MAD-001 : corrections de l'audit d'Astra (13 décembre 2026)

Rapport : `docs/audits/MAD-001_audit_pilotes.md`. Chaque défaut a d'abord été reproduit par un cas qui échoue sur l'ancienne logique, puis corrigé à sa cause. Les résultats attendus n'ont pas été changés. Preuves : `docs/audits/preuves_MAD-001/`.

| Constat | Reproduction (échoue avant) | Correction | Garde |
|---|---|---|---|
| F1 (P0) dictée sans voix qui valide l'écoute | recette F1dictee : A-004.e5.1, e5.2, B-006.e9.3, voix absente, muette ou en panne, clavier juste, faux ou papier → compétence « écoute » créditée | un item audio sans voix arabe, ou dont la voix a échoué, est « non jugé » (`suiteItems`) ; la lecture automatique passe par le bouton, qui détecte la voix muette ou en panne | F1dictee (trois items, six cas sans voix chacun : absente juste, fausse ou papier, muette, en panne juste ou papier ; plus un témoin avec voix) |
| F2 (P1) règle accessible pendant le transfert | recette F2transfert : « Revoir la règle » et les aides visibles avant la réponse de la phrase inédite | pour la phrase inédite (`_aToi === 2`) : aides et règle cachées jusqu'à la réponse ; la règle relue après la réponse n'est pas comptée comme aide | F2transfert (A-001, A-002, A-004, B-001, B-005, B-006) |
| F3 (P1) transfert qui donne la réponse | recette F3production : lettres dans l'ordre (A-001), choix multiple (A-002, A-004) | A-001.t2 : assembler كِتَابٌ en deux morceaux, avec une fausse coupure ; A-002.t2 et A-004.t2 : écrire au clavier, lettres et signes, avec pièges (ي, ا, fatha, kasra ; tanwīn kasra, tanwīn fatha) ; le clavier compare chaque tuile (`data-v`), signes compris | F3production ; `test_v4.py` : inédite en QCM refusée (P06), morceaux qui ne forment pas un mot connu refusés |
| F4 (P1) le « pourquoi » disparaît sur papier | recette F4papier | sur papier comme au clavier : modèle, explication et conseil affichés ; B-001.e2.1 à e2.3 : la correction dit quel mot change et pourquoi | F4papier |
| F5 (P2) « null » et conseil hors sujet | recette F5dictee | texte vide jamais affiché ; conseil d'écoute de A-004 réécrit (début ou milieu du mot) ; explications de جَيْبٌ et تَحْتَ | F5dictee |
| F6 (P2) P03 et P13 ignorent l'ordre des écrans | `test_v4.py` : mot montré seulement au quiz, admis dans un exemple ou l'album | `build_contenu.py` : un mot doit venir d'une séance précédente ou d'un écran antérieur (leçon, exemples, exercices, « À vous de jouer », album, quiz) | 3 cas F6 dans `test_v4.py` (2 refus, 1 admis) |
| F7 (P3) documents | relecture | ce rapport (P03, P06, P13, arbitrages) ; `referentiel_audio.md` régénéré : une lettre seule donne son nom, et ا « allonge le a : بَا = bā » | régénération par `work/v4/referentiel_audio.py` |

**MAD-002 (B-005 en deux jours)** : décision du propriétaire du 13 décembre 2026. Fin du jour 1 après les exemples corrigés (≈ 23 min : rappel, leçon, exemples) ; jour 2 : exercices, synthèse, quiz (≈ 30 min), sans refaire la leçon. Le calendrier compte deux jours. Recette MAD002.

Contenu écrit par `work/v4/mad001_corrections.py` (rejouable).

**Limite trouvée, non corrigée (hors périmètre)** : dans dix séances A généralisées (A-003, A-005 à A-010, A-013 à A-015), la phrase inédite reste un choix. Le contrôle P06 ne s'applique qu'aux pilotes. Tâche proposée : MAD-008.

## Limites

- Les durées sont **estimées**, pas mesurées : la mesure par volet (`etat.durees`) est prête pour l'essai à dix personnes.
- Le robot d'essai répond juste ou faux selon un script : il ne dit rien de la compréhension réelle (P15).
- La justesse de l'arabe n'est contrôlée que dans sa forme : `validation_linguistique.md`.
- Le tracé « Observer » dévoile la lettre de droite à gauche ; ce n'est pas l'ordre réel des traits (journal J14).

## Validations humaines restantes

1. Relecture par un arabophone (`validation_linguistique.md`).
2. Essai sur vrais téléphones : iPhone (Safari, écran d'accueil), Android (appli installée), voix arabes, clavier virtuel, passage de minuit.
3. Essai à dix personnes (`docs/protocole_essai_10.md`).
4. Arbitrages : rendus le 12 décembre 2026 (durées, P13 adapté, généralisation) et le 13 décembre 2026 (B-005 en deux jours, coupure après les exemples corrigés : MAD-002). Reste l'autorisation de publication.
