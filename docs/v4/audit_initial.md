# Audit initial (ordres V4, 7 décembre 2026)

## État du dépôt
- Branche de travail : `ccr-ceb0d18e-now3g9` (branche dédiée de la session). Point de départ : commit `cd1f726` (lot 4 des ordres V2), identique à `origin/main`.
- Aucun commit depuis `cd1f726`. Un seul fichier non suivi : `app/lot4bis.test.mjs`, écrit à 21 h 27. Les autres branches distantes datent du 5 et du 6 décembre. Le fichier vient très probablement d'une tentative précédente de cette même mission, interrompue par le redémarrage de l'environnement (21 h 33). Lu en entier : il ne contient que des tests du lot 4 bis (V26 à V30). Il est repris comme base, et ses attendus sont vérifiés un par un avant usage.
- Sauvegardes et contenus privés : aucun PDF source ni cahier privé dans le dépôt. Les fichiers de test (`tests/fixtures/`) sont des profils fictifs.
- Changement de règle (V4, page 1) : plus de fusion dans `main` ni de mise en ligne (page d'essai comprise) avant la validation des cinq pilotes. Les commits restent sur la branche dédiée.

## Consignes du dépôt et écarts avec la V4
La V4 l'emporte en cas de contradiction ; chaque écart est consigné dans `journal_decisions.md`.

| Sujet | Avant (CLAUDE.md, V2, V3) | V4 |
|---|---|---|
| Navigation | 6 onglets (Parcours, Cartes, Album, Lexique, Progrès, Réglages) ; V3 : Accueil, Parcours, Réviser, Bibliothèque, Profil | Accueil, Parcours, Vocabulaire, Album, Profil |
| Séance | 6 étapes validées le 5 décembre (Rappel, Objectif, Comprendre, S'entraîner, Retenir, Vérifier) | Rappel de 3 min puis 5 volets : Leçon, Exemples corrigés, Exercices, Synthèse, Quiz |
| Exemples | « deux exemples contrastés » par partie | au moins trois exemples corrigés par notion principale |
| Audio | voix du téléphone (choix du 5 décembre) | référence sonore (enregistrements humains, synthèse de qualité, voix locale de secours). Un service payant ou l'envoi de textes à un prestataire demande l'accord du propriétaire : non engagé. |
| Fusion | « Fusion dans main » après chaque lot (V2) | fusion après validation seulement |
| Mots | tout mot vient du relevé | inchangé. Les mots des exemples V4 y sont (جَدِيدٌ, مَفْتُوحٌ, كِتَابٌ, بَابٌ, جَبَلٌ, بَيْتٌ, قَلَمٌ, مِفْتَاحٌ, مَسْجِدٌ) ; le nom arabe des lettres (بَاء…) n'y est pas : à trancher au lot 5D. |

## Défauts trouvés et cas reproductibles (sur `cd1f726`)
Chaque cas est rejoué sur la version de départ (servie à part) avant correction ; les preuves sont dans `rapport_tests.md`.

| N° | Défaut | Où | Cas reproductible |
|---|---|---|---|
| D1 (V25) | Une écoute « non jugée » (pas de voix, voix muette) compte comme une erreur de carte : la carte descend en boîte 1, erreur et raison notées. | `suiteItems` appelle `noterCarte(item.mot, false)` sans regarder le statut. | Carte خ en boîte 4 ; A-004.q3 répondue fausse sans voix → boîte 1. |
| D2 (V25) | Carte « écoute » en révision : si la voix tombe en panne, l'élève note quand même une carte qu'il n'a pas entendue. | `revision()`, sens `ecoute`, `parler()` sans repli. | Voix simulée muette, carte en boîte 3 tirée en écoute. |
| D3 (V26) | Le plafond du jour n'est pas commun : Mes erreurs et le Rappel des séances R ne le consultent pas ; une erreur sur une carte pas encore due le fait dépasser. Aucun entraînement libre annoncé au plafond. | `ecranErreurs`, `ouvrirSeance` (type `revision`), `noterCarte`. | Plafond 30, 30 révisions faites, Mes erreurs → compteur 31. |
| D4 (V26) | Deux onglets ouverts : chacun garde son propre état en mémoire et écrase l'autre à l'enregistrement (compteur du jour, cartes, réponses). | Pas d'écoute de l'événement `storage`. | Onglet 1 : 20 révisions ; onglet 2 ouvert avant : 1 révision → compteur 1, cartes de l'onglet 1 perdues. |
| D5 (V27, V28) | Une seule difficulté par mot : une nouvelle erreur écrase la précédente (écoute puis écriture : l'écoute disparaît). La prononciation (dire le mot) est confondue avec le réemploi et n'est pas marquée comme autoévaluée. | `etat.raisons[mot] = { mod }`. | كِتَابٌ raté à l'écoute puis à l'écrit → seule l'écriture reste. |
| D6 (V29) | Un ancien profil **sans** rubrique `reglages` reçoit le nouveau modèle de délais sans son accord. | `completer()` ne traite que `reglages` présent sans `delais`. | Fichier `{version, profil, seances, cartes}` → `delais: 'essai'`. |
| D7 (V30) | Les rubriques du lot 4 (`revues`, `raisons`, `choixDelais`) et `ecoutes`, `enCours` ne sont pas contrôlées à l'import : une valeur abîmée est acceptée. | `validerSauvegarde`. | `revues: { "hier": -3 }` accepté. |
| D8 (V32) | Application ouverte à minuit : l'Accueil et l'onglet Cartes gardent les chiffres de la veille jusqu'à un changement d'écran. | Pas de surveillance du changement de date. | Horloge simulée 23:59:58. À vérifier dans l'essai V32. |
| D9 (5J) | Mes erreurs : la barre d'action fixe couvre le titre « Mots difficiles » et son texte (capture `V19-mes-erreurs`). | `style.css`, `.barre-action`. | Écran 390 × 844, deux rubriques. |

À examiner pendant les lots : V31 (parcours complet sur deux jours), V33 (échecs répétés), V34 (téléphone, hors ligne, mise à jour du cache ; essais sur appareil réel impossibles ici).

## Ce que la V4 demande et qui manque aujourd'hui
- Première activité avant le profil, trois points de départ (non construit).
- Cinq espaces et cinq volets de leçon ; reprise par volet avec réponses et aides consultées (la reprise existe par étape seulement).
- Exemples corrigés (aucun format dans les séances), aides « Je n'ai pas compris » (aucune), schéma à reconstruire dans l'Album (aucun).
- Fiches de lettres : `alphabet.json` a 29 fiches (nom latin, son, articulation, tracé, attention, mot d'exemple) mais pas de pistes séparées (nom, voyelles brèves et longues, soukoun), ni de lettre repérée dans trois mots, ni de progression du tracé à la dictée.
- Référence audio : uniquement la voix du téléphone ; aucun inventaire de pistes.
