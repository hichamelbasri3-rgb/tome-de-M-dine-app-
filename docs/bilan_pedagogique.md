# Bilan pédagogique de MADINA (6 décembre 2026)

Relecture par trois professeurs d'arabe (vocabulaire ; grammaire ; lecture et arabe classique) des 25 séances construites et du relevé des 4 tomes. Rien n'a encore été modifié : chaque point attend l'accord de l'utilisateur.

Repère : « vérifié » = point contrôlé dans les fichiers après la relecture.

## 1. Ce qui est bon

- Les voyelles sont complètes, chaque mot renvoie au livre, et aucune faute de terminaison n'a été trouvée.
- L'ordre des notions suit le livre ; les règles de grammaire sont justes dans l'ensemble.
- L'alphabet est bien construit : familles de formes, sons proches opposés (س/ص, د/ض, ت/ط, خ/غ), écoute, dictée, tracé au doigt.
- La séance pilote B-001 (6 étapes) est un bon modèle : schémas mot à mot, vérification après chaque partie, carte mentale, exercices du plus facile au plus difficile.
- La méthode de révision est solide : 4 notes, erreur renvoyée en boîte 1, écran « Mes erreurs », frein en cas de retard.
- Les dialogues de B-004 et B-005 sont naturels et utiles.

## 2. Erreurs à corriger

| # | Où | Problème | Correction proposée | État |
|---|---|---|---|---|
| 1 | B-001 (texte, `retenir`, carte de règle 3, question 5) | Le tanwin est présenté comme LA marque de l'indéfini. Faux pour مُحَمَّدٌ (défini avec tanwin) et pour les noms sans tanwin (diptotes) | « Sur un nom commun, le tanwin montre en général qu'il est indéfini ; ـٌ = -u + n » ; une seule orthographe « tanwin » | corrigé (6 déc.) |
| 2 | B-001 | « Le sens vient de l'ordre des mots » : approximatif | « Un mot défini (هَٰذَا) suivi d'un nom indéfini forme une phrase » ; prépare هَٰذَا الْكِتَابُ (« ce livre ») | corrigé (6 déc.) |
| 3 | A-004, `alphabet.json` (lettre خ) | خ décrit comme « un r raclé » ; c'est غ qui ressemble au r français | « Son rauque et soufflé, comme la jota espagnole ou le ch de "Bach" ; ce n'est pas un r » | corrigé (6 déc.) |
| 4 | A-008, `alphabet.json` | Trois descriptions différentes des lettres emphatiques (ص ض ط ظ) : « abaissée et reculée », « arrière relevé », « creusée » | Une seule formule : « pointe de la langue comme pour س, arrière de la langue relevé et reculé » | corrigé (6 déc.) |
| 5 | A-001 | « 28 lettres », mais 29 fiches dans l'alphabet | « 28 lettres, plus la hamza » | corrigé (6 déc.) |
| 6 | B-005 | آسِيَا : le livre imprime آسْيا ; voyelle changée sans la marque ✎ | Ajouter la marque ✎ (ou garder la forme imprimée) | corrigé (6 déc.) |
| 7 | B-004, B-005 | Catégories incohérentes : أَيْنَ « particule » mais مَا, مَنْ « interrogatif » ; مِنْ « particule » mais فِي « préposition » ; nom propre classé « nom » | Une catégorie par sorte de mot | corrigé (6 déc.) |
| 8 | B-004, B-005 | Mots non traduits : أَدْرُسُ, اللُّغَةُ, فِي, إِنْجِلْتِرَا | Ajouter la traduction | corrigé (6 déc.) |
| 9 | B-002 | Image de l'enseignant pour « Est-ce un étudiant ? » : ambiguë ; un item du quiz n'a que 2 choix | Changer l'image ; 3 choix au moins | corrigé (6 déc.) |
| 10 | A-001, A-003 | Signes utilisés avant d'être expliqués (tanwin, chadda, ة, hamza) | Ajouter « signe expliqué à la séance X » | corrigé (6 déc.) |
| 11 | B-004 | Le texte suit de près le thème et les tournures du livre | Vérifier sur la page ; sinon changer d'angle (première journée d'un étudiant français) | corrigé (6 déc.) |

Nuance : A-013 donne أَنَا (anā) avec un a long. C'est bien l'écriture ; dans une phrase, on prononce « ana ». Une note suffit.

## 3. Ce qui manque dans les séances construites

