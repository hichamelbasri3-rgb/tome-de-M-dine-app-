# Architecture pédagogique de MADINA (ordres V4)

Ce document décrit la navigation, les volets d'une leçon, la progression et la gestion des aides.
Il distingue toujours deux choses :
- les **résultats de recherche**, avec leur référence ;
- les **choix de MADINA**, qui restent à tester sur les pilotes et avec de vrais élèves.

Statuts employés (V4) : « vérifié automatiquement », « vérifié manuellement », « échec », « non exécuté », « validation linguistique nécessaire », « essai sur appareil réel nécessaire ».

## 1. Navigation générale : cinq espaces (lot 5A)

| Espace | Adresse | Action principale | Ce qu'il regroupe |
|---|---|---|---|
| Accueil | `#/` | Reprendre la séance commencée, sinon la révision du jour, sinon la séance conseillée ; lien « Mes erreurs » | Ma semaine, retour après absence, sauvegarde |
| Parcours | `#/parcours` | Choisir une séance, voir sa progression | Châteaux, semaines, séances, épreuves |
| Vocabulaire | `#/vocabulaire` | Retrouver un mot, l'écouter, revoir ses cartes | Lexique, Mes cartes, alphabet, tableaux de grammaire, familles de mots |
| Album | `#/album` | Revoir une leçon : scène, règles, synthèse | Fiches d'album |
| Profil | `#/profil` | Acquis, réglages, certificats, sauvegardes | Progrès, Mes erreurs, Réglages, Crédits |

- Les anciennes adresses restent valables (`#/lexique`, `#/cartes`, `#/progres`, `#/reglages`, `#/certificat/…`, `#/seance/…`). Chacune allume l'onglet de son espace (table `ESPACES` dans `app/app.js`).
- « Mes erreurs » s'ouvre depuis l'Accueil, le Profil, Cartes, Progrès, le bilan d'une séance et la fin d'une révision.
- **Première ouverture.** Avant le profil, l'élève choisit son point de départ :
  - « Je découvre complètement l'arabe » ;
  - « Je sais déjà lire l'arabe » ;
  - « Je possède déjà quelques bases grammaticales ».

  Il fait ensuite un essai de 3 questions, dont le résultat est gardé dans `etat.essai`, et reçoit un conseil de départ. La restauration d'un ancien profil reste proposée.

## 2. Les volets d'une leçon (lot 5B)

Chaque séance commence par **3 minutes de rappel**, puis enchaîne les volets suivants.

| Volet | Ce que fait l'élève | Durée cible | Étapes internes gardées |
|---|---|---|---|
| Leçon | Découvrir une situation, observer les exemples, puis comprendre la règle | 2 + 6 min | `objectif` + `devinette`, puis `comprendre` |
| Exemples corrigés | Étudier trois applications expliquées par notion principale | 5 min | nouveau champ `exemples_corriges` |
| Exercices | Appliquer avec un guidage décroissant, puis produire seul (« À vous de jouer ») | 4 + 5 min | `entrainer` + `a_toi` |
| Synthèse | Reconstruire de mémoire les liens entre les notions, puis voir la synthèse | 2 min | `retenir` + schéma à compléter |
| Quiz | Vérifier sur des questions distinctes des exercices | 3 min | `verifier` |

- Les noms internes des étapes sont gardés : les anciennes sauvegardes, `etat.enCours` et les tests restent valables.
- La séance fractionnée et le point d'arrêt à 15 minutes (« M'arrêter ici pour aujourd'hui ») sont conservés.
- **Reprise au bon endroit.** `etat.enCours` garde :
  - le volet et la position dans ce volet ;
  - les réponses déjà données ;
  - les aides consultées.

  Pendant les exercices, « Revoir la règle » ouvre la règle par-dessus la question, puis ramène à la question en cours.
- **Trois sortes de réussite**, gardées dans l'historique de chaque question :
  - premier essai ;
  - réussite accompagnée (indice, rappel ou aide consultés) ;
  - réponse autonome.

  Seul le premier essai compte pour l'évaluation (V2, V4).
- Les durées sont **des cibles à mesurer** sur les pilotes (voir le § 5, choix C2).

## 3. La démarche des Tomes de Médine, adaptée à un élève seul (lots 5F, 5G)

### Ce que disent les préfaces (relevé, `inventaire/`)

**Préfaces du Dr V. 'Abdur-Raheem** (T3 et T4, 1414 H ; fiches `T3-GRAM-INTRO`, `T4-INTRO`). L'auteur conseille quatre étapes au professeur :
1. présenter les points principaux de la leçon sans le livre ;
2. lire la leçon en rappelant ce qui a déjà été expliqué, expliquer le reste et poser des questions de contrôle ;
3. faire jouer la leçon par groupes ;
4. faire tous les exercices à l'oral en classe, puis à l'écrit à la maison.

Il précise aussi que le livre n'est pas un simple livre de syntaxe mais un cours complet de langue.

