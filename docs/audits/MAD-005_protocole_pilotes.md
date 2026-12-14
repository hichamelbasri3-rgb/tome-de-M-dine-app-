# MAD-005 : protocole d'essai des pilotes A-004 et B-001 (préparé dans MAD-009, corrigé après le contre-audit, point D)

Ce document est une préparation. **Aucun résultat humain n'est inventé ni rempli ici.** Les résultats ne se notent qu'après un vrai essai.
L'essai n'a lieu qu'après : correction de ce protocole (fait), MAD-010 (parcours sans prise de parole ni micro, livré le 14 décembre, à auditer) et écoute des pistes concernées par un arabophone (MAD-004).

## Qui, quoi
- **Personnes :** des débutants complets en arabe (ils ne lisent pas l'alphabet), sur leur propre téléphone.
- **Séances :** A-004 (ج ح خ, tanwīn), puis B-001 (مَا هَٰذَا؟ / هَٰذَا + nom).
- **L'élève ne parle pas** (décision du 14 décembre 2026) : il écoute, puis répond en touchant, en écrivant au clavier ou sur papier.
- **Observateur :** il ne fait que noter. Il n'aide que si la personne bloque plus de 2 minutes, et il note alors « avec aide ».

## Avant l'essai : vérifications
1. **Son, sur l'appareil de la personne** (Réglages → « Tester le son ») :
   - A-004 : les fichiers intégrés suffisent ; noter « fichier lu jusqu'au bout » ou la raison affichée.
   - B-001 n'a **aucun fichier intégré** : il dépend de la voix arabe de l'appareil. Noter si elle lit « مَا هَٰذَا؟ » jusqu'au bout. Sans voix, B-001 se fait des yeux et sur papier (l'écran le dit) : le noter, et ne pas compter ses écoutes.
2. **Expositions** : relancer `python3 -I work/v4/mad005_expositions.py`. Il cherche chaque exemple d'essai dans les deux séances (leçon, exemples, exercices, variantes, quiz, aides, album) et dans les séries Nom / Son / Mot. Un exemple déjà montré ou entendu est un **rappel**, jamais un transfert.

## Déroulé pour chaque personne
1. **Séance normale** : la personne la fait seule, du rappel au quiz.
2. **Test à froid, le même jour, 10 minutes après la fin**, sans relire la leçon. Deux listes, notées à part.
3. **Reprise différée, 2 à 3 jours plus tard** : les mêmes types de questions, avec d'autres exemples de la même liste, sans relire la séance.

### Liste 1 : rappel (déjà vus, vérifié le 14 décembre 2026)
| Séance | Tâche | Exemples | Où ils ont été vus |
|---|---|---|---|
| A-004 | Écouter une syllabe, choisir ح, خ ou ج | خَا, حُو, خِي, جُو | variantes des exercices, comparaisons, série Son (brèves et longues) |
| A-004 | Syllabe dictée, écrire lettre et voyelle | حِ | leçon, exercice e6.2, exemples corrigés |
| A-004 | Dictée d'un mot entendu, à écrire en touchant les lettres | حَبِيبٌ, خَابَ | quiz q7 et q8 (même tâche) |
| B-001 | Écrire la réponse sur un objet montré | هَٰذَا قَمِيصٌ, هَٰذَا سَرِيرٌ, هَٰذَا كُرْسِيٌّ | leçon, exercices, quiz, album |

### Liste 2 : transfert (combinaison jamais montrée)
| Séance | Tâche | Exemple | Vérification |
|---|---|---|---|
| B-001 | On montre une poche (dessin ou vraie poche). Écrire la question, puis la réponse. | مَا هَٰذَا؟ puis هَٰذَا جَيْبٌ. | mot connu d'A-004 (« une poche ») ; la phrase هَٰذَا جَيْبٌ n'apparaît nulle part : **inédit**. La question مَا هَٰذَا؟ est un rappel. |
| A-004 | Écoute à froid ح/خ sur un son jamais entendu | — | **Impossible aujourd'hui** : toutes les syllabes ح/خ (brèves et longues) et les mots du catalogue ont déjà été entendus. Il faudrait 2 ou 3 pistes nouvelles : décision du propriétaire et écoute MAD-004 d'abord. Sans elles, l'écoute à froid se compte comme rappel. |

## Quatre catégories de réussite, toujours comptées à part
Deux colonnes séparées : **ce que l'observateur constate** et **le statut enregistré par l'application**. On ne recopie jamais l'un dans l'autre.

| Catégorie | Définition | Statut de l'application (profil exporté) |
|---|---|---|
| Réussi seul | réponse juste, sans indice ni aide | `historique[id]` sans `s`, réponse juste |
| Réussi avec aide | un indice ou une aide de l'appli a été ouvert, ou l'observateur a aidé | statut `aide` (et note de l'observateur) |
| Autoévalué | la personne s'est jugée elle-même (papier, réponse à comparer) | statut `auto` : l'observateur note s'il est d'accord, sans changer le statut |
| Non jugé | l'écoute n'a pas pu être entendue jusqu'au bout | statut `non-juge`, `ecoutes[id]` avec la raison |

Le seuil de validation ne change pas. Les écoutes non jugées ne comptent ni comme réussite ni comme erreur.

## À noter pour chaque personne
- L'appareil, le navigateur, et ce qui a joué le son : fichier intégré ou voix de l'appareil.
- La durée de chaque séance.
- Le nombre de réponses dans chacune des quatre catégories : séance, rappel à froid, transfert à froid et reprise, séparés ; observateur et application dans deux colonnes.
- Les confusions ح/خ observées, et si la réécoute comparée après une erreur a aidé (oui, non, ne sait pas).
- Une phrase libre de la personne.

## Seuils de décision (proposés, à valider par le propriétaire)
- Pour généraliser le son : au moins 2 personnes sur 3 réussissent **seules** l'écoute à froid ح/خ, et l'écoute d'un arabophone valide les modèles sonores (MAD-004). Tant que l'écoute à froid n'est qu'un rappel, ce résultat mesure la mémoire, pas un transfert : le dire dans le compte rendu.
- Pour B-001 : au moins 2 sur 3 écrivent seules la question et la réponse sur l'objet nouveau (هَٰذَا جَيْبٌ).
