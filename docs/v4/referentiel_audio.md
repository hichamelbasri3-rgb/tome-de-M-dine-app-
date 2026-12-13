# Référentiel audio (ordres V4, lot 5E)

Fichier produit par `python3 -I work/v4/referentiel_audio.py` : ne pas l'éditer à la main.

## État
- L'application lit l'arabe avec **la voix de synthèse de l'appareil** (choix de l'utilisateur, comme Anki) : aucun enregistrement humain n'existe encore.
- Statut de chaque piste : **provisoire** (synthèse vocale) quand une voix arabe est installée, **manquante** sinon. Aucune n'est **validée** : la validation demande l'écoute d'un arabophone.
- Sans son : chaque écoute a une activité visuelle (translittération signalée « approchée », mot écrit) et la règle V25 s'applique : l'écoute est « à vérifier », hors score, la carte ne bouge pas.
- Voix à enregistrer : une voix d'homme claire est préférée (ordres V4), débit naturel puis lent ; les syllabes et lettres isolées demandent une vérification humaine avant usage.
- Variantes à prévoir aux rangs 7 et 8 : forme à la pause (sans désinence) et forme liée (avec désinence) ; écoute mot par mot puis phrase entière.

## Ordre d'enregistrement

| Rang | Contenu | Pistes |
|---|---|---|
| 1 | noms des lettres | 29 |
| 2 | voyelles brèves | 81 |
| 3 | voyelles longues | 81 |
| 4 | soukoun en contexte | 81 |
| 5 | tanwīn et chadda | 108 |
| 6 | paires de sons proches, durée et gémination | 12 |
| 7 | mots des leçons au format V4 (lent et naturel) | 108 |
| 8 | phrases (exemples corrigés, albums), par mot puis par phrase | 196 |

Total : 696 pistes, toutes au statut « provisoire » (synthèse) ou « manquante » (sans voix arabe).

## Rang 1 : noms des lettres

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `L01.nom` | أَلِفٌ | alifun | fiche de la lettre ا : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L02.nom` | بَاءٌ | bāʾun | fiche de la lettre ب : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L03.nom` | تَاءٌ | tāʾun | fiche de la lettre ت : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L04.nom` | ثَاءٌ | thāʾun | fiche de la lettre ث : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L05.nom` | جِيمٌ | jīmun | fiche de la lettre ج : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L06.nom` | حَاءٌ | ḥāʾun | fiche de la lettre ح : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L07.nom` | خَاءٌ | khāʾun | fiche de la lettre خ : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L08.nom` | دَالٌ | dālun | fiche de la lettre د : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L09.nom` | ذَالٌ | dhālun | fiche de la lettre ذ : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L10.nom` | رَاءٌ | rāʾun | fiche de la lettre ر : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L11.nom` | زَايٌ | zāyun | fiche de la lettre ز : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L12.nom` | سِينٌ | sīnun | fiche de la lettre س : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L13.nom` | شِينٌ | shīnun | fiche de la lettre ش : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L14.nom` | صَادٌ | ṣādun | fiche de la lettre ص : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L15.nom` | ضَادٌ | ḍādun | fiche de la lettre ض : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L16.nom` | طَاءٌ | ṭāʾun | fiche de la lettre ط : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L17.nom` | ظَاءٌ | ẓāʾun | fiche de la lettre ظ : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L18.nom` | عَيْنٌ | ʿaynun | fiche de la lettre ع : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L19.nom` | غَيْنٌ | ghaynun | fiche de la lettre غ : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L20.nom` | فَاءٌ | fāʾun | fiche de la lettre ف : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L21.nom` | قَافٌ | qāfun | fiche de la lettre ق : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L22.nom` | كَافٌ | kāfun | fiche de la lettre ك : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L23.nom` | لَامٌ | lāmun | fiche de la lettre ل : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L24.nom` | مِيمٌ | mīmun | fiche de la lettre م : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L25.nom` | نُونٌ | nūnun | fiche de la lettre ن : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L26.nom` | هَاءٌ | hāʾun | fiche de la lettre ه : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L27.nom` | وَاوٌ | wāwun | fiche de la lettre و : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L28.nom` | يَاءٌ | yāʾun | fiche de la lettre ي : le nom | nom de la lettre, métalangue (J10) | provisoire |
| `L29.nom` | هَمْزَةٌ | hamzatun | fiche de la lettre ء : le nom | nom de la lettre, métalangue (J10) | provisoire |

## Rang 2 : voyelles brèves

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `L02.a` | بَ | ba | fiche ب : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L02.u` | بُ | bu | fiche ب : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L02.i` | بِ | bi | fiche ب : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L03.a` | تَ | ta | fiche ت : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L03.u` | تُ | tu | fiche ت : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L03.i` | تِ | ti | fiche ت : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L04.a` | ثَ | tha | fiche ث : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L04.u` | ثُ | thu | fiche ث : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L04.i` | ثِ | thi | fiche ث : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L05.a` | جَ | ja | fiche ج : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L05.u` | جُ | ju | fiche ج : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L05.i` | جِ | ji | fiche ج : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L06.a` | حَ | ḥa | fiche ح : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L06.u` | حُ | ḥu | fiche ح : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L06.i` | حِ | ḥi | fiche ح : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L07.a` | خَ | kha | fiche خ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L07.u` | خُ | khu | fiche خ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L07.i` | خِ | khi | fiche خ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L08.a` | دَ | da | fiche د : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L08.u` | دُ | du | fiche د : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L08.i` | دِ | di | fiche د : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L09.a` | ذَ | dha | fiche ذ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L09.u` | ذُ | dhu | fiche ذ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L09.i` | ذِ | dhi | fiche ذ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L10.a` | رَ | ra | fiche ر : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L10.u` | رُ | ru | fiche ر : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L10.i` | رِ | ri | fiche ر : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L11.a` | زَ | za | fiche ز : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L11.u` | زُ | zu | fiche ز : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L11.i` | زِ | zi | fiche ز : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L12.a` | سَ | sa | fiche س : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L12.u` | سُ | su | fiche س : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L12.i` | سِ | si | fiche س : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L13.a` | شَ | sha | fiche ش : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L13.u` | شُ | shu | fiche ش : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L13.i` | شِ | shi | fiche ش : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L14.a` | صَ | ṣa | fiche ص : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L14.u` | صُ | ṣu | fiche ص : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L14.i` | صِ | ṣi | fiche ص : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L15.a` | ضَ | ḍa | fiche ض : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L15.u` | ضُ | ḍu | fiche ض : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L15.i` | ضِ | ḍi | fiche ض : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L16.a` | طَ | ṭa | fiche ط : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L16.u` | طُ | ṭu | fiche ط : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L16.i` | طِ | ṭi | fiche ط : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L17.a` | ظَ | ẓa | fiche ظ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L17.u` | ظُ | ẓu | fiche ظ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L17.i` | ظِ | ẓi | fiche ظ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L18.a` | عَ | ʿa | fiche ع : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L18.u` | عُ | ʿu | fiche ع : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L18.i` | عِ | ʿi | fiche ع : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L19.a` | غَ | gha | fiche غ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L19.u` | غُ | ghu | fiche غ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L19.i` | غِ | ghi | fiche غ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L20.a` | فَ | fa | fiche ف : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L20.u` | فُ | fu | fiche ف : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L20.i` | فِ | fi | fiche ف : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L21.a` | قَ | qa | fiche ق : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L21.u` | قُ | qu | fiche ق : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L21.i` | قِ | qi | fiche ق : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L22.a` | كَ | ka | fiche ك : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L22.u` | كُ | ku | fiche ك : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L22.i` | كِ | ki | fiche ك : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L23.a` | لَ | la | fiche ل : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L23.u` | لُ | lu | fiche ل : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L23.i` | لِ | li | fiche ل : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L24.a` | مَ | ma | fiche م : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L24.u` | مُ | mu | fiche م : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L24.i` | مِ | mi | fiche م : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L25.a` | نَ | na | fiche ن : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L25.u` | نُ | nu | fiche ن : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L25.i` | نِ | ni | fiche ن : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L26.a` | هَ | ha | fiche ه : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L26.u` | هُ | hu | fiche ه : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L26.i` | هِ | hi | fiche ه : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L27.a` | وَ | wa | fiche و : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L27.u` | وُ | wu | fiche و : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L27.i` | وِ | wi | fiche و : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L28.a` | يَ | ya | fiche ي : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L28.u` | يُ | yu | fiche ي : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |
| `L28.i` | يِ | yi | fiche ي : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | provisoire |