**Livre d'écriture du T1** (`T1-ECR-INTRO`) :
- les lettres de forme semblable sont regroupées ;
- les voyelles longues viennent d'abord, puis les brèves et le soukoun ;
- des comparaisons long / bref sont faites dans des syllabes ;
- la méthode compte cinq temps : voir et écouter, répéter, lire, tracer, recopier.

**Livre audio du T2** (`T2-AUDIO-INTRO`, `T2-AUDIO-PAIRES-INTRO`) :
- la pratique passe avant la théorie ;
- l'ordre est : voyelles brèves et longues, puis soukoun, tanwīn et chadda ;
- chaque lettre a quatre sons ;
- la lettre est vue seule, puis dans un mot, puis dans une phrase ;
- onze paires de sons proches sont comparées.

**Livres d'expression** (`T1-EXPR-INTRO`, `T2-EXPR-INTRO`) : l'expression passe par trois étapes, guidée, dirigée puis libre.

### Adaptation dans MADINA (élève seul, sans professeur)

| Étape du livre | Dans MADINA |
|---|---|
| Présenter sans le livre | Volet Leçon : une situation, des exemples écoutés, puis la règle (règle **après** les exemples) |
| Lire en rappelant le déjà-vu, questions de contrôle | Rappel actif en ouverture ; une vérification après chaque partie |
| Jouer la leçon | Exercice `oral` en jeu de rôle, rôles inversés |
| Exercices à l'oral puis à l'écrit | Volet Exercices : reconnaître → compléter → produire seul ; à l'écrit, `ecrire` et `redaction` |

**Progression orale de la méthode** (V4, lot 5G). Elle est construite dans B-001, avec des mots du relevé :

| Situation | Modèle | Ce que fait l'élève |
|---|---|---|
| Un stylo | هَذَا قَلَمٌ | Il écoute et répète. |
| Le livre remplace le stylo | هَذَا كِتَابٌ | Il observe ce qui change. |
| Une clé | مَا هَذَا؟ | Il répond avant de voir le modèle. |
| Correction | هَذَا مِفْتَاحٌ | Il compare, puis pose la question à son tour. |

On fait ensuite des substitutions : هَذَا بَابٌ, هَذَا بَيْتٌ, هَذَا مَسْجِدٌ. Les aides sont retirées peu à peu.

**Dialogues** : écouter, répéter, compléter, jouer un rôle, inverser les rôles, changer de situation.

**Termes grammaticaux** : chacun est expliqué à sa première apparition (P16) ; les exceptions viennent quand elles deviennent utiles.

**Lettres** : l'ordre suit le livre audio. On voit d'abord le nom, puis les voyelles brèves, les voyelles longues, le soukoun en contexte, enfin le tanwīn et la chadda. La lettre est ensuite repérée dans un mot, au début, au milieu et à la fin (lot 5D).

## 4. Six principes et leur mise en œuvre

| Principe | Mise en œuvre dans MADINA | Où |
|---|---|---|
| Guidage dégressif | Exemple résolu → étape à compléter → indice à la demande → réponse autonome | Exemples corrigés, puis Exercices, puis « À vous de jouer » |
| Rappel actif | Retrouver avant de voir : la correction d'un exercice ne s'affiche qu'après la réponse ; la synthèse s'ouvre après une reconstruction de mémoire | Rappel, Synthèse, cartes |
| Espacement | Cartes en boîtes (1, 3, 7, 14, 30, 90 j) ; calendrier corrigé du lot 4 bis (plafond central, jour qui change sans recharger) | `logic.js`, onglet Cartes |
| Production | Écrire, transformer, traduire, répondre, poser une question ; la reconnaissance, la reconstruction (tuiles), la production guidée et la production autonome sont notées à part | `modaliteItem`, historique |
| Correction | Nommer ce qui est juste, situer l'erreur, en dire la cause et la règle, puis indice, second essai, corrigé et variante | Corrections des exercices, « Explique mon erreur » |
| Transfert | Une phrase nouvelle dans une autre situation (« À vous de jouer », question inédite), retrouvée un autre jour ; la première réponse est gardée pour l'évaluation | `a_toi.inedite`, Rappel suivant |

## 5. Résultats de recherche et choix à tester

### 5.1 Résultats de recherche (références vérifiées dans OpenAlex le 7 décembre 2026)

Les résumés ci-dessous viennent de la connaissance générale de ces travaux. Le texte intégral n'a pas été relu ici. Chaque résumé porte le statut « vérifié manuellement (référence) ; contenu à relire dans l'article ».

