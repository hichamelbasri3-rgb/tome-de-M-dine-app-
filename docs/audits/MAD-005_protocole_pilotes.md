# MAD-005 : protocole d'essai des pilotes A-004 et B-001 (préparé dans MAD-009)

Ce document est une préparation. **Aucun résultat humain n'est inventé ni rempli ici.** Les résultats ne se notent qu'après un vrai essai.

## Qui, quoi
- **Personnes :** des débutants complets en arabe (ils ne lisent pas l'alphabet), sur leur propre téléphone. Le son doit être activé : les fichiers intégrés suffisent pour A-004, aucune voix arabe n'est à installer.
- **Séances :** A-004 (ج ح خ, tanwīn), puis B-001 (مَا هَٰذَا؟ / هَٰذَا + nom).
- **Observateur :** il ne fait que noter. Il n'aide que si la personne bloque plus de 2 minutes, et il note alors « avec aide ».

## Déroulé pour chaque personne
1. **Séance normale** : la personne la fait seule, du rappel au quiz.
2. **Test à froid, le même jour, 10 minutes après la fin.** Trois questions jamais vues, sans relire la leçon :
   - A-004, écoute : une syllabe non travaillée, par exemple خَا ou حُو. Choix : ح, خ ou ج.
   - A-004, écriture : une syllabe dictée, lettre et voyelle (exemple : حِ).
   - B-001 : montrer un objet connu, mais pas encore utilisé dans les exercices, par exemple 👕. La personne demande مَا هَٰذَا؟ puis répond هَٰذَا قَمِيصٌ., à l'oral ou sur papier.
3. **Reprise différée, 2 à 3 jours plus tard :** les mêmes types de questions, avec d'autres exemples, sans relire la séance.

## Quatre catégories de réussite, toujours comptées à part
| Catégorie | Définition | Où la lire dans l'appli (profil exporté) |
|---|---|---|
| Réussi seul | réponse juste, sans indice ni aide | `historique[id]` sans `s`, réponse juste |
| Réussi avec aide | un indice ou une aide de l'appli a été ouvert, ou l'observateur a aidé | statut `aide` (et note de l'observateur) |
| Autoévalué | la personne s'est jugée elle-même (oral, papier) | statut `auto` |
| Non jugé | l'écoute n'a pas pu être entendue jusqu'au bout | statut `non-juge`, `ecoutes[id]` |

Le seuil de validation ne change pas. Les écoutes non jugées ne comptent ni comme réussite ni comme erreur.

## À noter pour chaque personne
- L'appareil, le navigateur, et ce qui a joué le son : fichier intégré ou voix de l'appareil (« Tester le son » dans Réglages l'affiche).
- La durée de chaque séance.
- Le nombre de réponses dans chacune des quatre catégories, séance, test à froid et reprise séparés.
- Les confusions ح/خ observées, et si la réécoute comparée après une erreur a aidé (oui, non, ne sait pas).
- Une phrase libre de la personne.

## Seuils de décision (proposés, à valider par le propriétaire)
- Pour généraliser le son : au moins 2 personnes sur 3 réussissent **seules** l'écoute à froid ح/خ, et l'écoute d'un arabophone valide les modèles sonores (MAD-004).
- Pour B-001 : au moins 2 sur 3 produisent seules la question et la réponse sur l'objet nouveau.