## Rang 3 : voyelles longues

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `L02.aa` | بَا | bā | fiche ب : voyelle longue | syllabe d'entraînement | provisoire |
| `L02.uu` | بُو | bū | fiche ب : voyelle longue | syllabe d'entraînement | provisoire |
| `L02.ii` | بِي | bī | fiche ب : voyelle longue | syllabe d'entraînement | provisoire |
| `L03.aa` | تَا | tā | fiche ت : voyelle longue | syllabe d'entraînement | provisoire |
| `L03.uu` | تُو | tū | fiche ت : voyelle longue | syllabe d'entraînement | provisoire |
| `L03.ii` | تِي | tī | fiche ت : voyelle longue | syllabe d'entraînement | provisoire |
| `L04.aa` | ثَا | thā | fiche ث : voyelle longue | syllabe d'entraînement | provisoire |
| `L04.uu` | ثُو | thū | fiche ث : voyelle longue | syllabe d'entraînement | provisoire |
| `L04.ii` | ثِي | thī | fiche ث : voyelle longue | syllabe d'entraînement | provisoire |
| `L05.aa` | جَا | jā | fiche ج : voyelle longue | syllabe d'entraînement | provisoire |
| `L05.uu` | جُو | jū | fiche ج : voyelle longue | syllabe d'entraînement | provisoire |
| `L05.ii` | جِي | jī | fiche ج : voyelle longue | syllabe d'entraînement | provisoire |
| `L06.aa` | حَا | ḥā | fiche ح : voyelle longue | syllabe d'entraînement | provisoire |
| `L06.uu` | حُو | ḥū | fiche ح : voyelle longue | syllabe d'entraînement | provisoire |
| `L06.ii` | حِي | ḥī | fiche ح : voyelle longue | syllabe d'entraînement | provisoire |
| `L07.aa` | خَا | khā | fiche خ : voyelle longue | syllabe d'entraînement | provisoire |
| `L07.uu` | خُو | khū | fiche خ : voyelle longue | syllabe d'entraînement | provisoire |
| `L07.ii` | خِي | khī | fiche خ : voyelle longue | syllabe d'entraînement | provisoire |
| `L08.aa` | دَا | dā | fiche د : voyelle longue | syllabe d'entraînement | provisoire |
| `L08.uu` | دُو | dū | fiche د : voyelle longue | syllabe d'entraînement | provisoire |
| `L08.ii` | دِي | dī | fiche د : voyelle longue | syllabe d'entraînement | provisoire |
| `L09.aa` | ذَا | dhā | fiche ذ : voyelle longue | syllabe d'entraînement | provisoire |
| `L09.uu` | ذُو | dhū | fiche ذ : voyelle longue | syllabe d'entraînement | provisoire |
| `L09.ii` | ذِي | dhī | fiche ذ : voyelle longue | syllabe d'entraînement | provisoire |
| `L10.aa` | رَا | rā | fiche ر : voyelle longue | syllabe d'entraînement | provisoire |
| `L10.uu` | رُو | rū | fiche ر : voyelle longue | syllabe d'entraînement | provisoire |
| `L10.ii` | رِي | rī | fiche ر : voyelle longue | syllabe d'entraînement | provisoire |
| `L11.aa` | زَا | zā | fiche ز : voyelle longue | syllabe d'entraînement | provisoire |
| `L11.uu` | زُو | zū | fiche ز : voyelle longue | syllabe d'entraînement | provisoire |
| `L11.ii` | زِي | zī | fiche ز : voyelle longue | syllabe d'entraînement | provisoire |
| `L12.aa` | سَا | sā | fiche س : voyelle longue | syllabe d'entraînement | provisoire |
| `L12.uu` | سُو | sū | fiche س : voyelle longue | syllabe d'entraînement | provisoire |
| `L12.ii` | سِي | sī | fiche س : voyelle longue | syllabe d'entraînement | provisoire |
| `L13.aa` | شَا | shā | fiche ش : voyelle longue | syllabe d'entraînement | provisoire |
| `L13.uu` | شُو | shū | fiche ش : voyelle longue | syllabe d'entraînement | provisoire |
| `L13.ii` | شِي | shī | fiche ش : voyelle longue | syllabe d'entraînement | provisoire |
| `L14.aa` | صَا | ṣā | fiche ص : voyelle longue | syllabe d'entraînement | provisoire |
| `L14.uu` | صُو | ṣū | fiche ص : voyelle longue | syllabe d'entraînement | provisoire |
| `L14.ii` | صِي | ṣī | fiche ص : voyelle longue | syllabe d'entraînement | provisoire |
| `L15.aa` | ضَا | ḍā | fiche ض : voyelle longue | syllabe d'entraînement | provisoire |
| `L15.uu` | ضُو | ḍū | fiche ض : voyelle longue | syllabe d'entraînement | provisoire |
| `L15.ii` | ضِي | ḍī | fiche ض : voyelle longue | syllabe d'entraînement | provisoire |
| `L16.aa` | طَا | ṭā | fiche ط : voyelle longue | syllabe d'entraînement | provisoire |
| `L16.uu` | طُو | ṭū | fiche ط : voyelle longue | syllabe d'entraînement | provisoire |
| `L16.ii` | طِي | ṭī | fiche ط : voyelle longue | syllabe d'entraînement | provisoire |
| `L17.aa` | ظَا | ẓā | fiche ظ : voyelle longue | syllabe d'entraînement | provisoire |
| `L17.uu` | ظُو | ẓū | fiche ظ : voyelle longue | syllabe d'entraînement | provisoire |
| `L17.ii` | ظِي | ẓī | fiche ظ : voyelle longue | syllabe d'entraînement | provisoire |
| `L18.aa` | عَا | ʿā | fiche ع : voyelle longue | syllabe d'entraînement | provisoire |
| `L18.uu` | عُو | ʿū | fiche ع : voyelle longue | syllabe d'entraînement | provisoire |
| `L18.ii` | عِي | ʿī | fiche ع : voyelle longue | syllabe d'entraînement | provisoire |
| `L19.aa` | غَا | ghā | fiche غ : voyelle longue | syllabe d'entraînement | provisoire |
| `L19.uu` | غُو | ghū | fiche غ : voyelle longue | syllabe d'entraînement | provisoire |
| `L19.ii` | غِي | ghī | fiche غ : voyelle longue | syllabe d'entraînement | provisoire |
| `L20.aa` | فَا | fā | fiche ف : voyelle longue | syllabe d'entraînement | provisoire |
| `L20.uu` | فُو | fū | fiche ف : voyelle longue | syllabe d'entraînement | provisoire |
| `L20.ii` | فِي | fī | fiche ف : voyelle longue | syllabe d'entraînement | provisoire |
| `L21.aa` | قَا | qā | fiche ق : voyelle longue | syllabe d'entraînement | provisoire |
| `L21.uu` | قُو | qū | fiche ق : voyelle longue | syllabe d'entraînement | provisoire |
| `L21.ii` | قِي | qī | fiche ق : voyelle longue | syllabe d'entraînement | provisoire |
| `L22.aa` | كَا | kā | fiche ك : voyelle longue | syllabe d'entraînement | provisoire |
| `L22.uu` | كُو | kū | fiche ك : voyelle longue | syllabe d'entraînement | provisoire |
| `L22.ii` | كِي | kī | fiche ك : voyelle longue | syllabe d'entraînement | provisoire |
| `L23.aa` | لَا | lā | fiche ل : voyelle longue | syllabe d'entraînement | provisoire |
| `L23.uu` | لُو | lū | fiche ل : voyelle longue | syllabe d'entraînement | provisoire |
| `L23.ii` | لِي | lī | fiche ل : voyelle longue | syllabe d'entraînement | provisoire |
| `L24.aa` | مَا | mā | fiche م : voyelle longue | syllabe d'entraînement | provisoire |
| `L24.uu` | مُو | mū | fiche م : voyelle longue | syllabe d'entraînement | provisoire |
| `L24.ii` | مِي | mī | fiche م : voyelle longue | syllabe d'entraînement | provisoire |
| `L25.aa` | نَا | nā | fiche ن : voyelle longue | syllabe d'entraînement | provisoire |
| `L25.uu` | نُو | nū | fiche ن : voyelle longue | syllabe d'entraînement | provisoire |
| `L25.ii` | نِي | nī | fiche ن : voyelle longue | syllabe d'entraînement | provisoire |
| `L26.aa` | هَا | hā | fiche ه : voyelle longue | syllabe d'entraînement | provisoire |
| `L26.uu` | هُو | hū | fiche ه : voyelle longue | syllabe d'entraînement | provisoire |
| `L26.ii` | هِي | hī | fiche ه : voyelle longue | syllabe d'entraînement | provisoire |
| `L27.aa` | وَا | wā | fiche و : voyelle longue | syllabe d'entraînement | provisoire |
| `L27.uu` | وُو | wū | fiche و : voyelle longue | syllabe d'entraînement | provisoire |
| `L27.ii` | وِي | wī | fiche و : voyelle longue | syllabe d'entraînement | provisoire |
| `L28.aa` | يَا | yā | fiche ي : voyelle longue | syllabe d'entraînement | provisoire |
| `L28.uu` | يُو | yū | fiche ي : voyelle longue | syllabe d'entraînement | provisoire |
| `L28.ii` | يِي | yī | fiche ي : voyelle longue | syllabe d'entraînement | provisoire |

