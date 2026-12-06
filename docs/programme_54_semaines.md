# Programme d'arabe : plan de référence

D'après le document Claude « Programme annuel d'arabe — 54 semaines » (PDF de 12 pages, fourni le 2 décembre 2026, non versionné).
Elle sert de référence pour ordonner les séances de l'application.

> **Réorganisé le 6 décembre 2026.** L'application n'enseigne que l'arabe (décision du 5 décembre 2026). Les cours de religion du document d'origine (fiqh, hadith, prophètes, tawhid : 115 séances) sont retirés. Le programme compte **270 séances de 30 min**, toutes de langue. Il remplace l'ancien plan de 395 séances.

## Le programme : 270 séances de langue

| Module | Château | Contenu | Séances | Semaines (5 j × 30 min) |
|---|---|---|---|---|
| A | sable | Alphabet et écriture | 15 | 1 à 3 |
| B | bois | Tome 1 : grammaire, lecture, expression | 55 | 4 à 14 |
| C | pierre | Tome 2 : grammaire, lecture, expression, orthographe | 80 | 16 à 31 |
| D | or | Tome 3 : grammaire, lecture, expression | 60 | 33 à 44 |
| E | lumière | Tome 4 (langue) | 40 | 46 à 53 |
| R | | Révisions et tests, une semaine à la fin de chaque tome | 20 | 15, 32, 45, 54 |
| | | **Total** | **270** | **54 semaines** |

- Les séances sont numérotées de 1 à 270 dans cet ordre ; le numéro `n` de chaque fichier de séance le suit (B-001 = séance 16).
- L'utilisateur règle ses minutes par jour, ses jours d'étude et sa date de départ. L'application calcule le calendrier ; un jour manqué décale la suite, rien n'est perdu.
- Piste facultative possible plus tard : **Écoute** (exercices audio du Tome 2, 10 séances), qui ne change pas cette numérotation.

## Durée du parcours selon le rythme

Calculée avec le calendrier de l'application (`planifier()` dans `app/logic.js`), en semaines :

| Minutes par jour | 3 jours | 4 jours | 5 jours | 6 jours | 7 jours |
|---|---|---|---|---|---|
| 15 min | 180 | 135 | 108 | 90 | 78 |
| 30 min | 90 | 68 | **54** | 45 | 39 |
| 45 min | 60 | 45 | 36 | 30 | 26 |
| 60 min | 45 | 34 | 27 | 23 | 20 |

Règles d'enchaînement :
- Les tomes se suivent dans l'ordre (1 à 4).
- Dans un tome, grammaire, lecture et expression avancent ensemble, chaque semaine.
- À la fin de chaque tome : une semaine de révision et un test.
- Les cartes de révision tournent en continu, avec un plafond de mots nouveaux par jour proportionnel au temps disponible.
- Le vocabulaire vit dans une banque unique, reliée aux séances.
- Chaque séance est un petit bloc de données indépendant et numéroté.

## Textes à thème religieux dans les cours de langue

Certains textes de lecture et d'expression des Tomes 2 et 3 parlent de religion. Ce sont des cours de langue : ils restent au programme, mais **on n'en garde que la langue** (mots, tournures, règles de grammaire). Pas d'explication religieuse, pas de texte recopié, pas de référence de verset.
- Tome 2, lecture : 1 (المسجد النبوي الشريف), 12 (دعاء السفر), 15 (رحلة إلى وادي بدر) ; expression 8 (في دار الهجرة).
- Tome 3, lecture : textes 1 (عاقبة الرياء), 3 (الجنة ونعيم أهلها), 4 (النار وعذاب أهلها), 5 (عاقبة الذنوب والمعاصي), 6 (حفظ اللسان), 7 (الذكر والدعاء), 8 (الشيخ محمد بن عبد الوهاب) ; expression 2 (أبو بكر الصديق), 6 (أسرة مسلمة).

## Séance type (30 min)