- **B-002 et B-003 n'ont ni `retenir` ni cartes de règles** (vérifié) : rien pour « Cela », pour أَ ni pour مَنْ.
- **Trop de mots nouveaux** : de 14 à 23 par séance, pour un plafond de 10 cartes nouvelles par séance. Les mots entrent en cartes des semaines après leur leçon.
- **Mauvais choix de cartes** : des noms de villes (Tokyo, Delhi, Ankara) sont en cartes, alors que des mots utiles de la même leçon n'y sont pas : مَا اسْمُكَ؟، اسْمِي، غُرْفَةٌ، لُغَةٌ، صَعْبٌ، سَهْلٌ، جَمِيلٌ، قَرِيبٌ.
- **Formules exclues des cartes** : كَيْفَ حَالُكَ؟ et مَرْحَبًا بِكَ.
- **Lecture** : chaque phrase s'affiche avec la translittération et la traduction juste dessous (vérifié : `blocPhrase()` dans `app.js`). L'élève lit le français ; le vrai/faux devient trop facile.
- **Quiz** : seulement de la reconnaissance, aucune question où l'on produit soi-même.
- **Fonction des mots** jamais nommée (mubtada', khabar), alors que le livre ne les nomme qu'au Tome 3.
- **Oral** : « lisez à voix haute » sans outil pour s'écouter ; aucune écoute longue.
- **Réponse libre et dictée** : « Juste / À revoir » sans comparaison avec le modèle.
- **Écriture à la main** : pas de feuille modèle à imprimer.

## 4. Les tomes sur l'échelle européenne (CECRL)

| Partie | Lecture et expression | Grammaire | Vocabulaire |
|---|---|---|---|
| Module A | avant A1 (déchiffrer) | — | — |
| Tome 1 | A1 | A1 → A2 | A1, une partie de A2 |
| Tome 2 | A2 | A2 → B1 | A2 → B1 |
| Tome 3 | A2+ → B1 | B1 | B1 |
| Tome 4 | B1 | B1+ → B2 | peu de mots nouveaux |

**Conclusion commune des trois professeurs : les quatre tomes mènent à un B1 solide, pas au B2.** Il manque pour B2 :

- **Vocabulaire.** Il faudrait environ 5 000 mots courants. Le relevé compte 11 568 formes, mais seulement 3 000 à 3 500 mots de base environ (chaque forme et chaque pluriel y sont comptés à part). Les livres n'ont pas le vocabulaire de société, d'actualité et de travail, ni les mots de liaison (لِذَٰلِكَ، بَيْنَمَا، رُبَّمَا).
- **Grammaire.** Absents des livres :
  - les verbes faibles aux formes dérivées et au passif ;
  - le verbe hamzé ;
  - les noms à finale faible ;
  - لَا qui nie toute l'espèce ;
  - les appositions ;
  - la phrase complexe.
- **Lecture.**
  - Textes sans voyelles, textes longs (800 mots et plus), lecture rapide.
  - Compréhension fine : sous-entendu, intention, mots de liaison.
  - Résumé, rédaction longue, écoute d'un discours suivi.

Le C1 demande des textes authentiques, que la règle du contenu original exclut de l'application : il faudrait une liste de lectures conseillées, à faire hors de l'appli.

### Un problème dans les cartes (à confirmer)

La règle des mots « essentiels » (vus dans au moins 2 leçons) compte les formes exactes. Selon le professeur de vocabulaire, elle ne donnerait presque plus de cartes après le Tome 2 : environ 1 200 au Tome 1, 1 080 au Tome 2, 300 au Tome 3 et 15 au Tome 4. Ces chiffres sont à recompter avant toute décision.

## 5. Méthode d'enseignement proposée

Une seule démarche pour toutes les leçons :

1. **La règle** en 2 ou 3 phrases, avec le terme arabe.
2. **2 ou 3 exemples découpés mot à mot**, avec la fonction de chaque mot dès le Tome 1 (« mubtada' : marfu' »).
3. **Une vérification** après chaque partie (déjà fait).
4. **Pratique guidée** : reconnaître → transformer → compléter.
5. **Production** : traduire ou écrire soi-même, avec une correction automatique quand c'est possible, sinon un modèle et une grille.
6. **Cartes** : mots, règles, tableaux.

**Lecture : passer peu à peu au texte sans voyelles.** Les fichiers restent entièrement vocalisés et le contrôle ne change pas ; seul l'affichage retire les signes, par paliers :

| Palier | Affichage | Exemple |
|---|---|---|
| Module A et Tome 1 | tout vocalisé | الْبَيْتُ كَبِيرٌ وَنَظِيفٌ |
| Tome 2 | sans les signes prévisibles | البَيتُ كَبيرٌ ونَظيفٌ |
| Tome 3 | voyelles finales seulement | البيتُ كبيرٌ ونظيفٌ |
| Tome 4 | sans signes ; toucher un mot montre ses voyelles | البيت كبير ونظيف |

**Cette idée touche la décision « voyelles toujours affichées » : c'est à l'utilisateur de trancher.**

**Cartes de vocabulaire :**

- une carte par mot de base (singulier indéfini), et non une carte par forme ;
- au dos : le pluriel, et pour un verbe le passé, le présent et le nom d'action (masdar) ;
- la racine, avec un écran « famille de mots » ;
- 8 à 12 mots choisis à la main par leçon, avec un repère « indispensable » qui passe avant la règle automatique ;
- pas de noms de villes en cartes ; les pays seulement s'ils servent aux adjectifs de nationalité ;
- une phrase d'exemple originale par carte.

**Tableaux de référence** (Lexique → « Grammaire ») :

- les pronoms ;
- les démonstratifs et les relatifs ;
- le passé et le présent aux 14 personnes ;
- les trois modes du présent ;
- les signes des cas ;
- les formes I à X ;
- les nombres.

## 6. Exercices proposés (tous corrigés dans l'appli, sans IA ni connexion)

**Vocabulaire**

- **Intrus de racine** : lequel n'est pas de د ر س ? مَدْرَسَةٌ، مُدَرِّسٌ، يَدْرُسُ، مَدِينَةٌ.
- **Relier** un singulier à son pluriel : وَلَدٌ ↔ أَوْلَادٌ، بَلَدٌ ↔ بِلَادٌ.
- **Contraires** : صَعْبٌ ↔ سَهْلٌ.
- **Ranger par thème** : personnes, animaux, objets.
- **Adjectif de nationalité** : الْهِنْدُ → هِنْدِيٌّ.
- **Dictée d'un mot** : on écrit مِفْتَاحٌ avec les lettres à toucher.

**Grammaire**

- **Voyelle finale à choisir** : فِي الْبَيْت_ → ـِ. C'est le plus utile. La saisie actuelle compare sans voyelles et ne peut donc pas contrôler le cas : il faut proposer des fins de mots vocalisées à choisir.
- **Fonction à choisir** : dans الْبَيْتُ كَبِيرٌ, كَبِيرٌ est le khabar.
- **Transformation** : هَٰذَا قَلَمٌ → mettre au loin → ذَٰلِكَ قَلَمٌ ; هُوَ طَالِبٌ → هِيَ طَالِبَةٌ.
- **Accord** : هَٰذِهِ سَاعَةٌ ___ → جَدِيدَةٌ.
- **Erreur à trouver et à corriger** : الْكِتَابٌ → الْكِتَابُ (l'article et le tanwin ne vont pas ensemble).
- **Conjugaison** : ذَهَبَ au féminin → ذَهَبَتْ.
- **Phrase à remettre en ordre**, étendue à l'annexion : بَابُ الْبَيْتِ.

**Lecture, écoute et expression**

- **Lecture guidée** : l'arabe seul, le sens d'un mot en le touchant, la traduction montrée seulement après les questions.
- **Dictée corrigée** : la voix dit أَنَا طَالِبٌ جَدِيدٌ ; l'appli compare sans voyelles et colore les lettres fausses.
- **Traduire vers l'arabe** : « La porte est ouverte » → الْبَابُ مَفْتُوحٌ, d'abord avec des mots à toucher, ensuite au clavier.
- **Traduire vers le français** : choisir la bonne traduction.
- **S'enregistrer et se comparer** : écouter, répéter en s'enregistrant, puis réécouter les deux. Cela marche sans connexion.
- **Jeu de rôle** : la voix demande مِنْ أَيْنَ أَنْتَ؟ ; on répond en s'enregistrant, puis on écoute le modèle.
- **Rédaction guidée** (« Présentez-vous en 4 phrases ») :
  - des débuts de phrases à compléter : اسْمِي… / أَنَا مِنْ… ;
  - des contrôles automatiques simples : les mots attendus sont-ils là, combien de phrases ;
  - une grille que l'on coche soi-même ;
  - puis le modèle de réponse.
- **Résumé** : choisir le titre ou le meilleur résumé, puis en écrire une phrase.
- **Lecture rapide** : un texte déjà lu, chronométré, suivi de 3 vrai/faux.
- **Feuille d'écriture à imprimer** : lettres en pointillés, faite avec l'outil PDF des certificats.

## 7. Recommandations classées

### Indispensable

1. Corriger les erreurs 1 à 8 du tableau.
2. Ajouter `retenir` et cartes de règles à B-002 et B-003.
3. En lecture, montrer l'arabe seul d'abord ; la translittération et la traduction s'ouvrent à la demande.
4. Limiter à 10-12 mots nouveaux par séance, choisis à la main (repère « indispensable », pas de villes en cartes).
5. Une carte par mot de base, avec le pluriel et le masdar au dos ; recompter les mots essentiels.
6. Exercice « voyelle finale à choisir » et nom de la fonction des mots dès le Tome 1.
7. Dictée et traduction vers l'arabe corrigées automatiquement (comparaison sans voyelles).
8. S'enregistrer et se réécouter.
9. Tableaux de référence (pronoms, conjugaisons, cas).

### Utile

- 2 questions de production dans chaque quiz (déjà prévu au lot 2).
- Exercices de transformation, d'erreur à corriger, de racine, de contraires, de pluriels.
- Rédaction guidée avec grille, jeu de rôle, réécriture.
- Racine et famille de mots ; une phrase originale par carte.
- Feuilles d'écriture à imprimer.
- Erreurs 9 à 11.

### Plus tard

- Lecture rapide chronométrée, résumés, textes longs originaux pour les Tomes 3 et 4.
- Piste « Écoute » du Tome 2.
- Un module « vers le B2 » après le Tome 4 : grammaire et mots courants hors livres.
- Liste de lectures authentiques conseillées pour le C1, hors de l'appli.

## 8. Décisions qui reviennent à l'utilisateur

1. **Objectif de niveau.** Les livres mènent à B1. Pour viser B2, il faudrait :
   - accepter une annexe de mots courants **hors livres**, clairement marqués (la règle « une entrée = un mot imprimé dans le livre » serait assouplie pour cette annexe seulement) ;
   - ajouter un module de grammaire complémentaire.
2. **Voyelles.** Garder « voyelles toujours affichées » partout, ou retirer les voyelles par paliers à partir du Tome 2, avec les voyelles toujours disponibles en touchant le mot.
3. **Ordre des travaux.** Corriger d'abord les séances construites, puis mettre en place les nouvelles sortes d'exercices, avant de construire B-006 et la suite.

## 9. Ce qui a été fait (6 décembre 2026)

Réponses de l'utilisateur :
1. **B2** : approuvé ;
2. **voyelles par paliers** : approuvé, à partir du Tome 2 ; les fichiers restent complets, et toucher un mot fait réapparaître ses voyelles ;
3. **exercices proposés** : approuvés.

Tout ce qui suit est fait :

- **Erreurs 1 à 11** : corrigées (tableau du § 2).
  - B-004 est réécrite sur un autre angle : la première journée de Muhammad, venu de France, et de Hasan, venu d'Inde.
  - B-005 est complétée par un dialogue sur la langue.
- **Indispensable** :
  1. Les erreurs sont corrigées.
  2. B-002 et B-003 ont « L'essentiel » et des cartes de règles.
  3. En lecture, l'arabe s'affiche seul, et la traduction est repliée. Chaque mot touché donne son sens.
  4. Chaque séance a au plus 12 mots à apprendre ; les autres sont dans un glossaire sans carte, et les villes ne sont pas en cartes.
  5. Une carte correspond à un mot de base, avec au dos le pluriel, le masdar et la racine. Les cartes « pluriel de… ? » et « masdar de… ? » viennent dès la boîte 3.
  6. Il y a un exercice de voyelle finale, et le tableau des cas.
  7. La dictée et la traduction vers l'arabe sont comparées lettre par lettre, sans les voyelles.
  8. On peut s'enregistrer et se réécouter.
  9. Huit tableaux de grammaire sont en place.
- **Utile** :
  - Chaque quiz a 2 questions de production, `ecrire` et `ordre`.
  - De nouveaux exercices sont en place : transformation (`ecrire`), erreur à corriger (`erreur`), rangement (`tri`), contraires et pluriels.
  - Il y a une rédaction guidée avec grille (`redaction`) et un jeu de rôle (`oral`).
  - Les familles de mots par racine et les feuilles d'écriture en PDF sont en place.
- **Plus tard, fait dès maintenant** :
  - la lecture chronométrée (`rapide`) ;
  - le module F « Vers le B2 », prévu dans `docs/programme_54_semaines.md` avec 108 mots courants hors livres (`app/content/fr/hors_livre.json`) ;
  - la liste de lectures pour le C1 (`docs/lectures_conseillees.md`).
- **Reste à faire** :
  - construire les 30 séances du module F, une fois les Tomes 1 à 4 construits ;
  - la piste « Écoute » du Tome 2.