| Référence | Ce qu'elle établit (résumé) | Usage dans MADINA |
|---|---|---|
| Karpicke, J. D. et Roediger, H. L. (2008). *The Critical Importance of Retrieval for Learning*. Science. doi:10.1126/science.1152408 | Des paires de mots en langue étrangère sont mieux retenues une semaine plus tard quand on s'exerce à les retrouver que quand on les relit. Une fois un mot retrouvé, le relire encore n'apporte presque rien. | Le Rappel et les cartes demandent de retrouver avant de montrer. Voir un corrigé ne compte jamais comme une maîtrise (P04). |
| Kim, S. K. et Webb, S. (2022). *The Effects of Spaced Practice on Second Language Learning: A Meta-Analysis*. Language Learning. doi:10.1111/lang.12479 | Méta-analyse en langue seconde. Une pratique espacée fait mieux qu'une pratique massée. Un espacement plus long aide surtout aux tests différés. | Calendrier des cartes ; reprise d'une difficulté un autre jour (P20). |
| Shintani, N., Li, S. et Ellis, R. (2013). *Comprehension-Based Versus Production-Based Grammar Instruction: A Meta-Analysis of Comparative Studies*. Language Learning. doi:10.1111/lang.12001 | Les deux voies (comprendre des exemples, produire des phrases) font progresser en grammaire. L'avantage de l'une sur l'autre dépend du type de connaissance mesurée (réceptive ou productive) et du délai. | Chaque leçon combine des exemples à comprendre et une production autonome (P06). |
| Wiley, R. W. et Rapp, B. (2021). *The Effects of Handwriting Experience on Literacy Learning*. Psychological Science. doi:10.1177/0956797621993111 | Des adultes qui apprennent les lettres arabes en les écrivant à la main apprennent plus vite et mieux que ceux qui les tapent ou les regardent, y compris pour reconnaître et lire. | Tracé au doigt et feuilles d'écriture à imprimer. Le tracé à l'écran n'est pas de l'écriture sur papier : on encourage la feuille imprimée. |
| Lyster, R. et Saito, K. (2010). *Oral Feedback in Classroom SLA: A Meta-Analysis*. Studies in Second Language Acquisition. doi:10.1017/S0272263109990520 | La correction orale en classe est efficace et ses effets durent. Les relances qui font retrouver la forme juste aident davantage que la simple reformulation. | Correction en deux temps : indice puis second essai, avant le corrigé (V12). |
| Pashler, H. et al. (2007). *Organizing Instruction and Study to Improve Student Learning* (IES Practice Guide, NCER 2007-2004). doi:10.1037/e607972011-001 | Sept recommandations : espacer ; alterner exemples résolus et problèmes à résoudre ; associer images et explications ; relier l'abstrait et le concret ; se tester pour apprendre ; aider l'élève à juger ce qu'il sait ; poser des questions de fond (« pourquoi »). | Volet Exemples corrigés suivi d'exercices ; schéma de synthèse ; aides « Explique-moi plus simplement » et « Compare avec une notion connue ». |

### 5.2 Choix de MADINA (à tester, non démontrés par ces travaux)

| N° | Choix | Raison | Comment le tester |
|---|---|---|---|
| C1 | **Trois** exemples corrigés par notion principale | Consigne V4. Aucune étude citée ne fixe ce nombre. | Mesurer le temps passé et la réussite au premier essai de « À vous de jouer », avec 2, 3 et 4 exemples. Essai à dix personnes. |
| C2 | Durées des volets : 2 + 6, 5, 4 + 5, 2, 3 min, après un rappel de 3 min | Rythme indicatif V4 de 30 min | Durées mesurées sur les pilotes (`rapport_tests.md`) ; écarts notés |
| C3 | La règle après les exemples | Démarche des Tomes et consigne V4 | Comparer la réussite à la vérification qui suit la partie |
| C4 | Les aides consultées font passer la réussite en « accompagnée » | Distinguer l'aide de l'autonomie (V4) | Vérifier que le bilan ne déclare jamais « maîtrisé » après des aides seules (P04) |
| C5 | Cinq aides sous chaque notion importante | Consigne V4 (5H) | Compter les aides réellement ouvertes dans l'essai à dix |
| C6 | La correction d'un exemple corrigé est visible d'emblée, avec « Masquer la correction » | Consigne V4 (5C) : l'exemple sert à apprendre, pas à évaluer | Observer si les élèves masquent pour s'essayer d'abord |
| C7 | Album : schéma à compléter avant la synthèse complète | Rappel actif appliqué à la synthèse | Taux de schémas complétés sans aide |

Le Rappel, l'espacement, la production et la correction par relance s'appuient sur les résultats du § 5.1. Les quantités (nombre d'exemples, durées, nombre d'aides) sont des choix : elles ne sont présentées nulle part comme démontrées.

## 6. Gestion des aides (lot 5H)

« Je n'ai pas compris » est placé sous chaque notion importante. Il fonctionne hors ligne et ouvre cinq aides :

1. Explique-moi plus simplement ;
2. Montre-moi un autre exemple ;
3. Compare avec une notion connue ;
4. Explique mon erreur (l'erreur la plus fréquente prévue par la séance, avec le nombre d'erreurs de l'élève sur la compétence centrale ; sans IA, la réponse précise n'est pas analysée : journal J13) ;
5. Revoir le prérequis (lien vers la séance).

- Chaque aide ouverte est notée dans `etat.enCours` (volet, notion, aide).
- La fermeture ramène exactement à l'activité en cours.
- Une question réussie après une aide est notée « accompagnée ».
- Le contenu des aides est **écrit à l'avance** dans la séance (champ `aides`) : aucune IA, aucune API.