| Durée | Contenu |
|---|---|
| 5 min | Cartes de révision (ce qui est dû aujourd'hui) |
| 10 min | Contenu du jour |
| 10 min | Exercices avec corrigé expliqué |
| 5 min | Mini-quiz et bilan |

## Le programme semaine par semaine (5 j × 30 min)

### Phase A : alphabet et écriture (semaines 1 à 3)

Une leçon par séance, avec des cartes de lettres et une dictée de petits mots.

- **Sem. 1** : L1 gestes préparatoires · L2 voyelles longues et brèves · L3 ب ت ث · L4 ج ح خ · L5 د ذ
- **Sem. 2** : L6 ر ز · L7 س ش · L8 ص ض · L9 ط ظ · L10 ع غ
- **Sem. 3** : L11 ف ق · L12 ك ل · L13 م ن · L14 ه · L15-16 و ي (une seule séance) · bilan de l'alphabet

Le regroupement exact des lettres reste à confirmer à la construction.

### Phase B : tome 1 (semaines 4 à 14)

Semaine type :
- 3 séances de grammaire (2 leçons) ;
- 1 séance de lecture (1 unité de 2 leçons) ;
- 1 séance d'expression.

| Sem. | Grammaire | Lecture | Expression |
|---|---|---|---|
| 4 | L1-2 (ceci / cela, questions de base) | U1 (présentations, l'université) | 1 (التعارف) |
| 5 | L3-4 (article al-, lettres solaires et lunaires ; prépositions, « où ? ») | U2 | 2 |
| 6 | L5-6 (annexion ; féminin) | U3 | 3 |
| 7 | L7-8 (« cela » au féminin ; proche et lointain ; possession avec li-) | U4 | 4 |
| 8 | L9-10 (phrase nominale, adjectifs, pronoms ; pronom relatif) | U5 | 5 |
| 9 | L11-12 (pronoms suffixes, ʿinda ; salutations) | U6 | 6 (المستشفى) |
| 10 | L13-14 (pluriel masculin sain ; duel, pronoms pluriels) | U7 | 7 (unité d'activité et de révision) |
| 11 | L15-16 (ayy ; pluriel brisé) | U8 | 8 |
| 12 | L17-18 (pluriel des non-humains ; duel et kam) | U9 | 9 (في مكتب البريد) |
| 13 | L19-20 (nombres 3 à 10) | U10 | 10 (في المكتبة) |
| 14 | L21-23 (textes, couleurs, diptotes, dialogue final) | U11 | bilan d'expression |

**Sem. 15 : révision et test du tome 1.**
1. Grammaire L1-12 (cartes et quiz).
2. Grammaire L13-23.
3. Lecture et écriture.
4. Expression.
5. Test du tome 1 (score et points faibles).

### Phase C : tome 2 (semaines 16 à 31)

Semaine type :
- 3 séances de grammaire (2 leçons) ;
- 1 séance de lecture (1 leçon sur 16) ;
- 1 séance d'expression ou d'orthographe, en alternance.

| Sem. | Grammaire | Lecture | Expression / orthographe |
|---|---|---|---|
| 16 | L1-2 | 1 (المسجد النبوي الشريف) | Expression 1 (lettre à son père) |
| 17 | L3-4 | 2 (رسالة إلى أبي) | Orthographe 1 (علامات الترقيم) |
| 18 | L5-6 | 3 | Expression 2 (كيف نقضي وقتنا؟) |
| 19 | L7-8 | 4 (أبو بكر الرازي) | Orthographe 2 |
| 20 | L9-10 | 5 | Expression 3 |
| 21 | L11-12 | 6 | Orthographe 3 |
| 22 | L13-14 | 7 | Expression 4 |
| 23 | L15-16 | 8 | Orthographe 4 (التاء المربوطة) |
| 24 | L17-18 | 9 | Expression 5 (دراسي) |
| 25 | L19-20 | 10 | Orthographe 5 (همزة الوصل) |
| 26 | L21-22 | 11 | Expression 6 |
| 27 | L23-24 | 12 (دعاء السفر) | Orthographe 6 (همزة القطع) |
| 28 | L25-26 | 13 | Expression 7 (الصداقة) |
| 29 | L27-28 | 14 | Orthographe 7 |
| 30 | L29-30 | 15 (رحلة إلى وادي بدر) | Expression 8 (في دار الهجرة) |
| 31 | L31 et consolidation | 16 | Orthographe 8 |

**Sem. 32 : révision et test du tome 2.**
1. Grammaire L1-15.
2. Grammaire L16-31.
3. Lecture et orthographe.
4. Expression 9 (في حديقة الحيوانات) et quiz.
5. Test du tome 2.

### Phase D : tome 3 (semaines 33 à 44)

Semaine type :
- 3 séances de grammaire (1 à 2 leçons) ;
- 1 séance de lecture (8 textes sur 12 séances) ;
- 1 séance d'expression (11 thèmes et un bilan).

| Sem. | Grammaire | Lecture | Expression |
|---|---|---|---|
| 33 | L1 | Texte 1 (عاقبة الرياء) | 1 (عطلة الصيف) |
| 34 | L2-3 | Texte 1 (suite et exercices) | 2 (أبو بكر الصديق) |
| 35 | L4 | Texte 2 | 3 (هدية النجاح) |
| 36 | L5-6 | Texte 3 (الجنة ونعيم أهلها) | 4 |
| 37 | L7-8 | Texte 3 (suite) | 5 (يوم من أيام الربيع) |
| 38 | L9 | Texte 4 (النار وعذاب أهلها) | 6 (أسرة مسلمة) |
| 39 | L10-11 | Texte 5 (عاقبة الذنوب والمعاصي) | 7 (رسالة إلى مدير الجامعة) |
| 40 | L12 | Texte 6 (حفظ اللسان) | 8 |
| 41 | L13-14 | Texte 6 (suite) | 9 (مساعدة المحتاج) |
| 42 | L15 | Texte 7 (الذكر والدعاء) | 10 |
| 43 | L16 | Texte 8 (الشيخ محمد بن عبد الوهاب) | 11 |
| 44 | L17 | Texte 8 (suite) | bilan d'expression |

**Sem. 45 : révision et test du tome 3.**
1. Grammaire L1-9.
2. Grammaire L10-17.
3. Lecture.
4. Expression.
5. Test du tome 3.

### Phase E : tome 4 (semaines 46 à 53)

Le tome 4 compte 17 leçons, 2 annexes et des exercices généraux. Cette répartition est à ajuster d'après les fiches.

| Sem. | Contenu |
|---|---|
| 46 | L1-2 |
| 47 | L3-4 |
| 48 | L5-7 |
| 49 | L8-9 |
| 50 | L10-11 |
| 51 | L12-14 |
| 52 | L15-17 |
| 53 | Annexe 1 (أبنية مصادر الفعل الثلاثي المجرد) · Annexe 2 (أوزان جمع التكسير) · exercices généraux (3 séances) |

**Sem. 54 : révision générale et examen final.**
- Séances 1 à 4 : révision des tomes 1, 2, 3 puis 4 (cartes et quiz ciblés sur les points faibles).
- Séance 5 : examen final.

## Grammaire T2 (31 leçons) et T3 (17 leçons) : thèmes

Les titres détaillés figurent dans les fiches `inventaire/t2_gram_*.json` et `inventaire/t3_gram_*.json` (champ `notions`). Les fiches font foi.

## Décisions de conception notées dans le programme

- **Audio** : voix de synthèse de l'appareil seulement ; sa qualité est à tester tôt.
- **Langue** : le français d'abord, les autres ensuite ; le contenu est séparé par langue.
- **Motivation** : progression et série de jours, sans points ni classements.
- **Style** : classique, sobre et officiel ; contenu 100 % original.
- **Exercices oraux** : certains exercices n'ont aucune phrase imprimée (le professeur les lit). L'application fournit ses propres phrases.
