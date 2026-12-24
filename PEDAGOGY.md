# PEDAGOGY : méthode pédagogique de MADINA

Référence unique pour écrire, corriger ou auditer une séance. Les rapports détaillés restent à leur place :
- démarche des livres et recherche : `docs/v4/architecture_pedagogique.md` (§3 démarche des préfaces, §5 références vérifiées) ;
- volets V4 : `docs/v4/architecture_pedagogique.md` ;
- compétences : `docs/v4/matrice_competences.md` ;
- exemples corrigés : `docs/v4/referentiel_exemples_corriges.md` ;
- audio : `docs/v4/referentiel_audio.md` ;
- langue : `docs/v4/validation_linguistique.md` ;
- ordres V2 : `docs/v2/rapport_v2.md` ;
- cahier : `docs/suivi_cahier.md`.

Statuts :
- **validé** : décidé par le propriétaire ;
- **appliqué** : en place et contrôlé par `build_contenu.py`, pas encore essayé par de vrais élèves ;
- **à tester** : choix de MADINA non démontré ;
- **en attente** : non fait.

## Vue d'ensemble
| Sujet | Où | Statut |
|---|---|---|
| Méthode du Dr V. Abdur Rahim, progression des quatre tomes (relevé des préfaces) | `docs/v4/architecture_pedagogique.md` §3 ; `docs/programme_54_semaines.md` | validé (programme) |
| Public : francophones débutants absolus, seuls, sans professeur | `VISION.md` ; adaptation : architecture pédagogique §3 | validé |
| Alphabet, prononciation, discrimination auditive, voyelles brèves et longues | séances A-001 à A-015 ; `app/content/fr/alphabet.json` ; « Son » ci-dessous | appliqué ; prononciation **à relire par un arabophone** |
| 3 exemples corrigés par notion (direct, variation, contraste) | « Format V4 » ci-dessous ; P01 | appliqué (26 séances, sauf R) |
| Exercices guidés, aides qui s'effacent, production autonome (« À vous de jouer »), corrections expliquées | « S'entraîner », « Correction », « Format V4 » | appliqué |
| Dialogues interactifs, inversion des rôles | B-005 (G2) ; `docs/v4/journal_decisions.md` | appliqué |
| Rappel actif, répétition espacée, maîtrise différée, difficultés indépendantes par compétence | `ARCHITECTURE.md` (moteur des cartes) ; P20 ; V27-V28 | appliqué ; durée réelle de rétention à tester |
| Albums, schémas de synthèse, trois niveaux de vocabulaire | « Format V4 » ; `DECISIONS.md` (12 décembre) ; `docs/v4/decouverte_alphabet.md` | appliqué |
| Validation linguistique et phonétique | `docs/v4/validation_linguistique.md` (696 pistes, aucune validée) | en attente |
| Références scientifiques | architecture pédagogique §5.1 (vérifiées dans OpenAlex) ; choix à tester §5.2 | à tester |
| Provenance et originalité | `AGENTS.md` (droit d'auteur) ; champ `releve`, marque ✎, « de moi » (`ARCHITECTURE.md`) | validé |

## Travail sans prise de parole

Décision du 14 décembre 2026, mise en œuvre dans MAD-010 (26 séances et écrans communs ; contrôle `PAROLE` dans `build_contenu.py`). Le modèle sonore vient de l'application. L'élève peut écouter plusieurs fois, distinguer deux sons, reconstruire une réponse ou écrire. Toute production demandée reste réalisable en silence. Aucun micro ni évaluation de la prononciation de l'élève. Les anciennes mentions techniques de `oral` décrivent le format historique.

## Structure d'une séance
- **Structure d'une séance (validée par l'utilisateur le 5 décembre 2026)**, 6 étapes, 30 min :
  1. Rappel (5 min) : cartes du jour, puis au moins 3 questions de mémoire : 2 sur la séance d'avant (`rappel` écrit dans la séance, ou repris par l'appli) et 1 sur une séance plus ancienne (`rappelAncien`, MAD-017) ;
  2. Objectif (1 min) : `objectif` = 1 à 4 « vous saurez… », puis la leçon tout de suite : **aucune question sur ce qui n'est pas encore expliqué** (MAD-017) ;
  3. Comprendre (8 min) : leçon en petits morceaux ; un bloc `{"t": "verif", "forme", "consigne", ...}` arrête la lecture jusqu'à la réponse (une vérification après chaque partie) ;
  4. S'entraîner (10 min) : exercices du plus guidé au plus autonome (deux choix → plusieurs choix → associer → compléter → remettre en ordre → écrire guidé → écrire seul ; ordre contrôlé, `GUIDAGE`) ; après une erreur : correction, un essai avec un coup de pouce, un essai sans aide, puis on avance ; environ 1 item sur 5 reprend une notion ancienne (badge « Notion déjà vue ») : items marqués `"ancien": true` dans la séance, complétés par l'appli avec des exercices des séances du même module déjà faites (P-03, `entrelacer` dans `logic.js` : au moins 1 sur 5, jamais en premier, comptés pour leur séance, jamais pour la validation de celle-ci) ;
  5. Retenir (2 min) : retrouver de mémoire en silence ou noter sur papier, puis `retenir` = 1 à 3 points « L'essentiel » ;
  6. Vérifier (4 min) : mini-quiz (80 %) puis bilan (« Vous savez maintenant », cartes ajoutées).
  - `regles` = cartes de règles `{"q", "r"}` (1 à 3), ajoutées aux cartes au bilan sans plafond (clé `<séance>#<n>`, liste dans `mots.json` → `regles`).
  - Les erreurs renvoient le mot en boîte 1 : il revient en priorité dans le Rappel suivant (tri des cartes dues : boîte la plus basse, puis la plus en retard). Une révision juste fait baisser le compteur d'erreurs ; à 0, le point sort de la liste.
  - Séance pilote de cette structure : B-001 (en attente de l'essai par l'utilisateur). Les autres séances restent en 4 étapes (Rappel, Comprendre, S'entraîner, Vérifier) jusqu'à leur mise à niveau.
  - Une lettre seule est admise dans toutes les séances (hors relevé, sans voyelle).
  - L'article devant une lettre solaire n'a pas de soukoun sur le ل, aussi après وَ, فَ, بِ, كَ (وَاللَّبَنُ) : le contrôle l'accepte.
  - `questions` = **5 questions fréquentes** `{"q", "r"}` par séance (demande du 5 décembre 2026), affichées en fin d'étape Comprendre ; la réponse se déplie sous la question (flèche). Les 20 séances les ont ; toute nouvelle séance doit les avoir.
- **Rédaction : explications classiques** (demande du 5 décembre 2026) : pas d'images ni de métaphores (« barque », « angle », « coupe »…). Décrire les lettres par leur corps, leurs points, leur place sur la ligne ; familles de lettres nommées « Corps de ب » etc.

## Format V4 (pilotes, puis généralisé le 12 décembre 2026)
- Appli : cinq espaces (Accueil, Alphabet, Séances, Révision, Profil ; MAD-013) ; séance en volets affichés Rappel, Leçon, Exemples corrigés (pilotes), Exercices, Synthèse, Quiz (clés internes inchangées, `exemples` ajoutée) ; aides « Je n'ai pas compris » (5 aides par notion), « Revoir la règle », « À vous de jouer » + phrase inédite (réussite avec indice = « aide ») ; schéma d'album à reconstruire avant la synthèse ; fiches de lettres (nom arabe, 7 positions puis tanwīn et chadda, 3 mots, contrastes, tracé en 5 temps) ; une phrase n'a pas de son (MAD-013).
- Champs de séance V4 (pilotes) : `exemples_corriges` (3 par notion : direct, variation, contraste ; raisonnement), `a_toi` (indice, rappel, correction, `inedite`), `aides` (partie, notion, simple, exemple, compare, erreur, prerequis), `album.schema`. Écrits par `work/v4/pilotes.py` (rejouable).
- Depuis MAD-001 : `a_toi.inedite` d'un pilote est une production (`libre`, `ecrire` avec `mode: vocalisation` et `pieges`, ou `ordre` avec `pieges` = fausses coupures), jamais un choix ; ni aide ni règle avant la réponse. `jours: 2` (B-005) coupe la séance après les exemples corrigés (corrections : `work/v4/mad001_corrections.py`).
- Exigences : 3 exemples corrigés par notion (direct, variation, contraste), « À vous de jouer » avec phrase inédite, une aide par partie, album avec schéma et 3 questions, un conseil « pour une question semblable » par compétence, chaque correction dit pourquoi.

## Guide de construction (6 décembre 2026)
Guide pour construire les séances suivantes (B-006 et après) :
- de 10 à 12 mots à apprendre, les autres dans `glossaire` ; pluriels et racines renseignés quand le relevé les donne ;
- nommer la fonction des mots dès T1 L3 : مُبْتَدَأ (sujet de la phrase nominale), خَبَر (attribut)… ;
- au moins un `tri`, un `erreur` et un `ecrire` par séance de grammaire ;
- en lecture : `rapide` sur le texte de la séance, questions, dictée (`libre` avec `audio`), relecture silencieuse guidée ;
- en expression : jeu de rôle écrit et `redaction` ;
- au quiz, au moins 2 questions de production (`ecrire`, `ordre`) ;
- les voyelles s'écrivent toujours en entier dans les fichiers : l'appli les retire selon le palier.
- **leçon concise et structurée** (demande du 6 décembre 2026) : 3 parties au plus ; chacune = une règle en 1 ou 2 phrases courtes, 2 ou 3 exemples, une vérification ; environ 600 signes de texte pour toute la leçon ; pas de digression (ce qui sera vu plus tard est seulement annoncé) ;
- **fiche d'album** (demande du 6 décembre 2026) : champ `album` = `{"titre", "dessin", "ar", "fr", "regle"}` ; un dessin sans être vivant (`app/dessins.js`, dessins originaux aux couleurs de la charte, une clé par dessin), un texte très court (30 mots au plus) qui reprend les mots et règles de la séance, **une phrase par ligne** (`\n`) et **une ligne vide entre deux groupes** (`\n\n`, par exemple une question et sa réponse), la traduction découpée en lignes de la même façon (vérifié par le contrôle), la règle en points courts (un par ligne), chaque mot touchable (sens tiré des mots et du glossaire de la séance : y ajouter les mots du texte qui manquent), traduction et règle repliées. Affichée en fin de leçon et dans l'onglet **Album** (`#/album`, `#/album/<id>`). Pilotes : A-002 (marché), B-001 (maison), B-006 (repas), en attente de l'avis de l'utilisateur avant les autres séances ;
- **questions pertinentes** (demande du 6 décembre 2026) : la réponse ne doit jamais se lire dans l'énoncé, la consigne ou l'indice ; distracteurs plausibles, de même forme que la réponse ; chaque question vérifie l'objectif de la séance. Sans voix arabe, les exercices d'écoute et les dictées montrent le son en lettres latines, jamais le mot arabe.

## Règles permanentes pour toute nouvelle séance (cahier du 6 décembre 2026, demande de l'utilisateur : « les garder à l'avenir »)
Elles s'ajoutent au guide ci-dessus, pour B-007 et toutes les suivantes, et pour toute séance réécrite. **`build_contenu.py` les applique à toutes les séances, par type** (ordres V2, lot 3 : `controler_profil`, profils `PROFILS`, exceptions justifiées `EXCEPTIONS` ; plus d'exemption par numéro) : 6 étapes (`objectif`, `retenir`), aucune question avant la leçon, exercices rangés du plus guidé au plus autonome, deux jours (`jours: 2`) si et seulement si la durée estimée dépasse 30 min, 5 questions fréquentes, 1 à 3 vérifications, une compétence sur chaque item, une compétence centrale et au plus deux `secondaires`, mesurée au quiz, quiz de 8 questions dont 2 de production, exercices exigés par type de cours ; séances B : rappel, réponse sans liste, tâche de transfert (`"transfert": true`). Preuve de refus : `python3 -I scripts/test_profils.py`. Une question peut porter une `variante` (autre question sur la même distinction, rejouée après une erreur).
- **Principe** : observer un exemple → appliquer avec aide → refaire sans aide → retrouver une variante plus tard (Rappel, Mes erreurs). Une compétence centrale par séance, deux secondaires au plus.
- **Ce qui est enseigné, montré ou évalué** : distinguer les trois. Un signe, un nombre ou une lettre pas encore vus peuvent être montrés avec aide, jamais notés.
- **Rappel** : deux notions anciennes et une difficulté personnelle.
- **Objectif** : une phrase observable ; il ne donne pas la réponse d'un exercice.
- **Exemples corrigés** : le premier de chaque notion (`direct`) est montré résolu, les suivants se cherchent d'abord (MAD-017).
- **Erreurs** : toujours signalées et corrigées, sans rouge vif ni reproche ; deux reprises au plus, jamais une boucle ; une difficulté n'est comptée qu'une fois.
- **Comprendre** : 3 parties au plus ; chacune = une règle courte, deux exemples contrastés (qui ne diffèrent que par le point enseigné), une vérification sur **un seul** point, de préférence sur un mot nouveau. La règle courte vient avant le vocabulaire ; les détails vont en note facultative ; ce qui viendra plus tard est seulement annoncé.
- **S'entraîner** : exemple résolu → réponse guidée → essai seul → transfert à un autre contexte.
  - Écriture : sens du tracé, copie, modèle caché, reconstruction (les tuiles mesurent le choix et l'ordre des lettres, pas la main).
  - Grammaire : deux formulations proches dont le sens diffère, une manipulation ciblée, puis une phrase personnelle (`tri`, `erreur`, `ecrire` exigés).
  - Lecture : première lecture sans traduction, idée principale, indice dans le texte, aide à la demande, relecture silencieuse avec vérification de compréhension (`rapide` et dictée `libre` + `audio` conservés).
  - Expression : écouter, préparer, assembler ou écrire, comparer à plusieurs formulations, changer un élément et recommencer (jeu de rôle écrit et `redaction` exigés).
- **Retenir** : retrouver mentalement ou noter de mémoire une règle ou une phrase avant d'ouvrir la synthèse.
- **Vérifier** : 8 questions, dont 2 de production ; la compétence centrale y est mesurée.
- **Correction** : chaque question déclare sa compétence (`comp`, sinon la centrale) et, pour une réponse écrite, son `mode` (`lettres`, `orthographe` : hamza, ة / ه, ى / ي ; `vocalisation` : signes exigés), ses `variantes` admises et ses `criteres` (expression ouverte : « À comparer », jamais une erreur automatique). Le corrigé dit ce qui est juste, montre la différence (par exemple quel point a été confondu), puis l'item revient sur une variante. Ne pas inventer d'obligation (formule d'adresse facultative, par exemple).
- **Son** : une écoute a toujours sa voie sans son (« Écoute à vérifier », hors score) ; la translittération ne remplace pas une écoute. Écoute et reconnaissance à l'œil = compétences séparées. Les indications de prononciation des sons proches sont des approximations, marquées « à relire » par un arabophone ; seuls les modèles de l'application sont à écouter. Depuis MAD-011, ces modèles sont des fichiers intégrés (une seule voix, jamais celle de l'appareil) : tout texte arabe ajouté à une séance doit recevoir son fichier (`scripts/sons.py inventaire` puis `fabriquer`), sinon `build_contenu.py` refuse la livraison ; un son absent ou illisible n'est jamais crédité.
- **Ton** : vouvoiement ; observation exacte plutôt qu'encouragement automatique (« Regardez la position du point ») ; jamais de conclusion « vous maîtrisez » sans bilan réel.
- **Album** (si la séance en a une) : 3 questions (globale, détail, réutilisation), écoute complète puis par phrase, traductions repliées.
- **Mots** : avant d'écrire, lister les mots déjà appris, ceux de la séance (12 au plus ; en séance B, 8 en carte au plus, les autres en découverte `"carte": false`) et ceux seulement expliqués en contexte (`glossaire`) ; tout exemple vient du relevé (sinon choisir un mot déjà attesté et le noter).
- **Après écriture** : `build_contenu.py`, `VERSION` de `sw.js`, tests, recette, essai complet ; mettre à jour `ETAT` dans `scripts/bilan_seances.py`.