## Rang 4 : soukoun en contexte

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `L02.ska` | أَبْ | ab | fiche ب : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L02.sku` | أُبْ | ub | fiche ب : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L02.ski` | إِبْ | ib | fiche ب : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L03.ska` | أَتْ | at | fiche ت : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L03.sku` | أُتْ | ut | fiche ت : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L03.ski` | إِتْ | it | fiche ت : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L04.ska` | أَثْ | ath | fiche ث : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L04.sku` | أُثْ | uth | fiche ث : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L04.ski` | إِثْ | ith | fiche ث : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L05.ska` | أَجْ | aj | fiche ج : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L05.sku` | أُجْ | uj | fiche ج : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L05.ski` | إِجْ | ij | fiche ج : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L06.ska` | أَحْ | aḥ | fiche ح : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L06.sku` | أُحْ | uḥ | fiche ح : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L06.ski` | إِحْ | iḥ | fiche ح : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L07.ska` | أَخْ | akh | fiche خ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L07.sku` | أُخْ | ukh | fiche خ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L07.ski` | إِخْ | ikh | fiche خ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L08.ska` | أَدْ | ad | fiche د : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L08.sku` | أُدْ | ud | fiche د : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L08.ski` | إِدْ | id | fiche د : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L09.ska` | أَذْ | adh | fiche ذ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L09.sku` | أُذْ | udh | fiche ذ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L09.ski` | إِذْ | idh | fiche ذ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L10.ska` | أَرْ | ar | fiche ر : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L10.sku` | أُرْ | ur | fiche ر : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L10.ski` | إِرْ | ir | fiche ر : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L11.ska` | أَزْ | az | fiche ز : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L11.sku` | أُزْ | uz | fiche ز : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L11.ski` | إِزْ | iz | fiche ز : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L12.ska` | أَسْ | as | fiche س : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L12.sku` | أُسْ | us | fiche س : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L12.ski` | إِسْ | is | fiche س : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L13.ska` | أَشْ | ash | fiche ش : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L13.sku` | أُشْ | ush | fiche ش : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L13.ski` | إِشْ | ish | fiche ش : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L14.ska` | أَصْ | aṣ | fiche ص : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L14.sku` | أُصْ | uṣ | fiche ص : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L14.ski` | إِصْ | iṣ | fiche ص : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L15.ska` | أَضْ | aḍ | fiche ض : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L15.sku` | أُضْ | uḍ | fiche ض : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L15.ski` | إِضْ | iḍ | fiche ض : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L16.ska` | أَطْ | aṭ | fiche ط : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L16.sku` | أُطْ | uṭ | fiche ط : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L16.ski` | إِطْ | iṭ | fiche ط : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L17.ska` | أَظْ | aẓ | fiche ظ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L17.sku` | أُظْ | uẓ | fiche ظ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L17.ski` | إِظْ | iẓ | fiche ظ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L18.ska` | أَعْ | aʿ | fiche ع : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L18.sku` | أُعْ | uʿ | fiche ع : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L18.ski` | إِعْ | iʿ | fiche ع : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L19.ska` | أَغْ | agh | fiche غ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L19.sku` | أُغْ | ugh | fiche غ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L19.ski` | إِغْ | igh | fiche غ : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L20.ska` | أَفْ | af | fiche ف : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L20.sku` | أُفْ | uf | fiche ف : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L20.ski` | إِفْ | if | fiche ف : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L21.ska` | أَقْ | aq | fiche ق : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L21.sku` | أُقْ | uq | fiche ق : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L21.ski` | إِقْ | iq | fiche ق : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L22.ska` | أَكْ | ak | fiche ك : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L22.sku` | أُكْ | uk | fiche ك : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L22.ski` | إِكْ | ik | fiche ك : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L23.ska` | أَلْ | al | fiche ل : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L23.sku` | أُلْ | ul | fiche ل : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L23.ski` | إِلْ | il | fiche ل : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L24.ska` | أَمْ | am | fiche م : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L24.sku` | أُمْ | um | fiche م : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L24.ski` | إِمْ | im | fiche م : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L25.ska` | أَنْ | an | fiche ن : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L25.sku` | أُنْ | un | fiche ن : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L25.ski` | إِنْ | in | fiche ن : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L26.ska` | أَهْ | ah | fiche ه : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L26.sku` | أُهْ | uh | fiche ه : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L26.ski` | إِهْ | ih | fiche ه : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L27.ska` | أَوْ | aw | fiche و : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L27.sku` | أُوْ | uw | fiche و : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L27.ski` | إِوْ | iw | fiche و : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L28.ska` | أَيْ | ay | fiche ي : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L28.sku` | أُيْ | uy | fiche ي : soukoun après une voyelle | syllabe d'entraînement | provisoire |
| `L28.ski` | إِيْ | iy | fiche ي : soukoun après une voyelle | syllabe d'entraînement | provisoire |

## Rang 5 : tanwīn et chadda

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `L02.twun` | بٌ | bun | fiche ب : tanwīn | syllabe d'entraînement | provisoire |
| `L02.twan` | بًا | ban | fiche ب : tanwīn | syllabe d'entraînement | provisoire |
| `L02.twin` | بٍ | bin | fiche ب : tanwīn | syllabe d'entraînement | provisoire |
| `L02.ch` | أَبَّ | abba | fiche ب : chadda | syllabe d'entraînement | provisoire |
| `L03.twun` | تٌ | tun | fiche ت : tanwīn | syllabe d'entraînement | provisoire |
| `L03.twan` | تًا | tan | fiche ت : tanwīn | syllabe d'entraînement | provisoire |
| `L03.twin` | تٍ | tin | fiche ت : tanwīn | syllabe d'entraînement | provisoire |
| `L03.ch` | أَتَّ | atta | fiche ت : chadda | syllabe d'entraînement | provisoire |
| `L04.twun` | ثٌ | thun | fiche ث : tanwīn | syllabe d'entraînement | provisoire |
| `L04.twan` | ثًا | than | fiche ث : tanwīn | syllabe d'entraînement | provisoire |
| `L04.twin` | ثٍ | thin | fiche ث : tanwīn | syllabe d'entraînement | provisoire |
| `L04.ch` | أَثَّ | aththa | fiche ث : chadda | syllabe d'entraînement | provisoire |
| `L05.twun` | جٌ | jun | fiche ج : tanwīn | syllabe d'entraînement | provisoire |
| `L05.twan` | جًا | jan | fiche ج : tanwīn | syllabe d'entraînement | provisoire |
| `L05.twin` | جٍ | jin | fiche ج : tanwīn | syllabe d'entraînement | provisoire |
| `L05.ch` | أَجَّ | ajja | fiche ج : chadda | syllabe d'entraînement | provisoire |
| `L06.twun` | حٌ | ḥun | fiche ح : tanwīn | syllabe d'entraînement | provisoire |
| `L06.twan` | حًا | ḥan | fiche ح : tanwīn | syllabe d'entraînement | provisoire |
| `L06.twin` | حٍ | ḥin | fiche ح : tanwīn | syllabe d'entraînement | provisoire |
| `L06.ch` | أَحَّ | aḥḥa | fiche ح : chadda | syllabe d'entraînement | provisoire |
| `L07.twun` | خٌ | khun | fiche خ : tanwīn | syllabe d'entraînement | provisoire |
| `L07.twan` | خًا | khan | fiche خ : tanwīn | syllabe d'entraînement | provisoire |
| `L07.twin` | خٍ | khin | fiche خ : tanwīn | syllabe d'entraînement | provisoire |
| `L07.ch` | أَخَّ | akhkha | fiche خ : chadda | syllabe d'entraînement | provisoire |
| `L08.twun` | دٌ | dun | fiche د : tanwīn | syllabe d'entraînement | provisoire |
| `L08.twan` | دًا | dan | fiche د : tanwīn | syllabe d'entraînement | provisoire |
| `L08.twin` | دٍ | din | fiche د : tanwīn | syllabe d'entraînement | provisoire |
| `L08.ch` | أَدَّ | adda | fiche د : chadda | syllabe d'entraînement | provisoire |
| `L09.twun` | ذٌ | dhun | fiche ذ : tanwīn | syllabe d'entraînement | provisoire |
| `L09.twan` | ذًا | dhan | fiche ذ : tanwīn | syllabe d'entraînement | provisoire |
| `L09.twin` | ذٍ | dhin | fiche ذ : tanwīn | syllabe d'entraînement | provisoire |
| `L09.ch` | أَذَّ | adhdha | fiche ذ : chadda | syllabe d'entraînement | provisoire |
| `L10.twun` | رٌ | run | fiche ر : tanwīn | syllabe d'entraînement | provisoire |
| `L10.twan` | رًا | ran | fiche ر : tanwīn | syllabe d'entraînement | provisoire |
| `L10.twin` | رٍ | rin | fiche ر : tanwīn | syllabe d'entraînement | provisoire |
| `L10.ch` | أَرَّ | arra | fiche ر : chadda | syllabe d'entraînement | provisoire |
| `L11.twun` | زٌ | zun | fiche ز : tanwīn | syllabe d'entraînement | provisoire |
| `L11.twan` | زًا | zan | fiche ز : tanwīn | syllabe d'entraînement | provisoire |
| `L11.twin` | زٍ | zin | fiche ز : tanwīn | syllabe d'entraînement | provisoire |
| `L11.ch` | أَزَّ | azza | fiche ز : chadda | syllabe d'entraînement | provisoire |
| `L12.twun` | سٌ | sun | fiche س : tanwīn | syllabe d'entraînement | provisoire |
| `L12.twan` | سًا | san | fiche س : tanwīn | syllabe d'entraînement | provisoire |
| `L12.twin` | سٍ | sin | fiche س : tanwīn | syllabe d'entraînement | provisoire |
| `L12.ch` | أَسَّ | assa | fiche س : chadda | syllabe d'entraînement | provisoire |
| `L13.twun` | شٌ | shun | fiche ش : tanwīn | syllabe d'entraînement | provisoire |
| `L13.twan` | شًا | shan | fiche ش : tanwīn | syllabe d'entraînement | provisoire |
| `L13.twin` | شٍ | shin | fiche ش : tanwīn | syllabe d'entraînement | provisoire |
| `L13.ch` | أَشَّ | ashsha | fiche ش : chadda | syllabe d'entraînement | provisoire |
| `L14.twun` | صٌ | ṣun | fiche ص : tanwīn | syllabe d'entraînement | provisoire |
| `L14.twan` | صًا | ṣan | fiche ص : tanwīn | syllabe d'entraînement | provisoire |
| `L14.twin` | صٍ | ṣin | fiche ص : tanwīn | syllabe d'entraînement | provisoire |
| `L14.ch` | أَصَّ | aṣṣa | fiche ص : chadda | syllabe d'entraînement | provisoire |
| `L15.twun` | ضٌ | ḍun | fiche ض : tanwīn | syllabe d'entraînement | provisoire |
| `L15.twan` | ضًا | ḍan | fiche ض : tanwīn | syllabe d'entraînement | provisoire |
| `L15.twin` | ضٍ | ḍin | fiche ض : tanwīn | syllabe d'entraînement | provisoire |
| `L15.ch` | أَضَّ | aḍḍa | fiche ض : chadda | syllabe d'entraînement | provisoire |
| `L16.twun` | طٌ | ṭun | fiche ط : tanwīn | syllabe d'entraînement | provisoire |
| `L16.twan` | طًا | ṭan | fiche ط : tanwīn | syllabe d'entraînement | provisoire |
| `L16.twin` | طٍ | ṭin | fiche ط : tanwīn | syllabe d'entraînement | provisoire |
| `L16.ch` | أَطَّ | aṭṭa | fiche ط : chadda | syllabe d'entraînement | provisoire |
| `L17.twun` | ظٌ | ẓun | fiche ظ : tanwīn | syllabe d'entraînement | provisoire |
| `L17.twan` | ظًا | ẓan | fiche ظ : tanwīn | syllabe d'entraînement | provisoire |
| `L17.twin` | ظٍ | ẓin | fiche ظ : tanwīn | syllabe d'entraînement | provisoire |
| `L17.ch` | أَظَّ | aẓẓa | fiche ظ : chadda | syllabe d'entraînement | provisoire |
| `L18.twun` | عٌ | ʿun | fiche ع : tanwīn | syllabe d'entraînement | provisoire |
| `L18.twan` | عًا | ʿan | fiche ع : tanwīn | syllabe d'entraînement | provisoire |
| `L18.twin` | عٍ | ʿin | fiche ع : tanwīn | syllabe d'entraînement | provisoire |
| `L18.ch` | أَعَّ | aʿʿa | fiche ع : chadda | syllabe d'entraînement | provisoire |
| `L19.twun` | غٌ | ghun | fiche غ : tanwīn | syllabe d'entraînement | provisoire |
| `L19.twan` | غًا | ghan | fiche غ : tanwīn | syllabe d'entraînement | provisoire |
| `L19.twin` | غٍ | ghin | fiche غ : tanwīn | syllabe d'entraînement | provisoire |
| `L19.ch` | أَغَّ | aghgha | fiche غ : chadda | syllabe d'entraînement | provisoire |
| `L20.twun` | فٌ | fun | fiche ف : tanwīn | syllabe d'entraînement | provisoire |
| `L20.twan` | فًا | fan | fiche ف : tanwīn | syllabe d'entraînement | provisoire |
| `L20.twin` | فٍ | fin | fiche ف : tanwīn | syllabe d'entraînement | provisoire |
| `L20.ch` | أَفَّ | affa | fiche ف : chadda | syllabe d'entraînement | provisoire |
| `L21.twun` | قٌ | qun | fiche ق : tanwīn | syllabe d'entraînement | provisoire |
| `L21.twan` | قًا | qan | fiche ق : tanwīn | syllabe d'entraînement | provisoire |
| `L21.twin` | قٍ | qin | fiche ق : tanwīn | syllabe d'entraînement | provisoire |
| `L21.ch` | أَقَّ | aqqa | fiche ق : chadda | syllabe d'entraînement | provisoire |
| `L22.twun` | كٌ | kun | fiche ك : tanwīn | syllabe d'entraînement | provisoire |
| `L22.twan` | كًا | kan | fiche ك : tanwīn | syllabe d'entraînement | provisoire |
| `L22.twin` | كٍ | kin | fiche ك : tanwīn | syllabe d'entraînement | provisoire |
| `L22.ch` | أَكَّ | akka | fiche ك : chadda | syllabe d'entraînement | provisoire |
| `L23.twun` | لٌ | lun | fiche ل : tanwīn | syllabe d'entraînement | provisoire |
| `L23.twan` | لًا | lan | fiche ل : tanwīn | syllabe d'entraînement | provisoire |
| `L23.twin` | لٍ | lin | fiche ل : tanwīn | syllabe d'entraînement | provisoire |
| `L23.ch` | أَلَّ | alla | fiche ل : chadda | syllabe d'entraînement | provisoire |
| `L24.twun` | مٌ | mun | fiche م : tanwīn | syllabe d'entraînement | provisoire |
| `L24.twan` | مًا | man | fiche م : tanwīn | syllabe d'entraînement | provisoire |
| `L24.twin` | مٍ | min | fiche م : tanwīn | syllabe d'entraînement | provisoire |
| `L24.ch` | أَمَّ | amma | fiche م : chadda | syllabe d'entraînement | provisoire |
| `L25.twun` | نٌ | nun | fiche ن : tanwīn | syllabe d'entraînement | provisoire |
| `L25.twan` | نًا | nan | fiche ن : tanwīn | syllabe d'entraînement | provisoire |
| `L25.twin` | نٍ | nin | fiche ن : tanwīn | syllabe d'entraînement | provisoire |
| `L25.ch` | أَنَّ | anna | fiche ن : chadda | syllabe d'entraînement | provisoire |
| `L26.twun` | هٌ | hun | fiche ه : tanwīn | syllabe d'entraînement | provisoire |
| `L26.twan` | هًا | han | fiche ه : tanwīn | syllabe d'entraînement | provisoire |
| `L26.twin` | هٍ | hin | fiche ه : tanwīn | syllabe d'entraînement | provisoire |
| `L26.ch` | أَهَّ | ahha | fiche ه : chadda | syllabe d'entraînement | provisoire |
| `L27.twun` | وٌ | wun | fiche و : tanwīn | syllabe d'entraînement | provisoire |
| `L27.twan` | وًا | wan | fiche و : tanwīn | syllabe d'entraînement | provisoire |
| `L27.twin` | وٍ | win | fiche و : tanwīn | syllabe d'entraînement | provisoire |
| `L27.ch` | أَوَّ | awwa | fiche و : chadda | syllabe d'entraînement | provisoire |
| `L28.twun` | يٌ | yun | fiche ي : tanwīn | syllabe d'entraînement | provisoire |
| `L28.twan` | يًا | yan | fiche ي : tanwīn | syllabe d'entraînement | provisoire |
| `L28.twin` | يٍ | yin | fiche ي : tanwīn | syllabe d'entraînement | provisoire |
| `L28.ch` | أَيَّ | ayya | fiche ي : chadda | syllabe d'entraînement | provisoire |

## Rang 6 : paires de sons proches, durée et gémination

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `C.ع-ء` | عَ / أَ | ʿa / a | contraste de sons proches (fiches ع et ء) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.ك-ق` | كَ / قَ | ka / qa | contraste de sons proches (fiches ك et ق) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.خ-ح` | خَ / حَ | kha / ḥa | contraste de sons proches (fiches خ et ح) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.ح-ه` | حَ / هَ | ḥa / ha | contraste de sons proches (fiches ح et ه) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.ذ-ظ` | ذَ / ظَ | dha / ẓa | contraste de sons proches (fiches ذ et ظ) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.د-ض` | دَ / ضَ | da / ḍa | contraste de sons proches (fiches د et ض) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.ت-ط` | تَ / طَ | ta / ṭa | contraste de sons proches (fiches ت et ط) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.س-ص` | سَ / صَ | sa / ṣa | contraste de sons proches (fiches س et ص) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.ذ-ز` | ذَ / زَ | dha / za | contraste de sons proches (fiches ذ et ز) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.ث-س` | ثَ / سَ | tha / sa | contraste de sons proches (fiches ث et س) | ordres V4, 5E ; livre audio T2 (paires) | provisoire |
| `C.duree` | بَ / بَا | ba / bā | durée : brève et longue | ordres V4, 5E | provisoire |
| `C.chadda` | أَبَ / أَبَّ | aba / abba | gémination : sans et avec chadda | ordres V4, 5E | provisoire |

## Rang 7 : mots des leçons au format V4 (lent et naturel)

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `A-002.m.1` | ا | nom : alif ; allonge le a : بَا = bā | A-002 : mot de la leçon (alif : allonge le son a → ā) | relevé (mot imprimé) | provisoire |
| `A-002.m.2` | و | nom : wāw | A-002 : mot de la leçon (wāw : allonge le son u → ū (se lit aussi w)) | relevé (mot imprimé) | provisoire |
| `A-002.m.3` | ي | nom : yā' | A-002 : mot de la leçon (yā' : allonge le son i → ī (se lit aussi y)) | relevé (mot imprimé) | provisoire |
| `A-003.m.4` | ب | nom : bā' | A-003 : mot de la leçon (bā' : le son b (un point dessous)) | relevé (mot imprimé) | provisoire |
| `A-003.m.5` | ت | nom : tā' | A-003 : mot de la leçon (tā' : le son t (deux points dessus)) | relevé (mot imprimé) | provisoire |
| `A-003.m.6` | ث | nom : thā' | A-003 : mot de la leçon (thā' : la pointe de la langue posée légèrement entre les dents, l'air passe sans que la gorge vibre (trois points dessus)) | relevé (mot imprimé) | provisoire |
| `A-003.m.7` | وَاحِدٌ | wāḥidun | A-003 : mot de la leçon (un (١)) | relevé (mot imprimé) | provisoire |
| `A-003.m.8` | اثْنَانِ | ithnāni | A-003 : mot de la leçon (deux (٢)) | relevé (mot imprimé) | provisoire |
| `A-003.m.9` | ثَلَاثَةٌ | thalāthatun | A-003 : mot de la leçon (trois (٣)) | relevé (mot imprimé) | provisoire |
| `A-003.m.10` | أَرْبَعَةٌ | arbaʿatun | A-003 : mot de la leçon (quatre (٤)) | relevé (mot imprimé) | provisoire |
| `A-003.m.11` | خَمْسَةٌ | khamsatun | A-003 : mot de la leçon (cinq (٥)) | relevé (mot imprimé) | provisoire |
| `A-003.m.12` | سِتَّةٌ | sittatun | A-003 : mot de la leçon (six (٦)) | relevé (mot imprimé) | provisoire |
| `A-004.m.13` | ج | nom : jīm | A-004 : mot de la leçon (jīm : le son dj de « djinn » (un point à l'intérieur)) | relevé (mot imprimé) | provisoire |
| `A-004.m.14` | ح | nom : ḥā' | A-004 : mot de la leçon (ḥā' : un h soufflé du fond de la gorge, comme pour embuer une vitre (pas de point)) | relevé (mot imprimé) | provisoire |
| `A-004.m.15` | خ | nom : khā' | A-004 : mot de la leçon (khā' : son rauque et soufflé, l'air frotte au fond du palais ; ce n'est pas un r (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-005.m.16` | د | nom : dāl | A-005 : mot de la leçon (dāl : le son d (ne s'attache pas à la suivante)) | relevé (mot imprimé) | provisoire |
| `A-005.m.17` | ذ | nom : dhāl | A-005 : mot de la leçon (dhāl : la même position que ث, mais la gorge vibre (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-006.m.18` | ر | nom : rā' | A-006 : mot de la leçon (rā' : un r roulé du bout de la langue (ne s'attache pas à la suivante)) | relevé (mot imprimé) | provisoire |
| `A-006.m.19` | ز | nom : zāy | A-006 : mot de la leçon (zāy : le son z (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-007.m.20` | س | nom : sīn | A-007 : mot de la leçon (sīn : le son s) | relevé (mot imprimé) | provisoire |
| `A-007.m.21` | ش | nom : shīn | A-007 : mot de la leçon (shīn : le son ch de « chat » (trois points dessus)) | relevé (mot imprimé) | provisoire |
| `A-007.m.22` | سَبْعَةٌ | sabʿatun | A-007 : mot de la leçon (sept (٧)) | relevé (mot imprimé) | provisoire |
| `A-007.m.23` | ثَمَانِيَةٌ | thamāniyatun | A-007 : mot de la leçon (huit (٨)) | relevé (mot imprimé) | provisoire |
| `A-007.m.24` | تِسْعَةٌ | tisʿatun | A-007 : mot de la leçon (neuf (٩)) | relevé (mot imprimé) | provisoire |
| `A-007.m.25` | عَشَرَةٌ | ʿasharatun | A-007 : mot de la leçon (dix (١٠)) | relevé (mot imprimé) | provisoire |
| `A-008.m.26` | ص | nom : ṣād | A-008 : mot de la leçon (ṣād : un s « épais », arrière de la langue relevé et reculé, son grave (pas de point)) | relevé (mot imprimé) | provisoire |
| `A-008.m.27` | ض | nom : ḍād | A-008 : mot de la leçon (ḍād : un d « épais » (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-009.m.28` | ط | nom : ṭā' | A-009 : mot de la leçon (ṭā' : un t « épais », langue contre le palais (pas de point)) | relevé (mot imprimé) | provisoire |
| `A-009.m.29` | ظ | nom : ẓā' | A-009 : mot de la leçon (ẓā' : un dh « épais », langue entre les dents (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-010.m.30` | ع | nom : ʿayn | A-010 : mot de la leçon (ʿayn : son du fond de la gorge, gorge serrée (pas de point)) | relevé (mot imprimé) | provisoire |
| `A-010.m.31` | غ | nom : ghayn | A-010 : mot de la leçon (ghayn : un r grasseyé, comme le r parisien (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-011.m.32` | ف | nom : fā' | A-011 : mot de la leçon (fā' : le son f (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-011.m.33` | ق | nom : qāf | A-011 : mot de la leçon (qāf : un k prononcé tout au fond de la gorge (deux points dessus)) | relevé (mot imprimé) | provisoire |
| `A-012.m.34` | ك | nom : kāf | A-012 : mot de la leçon (kāf : le son k ordinaire) | relevé (mot imprimé) | provisoire |
| `A-012.m.35` | ل | nom : lām | A-012 : mot de la leçon (lām : le son l) | relevé (mot imprimé) | provisoire |
| `A-013.m.36` | م | nom : mīm | A-013 : mot de la leçon (mīm : le son m) | relevé (mot imprimé) | provisoire |
| `A-013.m.37` | ن | nom : nūn | A-013 : mot de la leçon (nūn : le son n (un point dessus)) | relevé (mot imprimé) | provisoire |
| `A-013.m.38` | ى |  | A-013 : mot de la leçon (alif maqṣūra : un ā en fin de mot, écrit comme un yā' sans points) | relevé (mot imprimé) | provisoire |
| `A-014.m.39` | ه | nom : hā' | A-014 : mot de la leçon (hā' : un h léger que l'on entend : un simple souffle expiré) | relevé (mot imprimé) | provisoire |
| `A-014.m.40` | ء | nom : hamza | A-014 : mot de la leçon (hamza : un petit coup de glotte, comme l'arrêt dans « oh ! oh ! ») | relevé (mot imprimé) | provisoire |
| `A-015.m.41` | ة | h | A-015 : mot de la leçon (tā' marbūṭa : fin de mot, souvent féminine ; se lit t (h à la pause)) | relevé (mot imprimé) | provisoire |
| `B-001.m.42` | هَٰذَا | hādhā | B-001 : mot de la leçon (ceci, ce (proche)) | relevé (mot imprimé) | provisoire |
| `B-001.m.43` | مَا | mā | B-001 : mot de la leçon (que ?, qu'est-ce que ? (pour une chose)) | relevé (mot imprimé) | provisoire |
| `B-001.m.44` | بَيْتٌ | baytun | B-001 : mot de la leçon (une maison) | relevé (mot imprimé) | provisoire |
| `B-001.m.45` | مَسْجِدٌ | masjidun | B-001 : mot de la leçon (une mosquée) | relevé (mot imprimé) | provisoire |
| `B-001.m.46` | بَابٌ | bābun | B-001 : mot de la leçon (une porte) | relevé (mot imprimé) | provisoire |
| `B-001.m.47` | كِتَابٌ | kitābun | B-001 : mot de la leçon (un livre) | relevé (mot imprimé) | provisoire |
| `B-001.m.48` | قَلَمٌ | qalamun | B-001 : mot de la leçon (un stylo, un crayon) | relevé (mot imprimé) | provisoire |
| `B-001.m.49` | مِفْتَاحٌ | miftāḥun | B-001 : mot de la leçon (une clé) | relevé (mot imprimé) | provisoire |
| `B-001.m.50` | مَكْتَبٌ | maktabun | B-001 : mot de la leçon (un bureau (le meuble, et aussi la pièce)) | relevé (mot imprimé) | provisoire |
| `B-001.m.51` | سَرِيرٌ | sarīrun | B-001 : mot de la leçon (un lit) | relevé (mot imprimé) | provisoire |
| `B-001.m.52` | كُرْسِيٌّ | kursiyyun | B-001 : mot de la leçon (une chaise) | relevé (mot imprimé) | provisoire |
| `B-001.m.53` | قَمِيصٌ | qamīṣun | B-001 : mot de la leçon (une chemise) | relevé (mot imprimé) | provisoire |
| `B-002.m.54` | نَعَمْ | naʿam | B-002 : mot de la leçon (oui) | relevé (mot imprimé) | provisoire |
| `B-002.m.55` | لَا | lā | B-002 : mot de la leçon (non) | relevé (mot imprimé) | provisoire |
| `B-002.m.56` | مَنْ | man | B-002 : mot de la leçon (qui ? (pour une personne)) | relevé (mot imprimé) | provisoire |
| `B-002.m.57` | رَجُلٌ | rajulun | B-002 : mot de la leçon (un homme) | relevé (mot imprimé) | provisoire |
| `B-002.m.58` | وَلَدٌ | waladun | B-002 : mot de la leçon (un garçon) | relevé (mot imprimé) | provisoire |
| `B-002.m.59` | طَالِبٌ | ṭālibun | B-002 : mot de la leçon (un étudiant) | relevé (mot imprimé) | provisoire |
| `B-002.m.60` | مُدَرِّسٌ | mudarrisun | B-002 : mot de la leçon (un enseignant) | relevé (mot imprimé) | provisoire |
| `B-002.m.61` | طَبِيبٌ | ṭabībun | B-002 : mot de la leçon (un médecin) | relevé (mot imprimé) | provisoire |
| `B-002.m.62` | كَلْبٌ | kalbun | B-002 : mot de la leçon (un chien) | relevé (mot imprimé) | provisoire |
| `B-002.m.63` | قِطٌّ | qiṭṭun | B-002 : mot de la leçon (un chat) | relevé (mot imprimé) | provisoire |
| `B-002.m.64` | حِصَانٌ | ḥiṣānun | B-002 : mot de la leçon (un cheval) | relevé (mot imprimé) | provisoire |
| `B-002.m.65` | جَمَلٌ | jamalun | B-002 : mot de la leçon (un chameau) | relevé (mot imprimé) | provisoire |
| `B-003.m.66` | ذَٰلِكَ | dhālika | B-003 : mot de la leçon (cela, ce… là-bas (éloigné)) | relevé (mot imprimé) | provisoire |
| `B-003.m.67` | إِمَامٌ | imāmun | B-003 : mot de la leçon (un imam) | relevé (mot imprimé) | provisoire |
| `B-003.m.68` | حَجَرٌ | ḥajarun | B-003 : mot de la leçon (une pierre) | relevé (mot imprimé) | provisoire |
| `B-003.m.69` | سُكَّرٌ | sukkarun | B-003 : mot de la leçon (du sucre) | relevé (mot imprimé) | provisoire |
| `B-003.m.70` | لَبَنٌ | labanun | B-003 : mot de la leçon (du lait) | relevé (mot imprimé) | provisoire |
| `B-004.m.71` | السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ | as-salāmu ʿalaykum waraḥmatu llāhi wabarakātuhu | B-004 : mot de la leçon (que la paix soit sur vous, ainsi que la miséricorde d'Allah et Ses bénédictions (salutation)) | relevé (mot imprimé) | provisoire |
| `B-004.m.72` | وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ | waʿalaykumu s-salāmu waraḥmatu llāhi wabarakātuhu | B-004 : mot de la leçon (et sur vous la paix, la miséricorde d'Allah et Ses bénédictions (réponse)) | relevé (mot imprimé) | provisoire |
| `B-004.m.73` | أَنَا | anā | B-004 : mot de la leçon (je, moi) | relevé (mot imprimé) | provisoire |
| `B-004.m.74` | أَنْتَ | anta | B-004 : mot de la leçon (tu, toi (masculin)) | relevé (mot imprimé) | provisoire |
| `B-004.m.75` | هُوَ | huwa | B-004 : mot de la leçon (il, lui) | relevé (mot imprimé) | provisoire |
| `B-004.m.76` | مِنْ | min | B-004 : mot de la leçon (de (origine) ; aussi « depuis », « parmi ») | relevé (mot imprimé) | provisoire |
| `B-004.m.77` | أَيْنَ | ayna | B-004 : mot de la leçon (où ?) | relevé (mot imprimé) | provisoire |
| `B-004.m.78` | مِنْ أَيْنَ | min ayna | B-004 : mot de la leçon (d'où ?) | relevé (mot imprimé) | provisoire |
| `B-004.m.79` | اسْمٌ | ismun | B-004 : mot de la leçon (un nom) | relevé (mot imprimé) | provisoire |
| `B-004.m.80` | مَرْحَبًا بِكَ | marḥaban bika | B-004 : mot de la leçon (bienvenue à toi) | relevé (mot imprimé) | provisoire |
| `B-004.m.81` | كُلِّيَّةٌ | kulliyyatun | B-004 : mot de la leçon (une faculté) | relevé (mot imprimé) | provisoire |
| `B-004.m.82` | يَدْرُسُ | yadrusu | B-004 : mot de la leçon (il étudie) | relevé (mot imprimé) | provisoire |
| `B-004.m.83` | طُلَّابٌ | ṭullābun | B-004 : mot de la leçon (des étudiants) | relevé (mot imprimé) | provisoire |
| `B-005.m.84` | كَيْفَ حَالُكَ؟ | kayfa ḥāluka? | B-005 : mot de la leçon (comment vas-tu ?) | relevé (mot imprimé) | provisoire |
| `B-005.m.85` | بِخَيْرٍ | bikhayrin | B-005 : mot de la leçon (bien, en bonne santé) | relevé (mot imprimé) | provisoire |
| `B-005.m.86` | الْحَمْدُ لِلَّهِ | al-ḥamdu lillāhi | B-005 : mot de la leçon (louange à Allah ; s'emploie aussi comme « Dieu merci » (بِخَيْرٍ، الْحَمْدُ لِلَّهِ : bien, Dieu merci)) | relevé (mot imprimé) | provisoire |
| `B-005.m.87` | إِلَى اللِّقَاءِ | ilā l-liqāʾi | B-005 : mot de la leçon (au revoir) | relevé (mot imprimé) | provisoire |
| `B-005.m.88` | مَدِينَةٌ | madīnatun | B-005 : mot de la leçon (une ville) | relevé (mot imprimé) | provisoire |
| `B-005.m.89` | عَاصِمَةٌ | ʿāṣimatun | B-005 : mot de la leçon (une capitale) | relevé (mot imprimé) | provisoire |
| `B-005.m.90` | بَلَدٌ | baladun | B-005 : mot de la leçon (un pays) | relevé (mot imprimé) | provisoire |
| `B-005.m.91` | بِلَادٌ | bilādun | B-005 : mot de la leçon (des pays) | relevé (mot imprimé) | provisoire |
| `B-005.m.92` | فِي | fī | B-005 : mot de la leçon (dans, à, en) | relevé (mot imprimé) | provisoire |
| `B-005.m.93` | فَرَنْسِيٌّ | faransiyyun | B-005 : mot de la leçon (français (nationalité)) | relevé (mot imprimé) | provisoire |
| `B-005.m.94` | لُغَةٌ | lughatun | B-005 : mot de la leçon (une langue) | relevé (mot imprimé) | provisoire |
| `B-005.m.95` | صَعْبٌ | ṣaʿbun | B-005 : mot de la leçon (difficile) | relevé (mot imprimé) | provisoire |
| `B-005.m.96` | سَهْلٌ | sahlun | B-005 : mot de la leçon (facile) | relevé (mot imprimé) | provisoire |
| `B-006.m.97` | جَدِيدٌ | jadīdun | B-006 : mot de la leçon (neuf, nouveau) | relevé (mot imprimé) | provisoire |
| `B-006.m.98` | قَدِيمٌ | qadīmun | B-006 : mot de la leçon (ancien, vieux) | relevé (mot imprimé) | provisoire |
| `B-006.m.99` | نَظِيفٌ | naẓīfun | B-006 : mot de la leçon (propre) | relevé (mot imprimé) | provisoire |
| `B-006.m.100` | وَسِخٌ | wasikhun | B-006 : mot de la leçon (sale) | relevé (mot imprimé) | provisoire |
| `B-006.m.101` | كَبِيرٌ | kabīrun | B-006 : mot de la leçon (grand) | relevé (mot imprimé) | provisoire |
| `B-006.m.102` | صَغِيرٌ | ṣaghīrun | B-006 : mot de la leçon (petit) | relevé (mot imprimé) | provisoire |
| `B-006.m.103` | مَفْتُوحٌ | maftūḥun | B-006 : mot de la leçon (ouvert) | relevé (mot imprimé) | provisoire |
| `B-006.m.104` | مَكْسُورٌ | maksūrun | B-006 : mot de la leçon (cassé) | relevé (mot imprimé) | provisoire |
| `B-006.m.105` | جَالِسٌ | jālisun | B-006 : mot de la leçon (assis) | relevé (mot imprimé) | provisoire |
| `B-006.m.106` | وَاقِفٌ | wāqifun | B-006 : mot de la leçon (debout) | relevé (mot imprimé) | provisoire |
| `B-006.m.107` | حَارٌّ | ḥārrun | B-006 : mot de la leçon (chaud) | relevé (mot imprimé) | provisoire |
| `B-006.m.108` | بَارِدٌ | bāridun | B-006 : mot de la leçon (froid) | relevé (mot imprimé) | provisoire |

## Rang 8 : phrases (exemples corrigés, albums), par mot puis par phrase

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Statut |
|---|---|---|---|---|---|
| `A-001.x1` | بَابٌ | bābun | A-001 : exemple corrigé (une porte) | phrase originale, mots du relevé | provisoire |
| `A-001.x2` | كِتَابٌ | kitābun | A-001 : exemple corrigé (un livre) | phrase originale, mots du relevé | provisoire |
| `A-001.x3` | كَلْبٌ | kalbun | A-001 : exemple corrigé (un chien) | phrase originale, mots du relevé | provisoire |
| `A-001.x4` | دَرْسٌ | darsun | A-001 : exemple corrigé (une leçon) | phrase originale, mots du relevé | provisoire |
| `A-001.x5` | وَرْدٌ | wardun | A-001 : exemple corrigé (des roses) | phrase originale, mots du relevé | provisoire |
| `A-001.x6` | دَارٌ | dārun | A-001 : exemple corrigé (une maison) | phrase originale, mots du relevé | provisoire |
| `A-001.album.1` | بَابٌ | bābun | A-001 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-001.album.2` | دَارٌ | dārun | A-001 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-001.album.3` | دَرْسٌ | darsun | A-001 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `A-002.x1` | بَ | ba | A-002 : exemple corrigé (ba) | phrase originale, mots du relevé | provisoire |
| `A-002.x2` | بِ | bi | A-002 : exemple corrigé (bi) | phrase originale, mots du relevé | provisoire |
| `A-002.x3` | بُ | bu | A-002 : exemple corrigé (bu) | phrase originale, mots du relevé | provisoire |
| `A-002.x4` | بَا | bā | A-002 : exemple corrigé (bā) | phrase originale, mots du relevé | provisoire |
| `A-002.x5` | سُوقٌ | sūqun | A-002 : exemple corrigé (un marché) | phrase originale, mots du relevé | provisoire |
| `A-002.x6` | بِي | bī | A-002 : exemple corrigé (bī) | phrase originale, mots du relevé | provisoire |
| `A-002.album.1` | بَابٌ | bābun | A-002 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-002.album.2` | سُوقٌ | sūqun | A-002 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-002.album.3` | تِينٌ | tīnun | A-002 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `A-003.x1` | بَيْتٌ | baytun | A-003 : exemple corrigé (une maison) | phrase originale, mots du relevé | provisoire |
| `A-003.x2` | ثَوْبٌ | thawbun | A-003 : exemple corrigé (un vêtement) | phrase originale, mots du relevé | provisoire |
| `A-003.x3` | بَيْتٌ | baytun | A-003 : exemple corrigé (une maison) | phrase originale, mots du relevé | provisoire |
| `A-003.x4` | بَيْتٌ | baytun | A-003 : exemple corrigé (une maison) | phrase originale, mots du relevé | provisoire |
| `A-003.x5` | ثَوْبٌ | thawbun | A-003 : exemple corrigé (un vêtement) | phrase originale, mots du relevé | provisoire |
| `A-003.x6` | بُيُوتٌ | buyūtun | A-003 : exemple corrigé (des maisons) | phrase originale, mots du relevé | provisoire |
| `A-003.album.1` | بَيْتٌ | baytun | A-003 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-003.album.2` | بُيُوتٌ | buyūtun | A-003 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-003.album.3` | بَابٌ | bābun | A-003 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `A-004.x1` | جَمَلٌ | jamalun | A-004 : exemple corrigé (un chameau) | phrase originale, mots du relevé | provisoire |
| `A-004.x2` | مِفْتَاحٌ | miftāḥun | A-004 : exemple corrigé (une clé) | phrase originale, mots du relevé | provisoire |
| `A-004.x3` | خُبْزٌ | khubzun | A-004 : exemple corrigé (du pain) | phrase originale, mots du relevé | provisoire |
| `A-004.x4` | جَمَلٌ | jamalun | A-004 : exemple corrigé (un chameau) | phrase originale, mots du relevé | provisoire |
| `A-004.x5` | بِخَيْرٍ | bikhayrin | A-004 : exemple corrigé (bien, en bonne santé) | phrase originale, mots du relevé | provisoire |
| `A-004.x6` | شُكْرًا | shukran | A-004 : exemple corrigé (merci) | phrase originale, mots du relevé | provisoire |
| `A-004.album.1` | خُبْزٌ | khubzun | A-004 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-004.album.2` | جَمَلٌ | jamalun | A-004 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-004.album.3` | مِفْتَاحٌ | miftāḥun | A-004 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `A-005.x1` | دَجَاجٌ | dajājun | A-005 : exemple corrigé (du poulet) | phrase originale, mots du relevé | provisoire |
| `A-005.x2` | جَدِيدٌ | jadīdun | A-005 : exemple corrigé (neuf, nouveau) | phrase originale, mots du relevé | provisoire |
| `A-005.x3` | جَدِيدٌ | jadīdun | A-005 : exemple corrigé (neuf, nouveau) | phrase originale, mots du relevé | provisoire |
| `A-005.x4` | جَيِّدٌ | jayyidun | A-005 : exemple corrigé (bon) | phrase originale, mots du relevé | provisoire |
| `A-005.x5` | حَادٌّ | ḥāddun | A-005 : exemple corrigé (tranchant, pointu) | phrase originale, mots du relevé | provisoire |
| `A-005.x6` | جَدِيدٌ | jadīdun | A-005 : exemple corrigé (neuf, nouveau) | phrase originale, mots du relevé | provisoire |
| `A-005.album.1` | ثَوْبٌ جَدِيدٌ | thawbun jadīdun | A-005 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-005.album.2` | جَيِّدٌ جِدًّا | jayyidun jiddan | A-005 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-006.x1` | جَارٌ | jārun | A-006 : exemple corrigé (un voisin) | phrase originale, mots du relevé | provisoire |
| `A-006.x2` | خُبْزٌ | khubzun | A-006 : exemple corrigé (du pain) | phrase originale, mots du relevé | provisoire |
| `A-006.x3` | جَارٌ | jārun | A-006 : exemple corrigé (un voisin) | phrase originale, mots du relevé | provisoire |
| `A-006.x4` | خُبْزٌ | khubzun | A-006 : exemple corrigé (du pain) | phrase originale, mots du relevé | provisoire |
| `A-006.x5` | زَوْجٌ | zawjun | A-006 : exemple corrigé (un époux) | phrase originale, mots du relevé | provisoire |
| `A-006.x6` | ذَابَ | dhāba | A-006 : exemple corrigé (il a fondu) | phrase originale, mots du relevé | provisoire |
| `A-006.album.1` | خُبْزٌ حَارٌّ | khubzun ḥārrun | A-006 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-006.album.2` | سَرِيرٌ جَدِيدٌ | sarīrun jadīdun | A-006 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-007.x1` | دَرْسٌ | darsun | A-007 : exemple corrigé (une leçon) | phrase originale, mots du relevé | provisoire |
| `A-007.x2` | شَايٌ | shāyun | A-007 : exemple corrigé (du thé) | phrase originale, mots du relevé | provisoire |
| `A-007.x3` | سَبَبٌ | sababun | A-007 : exemple corrigé (une cause) | phrase originale, mots du relevé | provisoire |
| `A-007.x4` | جَرَسٌ | jarasun | A-007 : exemple corrigé (une cloche) | phrase originale, mots du relevé | provisoire |
| `A-007.x5` | ثَوْبٌ | thawbun | A-007 : exemple corrigé (un vêtement) | phrase originale, mots du relevé | provisoire |
| `A-007.x6` | سَبَبٌ | sababun | A-007 : exemple corrigé (une cause) | phrase originale, mots du relevé | provisoire |
| `A-007.album.1` | شَايٌ حَارٌّ | shāyun ḥārrun | A-007 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-007.album.2` | شَرَابٌ بَارِدٌ | sharābun bāridun | A-007 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-008.x1` | صَوْتٌ | ṣawtun | A-008 : exemple corrigé (une voix, un son) | phrase originale, mots du relevé | provisoire |
| `A-008.x2` | بَيْضٌ | bayḍun | A-008 : exemple corrigé (des œufs) | phrase originale, mots du relevé | provisoire |
| `A-008.x3` | رَخِيصٌ | rakhīṣun | A-008 : exemple corrigé (bon marché) | phrase originale, mots du relevé | provisoire |
| `A-008.x4` | صَبْرٌ | ṣabrun | A-008 : exemple corrigé (la patience) | phrase originale, mots du relevé | provisoire |
| `A-008.x5` | بَيْضٌ | bayḍun | A-008 : exemple corrigé (des œufs) | phrase originale, mots du relevé | provisoire |
| `A-008.x6` | صَارَ | ṣāra | A-008 : exemple corrigé (il est devenu) | phrase originale, mots du relevé | provisoire |
| `A-008.album.1` | بَيْضٌ رَخِيصٌ | bayḍun rakhīṣun | A-008 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-008.album.2` | ثَوْبٌ رَخِيصٌ | thawbun rakhīṣun | A-008 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-009.x1` | طَبِيبٌ | ṭabībun | A-009 : exemple corrigé (un médecin) | phrase originale, mots du relevé | provisoire |
| `A-009.x2` | وَسَطٌ | wasaṭun | A-009 : exemple corrigé (le milieu) | phrase originale, mots du relevé | provisoire |
| `A-009.x3` | طَبِيبٌ | ṭabībun | A-009 : exemple corrigé (un médecin) | phrase originale, mots du relevé | provisoire |
| `A-009.x4` | وَسَطٌ | wasaṭun | A-009 : exemple corrigé (le milieu) | phrase originale, mots du relevé | provisoire |
| `A-009.x5` | ظَبْيٌ | ẓabyun | A-009 : exemple corrigé (une gazelle) | phrase originale, mots du relevé | provisoire |
| `A-009.x6` | سَطَرَ | saṭara | A-009 : exemple corrigé (il a écrit en lignes) | phrase originale, mots du relevé | provisoire |
| `A-009.album.1` | خِطَابٌ | khiṭābun | A-009 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-009.album.2` | خُطُوطٌ | khuṭūṭun | A-009 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-010.x1` | عَصِيرٌ | ʿaṣīrun | A-010 : exemple corrigé (du jus) | phrase originale, mots du relevé | provisoire |
| `A-010.x2` | بَعِيدٌ | baʿīdun | A-010 : exemple corrigé (loin) | phrase originale, mots du relevé | provisoire |
| `A-010.x3` | صَعْبٌ | ṣaʿbun | A-010 : exemple corrigé (difficile) | phrase originale, mots du relevé | provisoire |
| `A-010.x4` | غَدًا | ghadan | A-010 : exemple corrigé (demain) | phrase originale, mots du relevé | provisoire |
| `A-010.x5` | خُبْزٌ | khubzun | A-010 : exemple corrigé (du pain) | phrase originale, mots du relevé | provisoire |
| `A-010.x6` | غَابَ | ghāba | A-010 : exemple corrigé (il s'est absenté) | phrase originale, mots du relevé | provisoire |
| `A-010.album.1` | شَارِعٌ صَغِيرٌ | shāriʿun ṣaghīrun | A-010 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-010.album.2` | عَصِيرٌ رَخِيصٌ | ʿaṣīrun rakhīṣun | A-010 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-011.x1` | فَوْقَ | fawqa | A-011 : exemple corrigé (au-dessus de) | phrase originale, mots du relevé | provisoire |
| `A-011.x2` | سَفَرٌ | safarun | A-011 : exemple corrigé (un voyage) | phrase originale, mots du relevé | provisoire |
| `A-011.x3` | حَرْفٌ | ḥarfun | A-011 : exemple corrigé (une lettre de l'alphabet) | phrase originale, mots du relevé | provisoire |
| `A-011.x4` | الْقِطَارُ | al-qiṭāru | A-011 : exemple corrigé (le train) | phrase originale, mots du relevé | provisoire |
| `A-011.x5` | الْفَرَحُ | al-faraḥu | A-011 : exemple corrigé (la joie) | phrase originale, mots du relevé | provisoire |
| `A-011.x6` | الْوَرَقُ | al-waraqu | A-011 : exemple corrigé (le papier) | phrase originale, mots du relevé | provisoire |
| `A-011.album.1` | الْوَرَقُ | al-waraqu | A-011 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-011.album.2` | الْحِبْرُ | al-ḥibru | A-011 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-012.x1` | كِتَابٌ | kitābun | A-012 : exemple corrigé (un livre) | phrase originale, mots du relevé | provisoire |
| `A-012.x2` | بَلَدٌ | baladun | A-012 : exemple corrigé (un pays) | phrase originale, mots du relevé | provisoire |
| `A-012.x3` | عَسَلٌ | ʿasalun | A-012 : exemple corrigé (du miel) | phrase originale, mots du relevé | provisoire |
| `A-012.x4` | الْكِتَابُ | al-kitābu | A-012 : exemple corrigé (le livre) | phrase originale, mots du relevé | provisoire |
| `A-012.x5` | الدَّرْسُ | ad-darsu | A-012 : exemple corrigé (la leçon) | phrase originale, mots du relevé | provisoire |
| `A-012.x6` | الْبَابُ | al-bābu | A-012 : exemple corrigé (la porte) | phrase originale, mots du relevé | provisoire |
| `A-012.album.1` | الْكِتَابُ | al-kitābu | A-012 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-012.album.2` | الدَّرْسُ | ad-darsu | A-012 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-013.x1` | قَلَمٌ | qalamun | A-013 : exemple corrigé (un stylo) | phrase originale, mots du relevé | provisoire |
| `A-013.x2` | جُبْنٌ | jubnun | A-013 : exemple corrigé (du fromage) | phrase originale, mots du relevé | provisoire |
| `A-013.x3` | نَعَمْ | naʿam | A-013 : exemple corrigé (oui) | phrase originale, mots du relevé | provisoire |
| `A-013.x4` | عَلَى | ʿalā | A-013 : exemple corrigé (sur) | phrase originale, mots du relevé | provisoire |
| `A-013.x5` | مَتَى | matā | A-013 : exemple corrigé (quand ?) | phrase originale, mots du relevé | provisoire |
| `A-013.x6` | مَتَى | matā | A-013 : exemple corrigé (quand ?) | phrase originale, mots du relevé | provisoire |
| `A-013.album.1` | النَّجْمُ | an-najmu | A-013 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-013.album.2` | الْقَمَرُ | al-qamaru | A-013 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-014.x1` | هُنَا | hunā | A-014 : exemple corrigé (ici) | phrase originale, mots du relevé | provisoire |
| `A-014.x2` | شَهْرٌ | shahrun | A-014 : exemple corrigé (un mois) | phrase originale, mots du relevé | provisoire |
| `A-014.x3` | هُوَ | huwa | A-014 : exemple corrigé (il, lui) | phrase originale, mots du relevé | provisoire |
| `A-014.x4` | أَنَا | anā | A-014 : exemple corrigé (moi) | phrase originale, mots du relevé | provisoire |
| `A-014.x5` | مَاءٌ | māʾun | A-014 : exemple corrigé (de l'eau) | phrase originale, mots du relevé | provisoire |
| `A-014.x6` | أَخٌ | akhun | A-014 : exemple corrigé (un frère) | phrase originale, mots du relevé | provisoire |
| `A-014.album.1` | هُنَا مَاءٌ | hunā māʾun | A-014 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-014.album.2` | هُنَا شَايٌ | hunā shāyun | A-014 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-015.x1` | يَوْمٌ | yawmun | A-015 : exemple corrigé (un jour) | phrase originale, mots du relevé | provisoire |
| `A-015.x2` | وَلَدٌ | waladun | A-015 : exemple corrigé (un garçon) | phrase originale, mots du relevé | provisoire |
| `A-015.x3` | نُورٌ | nūrun | A-015 : exemple corrigé (une lumière) | phrase originale, mots du relevé | provisoire |
| `A-015.x4` | سَاعَةٌ | sāʿatun | A-015 : exemple corrigé (une heure, une montre) | phrase originale, mots du relevé | provisoire |
| `A-015.x5` | مَدِينَةٌ | madīnatun | A-015 : exemple corrigé (une ville) | phrase originale, mots du relevé | provisoire |
| `A-015.x6` | بِنْتٌ | bintun | A-015 : exemple corrigé (une fille) | phrase originale, mots du relevé | provisoire |
| `A-015.album.1` | مَدِينَةٌ | madīnatun | A-015 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `A-015.album.2` | سَاعَةٌ | sāʿatun | A-015 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `A-015.album.3` | يَوْمٌ جَدِيدٌ | yawmun jadīdun | A-015 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `B-001.x1` | هَٰذَا قَلَمٌ. | hādhā qalamun. | B-001 : exemple corrigé (C'est un stylo.) | phrase originale, mots du relevé | provisoire |
| `B-001.x2` | هَٰذَا كِتَابٌ. | hādhā kitābun. | B-001 : exemple corrigé (C'est un livre.) | phrase originale, mots du relevé | provisoire |
| `B-001.x3` | هَٰذَا بَابٌ. | hādhā bābun. | B-001 : exemple corrigé (C'est une porte.) | phrase originale, mots du relevé | provisoire |
| `B-001.x4` | مَا هَٰذَا؟ — هَٰذَا مِفْتَاحٌ. | mā hādhā? — hādhā miftāḥun. | B-001 : exemple corrigé (Qu'est-ce que c'est ? — C'est une clé.) | phrase originale, mots du relevé | provisoire |
| `B-001.x5` | مَا هَٰذَا؟ — هَٰذَا بَيْتٌ. | mā hādhā? — hādhā baytun. | B-001 : exemple corrigé (Qu'est-ce que c'est ? — C'est une maison.) | phrase originale, mots du relevé | provisoire |
| `B-001.x6` | هَٰذَا مَسْجِدٌ. | hādhā masjidun. | B-001 : exemple corrigé (C'est une mosquée.) | phrase originale, mots du relevé | provisoire |
| `B-001.album.1` | مَا هَٰذَا؟ | mā hādhā? | B-001 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `B-001.album.2` | هَٰذَا مِفْتَاحٌ. | hādhā miftāḥun. | B-001 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `B-001.album.3` | مَا هَٰذَا؟ | mā hādhā? | B-001 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `B-001.album.4` | هَٰذَا كُرْسِيٌّ. | hādhā kursiyyun. | B-001 : fiche d'album, phrase 4 | texte original, mots du relevé | provisoire |
| `B-001.album.5` | مَا هَٰذَا؟ | mā hādhā? | B-001 : fiche d'album, phrase 5 | texte original, mots du relevé | provisoire |
| `B-001.album.6` | هَٰذَا سَرِيرٌ. | hādhā sarīrun. | B-001 : fiche d'album, phrase 6 | texte original, mots du relevé | provisoire |
| `B-002.x1` | أَهَٰذَا قَلَمٌ؟ — نَعَمْ، هَٰذَا قَلَمٌ. | ahādhā qalamun? — naʿam, hādhā qalamun. | B-002 : exemple corrigé (Est-ce un stylo ? — Oui, c'est un stylo.) | phrase originale, mots du relevé | provisoire |
| `B-002.x2` | أَهَٰذَا بَابٌ؟ — لَا، هَٰذَا بَيْتٌ. | ahādhā bābun? — lā, hādhā baytun. | B-002 : exemple corrigé (Est-ce une porte ? — Non, c'est une maison.) | phrase originale, mots du relevé | provisoire |
| `B-002.x3` | أَهَٰذَا كَلْبٌ؟ | ahādhā kalbun? | B-002 : exemple corrigé (Est-ce un chien ?) | phrase originale, mots du relevé | provisoire |
| `B-002.x4` | مَنْ هَٰذَا؟ — هَٰذَا مُدَرِّسٌ. | man hādhā? — hādhā mudarrisun. | B-002 : exemple corrigé (Qui est-ce ? — C'est un enseignant.) | phrase originale, mots du relevé | provisoire |
| `B-002.x5` | مَنْ هَٰذَا؟ — هَٰذَا تَاجِرٌ. | man hādhā? — hādhā tājirun. | B-002 : exemple corrigé (Qui est-ce ? — C'est un commerçant.) | phrase originale, mots du relevé | provisoire |
| `B-002.x6` | مَا هَٰذَا؟ — هَٰذَا حِصَانٌ. | mā hādhā? — hādhā ḥiṣānun. | B-002 : exemple corrigé (Qu'est-ce que c'est ? — C'est un cheval.) | phrase originale, mots du relevé | provisoire |
| `B-002.album.1` | مَنْ هَٰذَا؟ | man hādhā? | B-002 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `B-002.album.2` | هَٰذَا مُدَرِّسٌ. | hādhā mudarrisun. | B-002 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `B-002.album.3` | أَهَٰذَا طَالِبٌ؟ | ahādhā ṭālibun? | B-002 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `B-002.album.4` | نَعَمْ، هَٰذَا طَالِبٌ. | naʿam, hādhā ṭālibun. | B-002 : fiche d'album, phrase 4 | texte original, mots du relevé | provisoire |
| `B-002.album.5` | أَهَٰذَا طَبِيبٌ؟ | ahādhā ṭabībun? | B-002 : fiche d'album, phrase 5 | texte original, mots du relevé | provisoire |
| `B-002.album.6` | لَا، هَٰذَا تَاجِرٌ. | lā, hādhā tājirun. | B-002 : fiche d'album, phrase 6 | texte original, mots du relevé | provisoire |
| `B-003.x1` | ذَٰلِكَ مَسْجِدٌ. | dhālika masjidun. | B-003 : exemple corrigé (C'est une mosquée (là-bas).) | phrase originale, mots du relevé | provisoire |
| `B-003.x2` | ذَٰلِكَ نَجْمٌ. | dhālika najmun. | B-003 : exemple corrigé (C'est une étoile (là-bas).) | phrase originale, mots du relevé | provisoire |
| `B-003.x3` | ذَٰلِكَ مِفْتَاحٌ. | dhālika miftāḥun. | B-003 : exemple corrigé (C'est une clé (là-bas).) | phrase originale, mots du relevé | provisoire |
| `B-003.x4` | مَا ذَٰلِكَ؟ — ذَٰلِكَ بَيْتٌ. | mā dhālika? — dhālika baytun. | B-003 : exemple corrigé (Qu'est-ce que c'est, là-bas ? — C'est une maison.) | phrase originale, mots du relevé | provisoire |
| `B-003.x5` | مَنْ ذَٰلِكَ؟ — ذَٰلِكَ طَبِيبٌ. | man dhālika? — dhālika ṭabībun. | B-003 : exemple corrigé (Qui est-ce, là-bas ? — C'est un médecin.) | phrase originale, mots du relevé | provisoire |
| `B-003.x6` | أَذَٰلِكَ جَمَلٌ؟ — لَا، ذَٰلِكَ حِصَانٌ. | adhālika jamalun? — lā, dhālika ḥiṣānun. | B-003 : exemple corrigé (Est-ce un chameau, là-bas ? — Non, c'est un cheval.) | phrase originale, mots du relevé | provisoire |
| `B-003.album.1` | مَا ذَٰلِكَ؟ | mā dhālika? | B-003 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `B-003.album.2` | ذَٰلِكَ نَجْمٌ. | dhālika najmun. | B-003 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `B-003.album.3` | أَذَٰلِكَ مَسْجِدٌ؟ | adhālika masjidun? | B-003 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `B-003.album.4` | نَعَمْ، ذَٰلِكَ مَسْجِدٌ. | naʿam, dhālika masjidun. | B-003 : fiche d'album, phrase 4 | texte original, mots du relevé | provisoire |
| `B-003.album.5` | وَمَا هَٰذَا؟ | wamā hādhā? | B-003 : fiche d'album, phrase 5 | texte original, mots du relevé | provisoire |
| `B-003.album.6` | هَٰذَا لَبَنٌ. | hādhā labanun. | B-003 : fiche d'album, phrase 6 | texte original, mots du relevé | provisoire |
| `B-004.x1` | حَسَنٌ مِنَ الْهِنْدِ. | ḥasanun mina l-hindi. | B-004 : exemple corrigé (Hasan est d'Inde.) | phrase originale, mots du relevé | provisoire |
| `B-004.x2` | مُحَمَّدٌ طَالِبٌ جَدِيدٌ مِنْ فَرَنْسَا. | muḥammadun ṭālibun jadīdun min faransā. | B-004 : exemple corrigé (Muhammad est un nouvel étudiant, de France.) | phrase originale, mots du relevé | provisoire |
| `B-004.x3` | خَالِدٌ مِنْ تُرْكِيَا وَعَلِيٌّ مِنَ الصِّينِ. | khālidun min turkiyā waʿaliyyun mina ṣ-ṣīni. | B-004 : exemple corrigé (Khalid est de Turquie et Ali de Chine.) | phrase originale, mots du relevé | provisoire |
| `B-004.x4` | اسْمِي مُحَمَّدٌ. | ismī muḥammadun. | B-004 : exemple corrigé (Je m'appelle Muhammad.) | phrase originale, mots du relevé | provisoire |
| `B-004.x5` | مَا اسْمُكَ؟ | mā ismuka? | B-004 : exemple corrigé (Comment t'appelles-tu ?) | phrase originale, mots du relevé | provisoire |
| `B-004.x6` | هُوَ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ. | huwa yadrusu l-lughata l-ʿarabiyyata. | B-004 : exemple corrigé (Il étudie la langue arabe.) | phrase originale, mots du relevé | provisoire |
| `B-004.album.1` | أَنَا طَالِبٌ جَدِيدٌ. | anā ṭālibun jadīdun. | B-004 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `B-004.album.2` | اسْمِي مُحَمَّدٌ. | ismī muḥammadun. | B-004 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `B-004.album.3` | أَنَا مِنْ فَرَنْسَا. | anā min faransā. | B-004 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `B-004.album.4` | مَا اسْمُكَ؟ | mā ismuka? | B-004 : fiche d'album, phrase 4 | texte original, mots du relevé | provisoire |
| `B-004.album.5` | اسْمِي حَسَنٌ. | ismī ḥasanun. | B-004 : fiche d'album, phrase 5 | texte original, mots du relevé | provisoire |
| `B-004.album.6` | أَنَا مِنَ الْهِنْدِ. | anā mina l-hindi. | B-004 : fiche d'album, phrase 6 | texte original, mots du relevé | provisoire |
| `B-005.x1` | السَّلَامُ عَلَيْكُمْ. — وَعَلَيْكُمُ السَّلَامُ. | as-salāmu ʿalaykum. — waʿalaykumu s-salāmu. | B-005 : exemple corrigé (Que la paix soit sur vous. — Et sur vous la paix.) | phrase originale, mots du relevé | provisoire |
| `B-005.x2` | كَيْفَ حَالُكَ؟ — بِخَيْرٍ، الْحَمْدُ لِلَّهِ. | kayfa ḥāluka? — bikhayrin, al-ḥamdu lillāhi. | B-005 : exemple corrigé (Comment vas-tu ? — Bien, Dieu merci.) | phrase originale, mots du relevé | provisoire |
| `B-005.x3` | مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنْ فَرَنْسَا. | min ayna anta? — anā min faransā. | B-005 : exemple corrigé (D'où es-tu ? — Je suis de France.) | phrase originale, mots du relevé | provisoire |
| `B-005.x4` | بَارِيسُ عَاصِمَةُ فَرَنْسَا. | bārīsu ʿāṣimatu faransā. | B-005 : exemple corrigé (Paris est la capitale de la France.) | phrase originale, mots du relevé | provisoire |
| `B-005.x5` | طُوكْيُو عَاصِمَةُ الْيَابَانِ. | ṭūkyū ʿāṣimatu l-yābāni. | B-005 : exemple corrigé (Tokyo est la capitale du Japon.) | phrase originale, mots du relevé | provisoire |
| `B-005.x6` | دَلْهِي مَدِينَةٌ فِي الْهِنْدِ. | dalhī madīnatun fī l-hindi. | B-005 : exemple corrigé (Delhi est une ville en Inde.) | phrase originale, mots du relevé | provisoire |
| `B-005.x7` | أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ. | anā mina l-hindi. anā hindiyyun. | B-005 : exemple corrigé (Je suis d'Inde. Je suis indien.) | phrase originale, mots du relevé | provisoire |
| `B-005.x8` | أَنَا مِنْ فَرَنْسَا. أَنَا فَرَنْسِيٌّ. | anā min faransā. anā faransiyyun. | B-005 : exemple corrigé (Je suis de France. Je suis français.) | phrase originale, mots du relevé | provisoire |
| `B-005.x9` | أَنَا هِنْدِيٌّ. | anā hindiyyun. | B-005 : exemple corrigé (Je suis indien.) | phrase originale, mots du relevé | provisoire |
| `B-005.album.1` | كَيْفَ حَالُكَ؟ | kayfa ḥāluka? | B-005 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `B-005.album.2` | بِخَيْرٍ، الْحَمْدُ لِلَّهِ. | bikhayrin, al-ḥamdu lillāhi. | B-005 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `B-005.album.3` | مِنْ أَيْنَ أَنْتَ؟ | min ayna anta? | B-005 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
| `B-005.album.4` | أَنَا مِنَ الْهِنْدِ. | anā mina l-hindi. | B-005 : fiche d'album, phrase 4 | texte original, mots du relevé | provisoire |
| `B-005.album.5` | أَنَا هِنْدِيٌّ. | anā hindiyyun. | B-005 : fiche d'album, phrase 5 | texte original, mots du relevé | provisoire |
| `B-006.x1` | الْكِتَابُ جَدِيدٌ. | al-kitābu jadīdun. | B-006 : exemple corrigé (Le livre est neuf.) | phrase originale, mots du relevé | provisoire |
| `B-006.x2` | الْبَابُ مَفْتُوحٌ. | al-bābu maftūḥun. | B-006 : exemple corrigé (La porte est ouverte.) | phrase originale, mots du relevé | provisoire |
| `B-006.x3` | الْكِتَابُ جَدِيدٌ. | al-kitābu jadīdun. | B-006 : exemple corrigé (Le livre est neuf. (phrase complète)) | phrase originale, mots du relevé | provisoire |
| `B-006.x4` | الْبَيْتُ | al-baytu | B-006 : exemple corrigé (la maison) | phrase originale, mots du relevé | provisoire |
| `B-006.x5` | الْقَلَمُ | al-qalamu | B-006 : exemple corrigé (le stylo) | phrase originale, mots du relevé | provisoire |
| `B-006.x6` | السَّرِيرُ | as-sarīru | B-006 : exemple corrigé (le lit) | phrase originale, mots du relevé | provisoire |
| `B-006.album.1` | السَّرِيرُ جَدِيدٌ | as-sarīru jadīdun | B-006 : fiche d'album, phrase 1 | texte original, mots du relevé | provisoire |
| `B-006.album.2` | وَالْكُرْسِيُّ صَغِيرٌ. | wa-l-kursiyyu ṣaghīrun. | B-006 : fiche d'album, phrase 2 | texte original, mots du relevé | provisoire |
| `B-006.album.3` | الْمَكْتَبُ كَبِيرٌ. | al-maktabu kabīrun. | B-006 : fiche d'album, phrase 3 | texte original, mots du relevé | provisoire |
