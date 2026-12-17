# Référentiel audio (ordres V4, lot 5E)

Fichier produit par `python3 -I work/v4/referentiel_audio.py` : ne pas l'éditer à la main.

## État
- Depuis MAD-011, l'application lit l'arabe **uniquement avec des fichiers intégrés** (depuis MAD-013 : une seule voix, F, VoxCPM2, synthèse produite à l'avance ; lettres et mots seulement, aucune phrase) : la voix de l'appareil n'est plus jamais utilisée.
- Inventaire complet des cibles écoutables de l'application : `docs/audits/MAD-011_inventaire.csv` ; couverture : `docs/audits/MAD-011_couverture.md`. Ce référentiel garde l'ordre d'enregistrement V4 et donne, pour chaque piste, le fichier qui la lit.
- Statut d'une piste : celui de son fichier au catalogue `app/content/fr/sons.json` (**provisoire** : généré et valide techniquement, pas encore écouté par un arabophone) ; **sans fichier** : le texte n'est pas affiché tel quel dans l'application (forme d'entraînement prévue par les ordres V4, non retenue dans les écrans). Aucune piste n'est **validée** : la validation demande l'écoute d'un arabophone (MAD-004).
- Son absent ou illisible : l'écran le dit (« son indisponible »), aucune écoute n'est créditée et la voix de l'appareil ne prend pas le relais.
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
| 8 | phrases (exemples corrigés, albums), par mot puis par phrase | 199 |

Total : 699 pistes ; 698 lues par un fichier intégré (statut provisoire), 1 sans fichier.

## Rang 1 : noms des lettres

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `L01.nom` | أَلِفٌ | alifun | fiche de la lettre ا : le nom | nom de la lettre, métalangue (J10) | `L01.nom` (provisoire) |
| `L02.nom` | بَاءٌ | bāʾun | fiche de la lettre ب : le nom | nom de la lettre, métalangue (J10) | `L02.nom` (provisoire) |
| `L03.nom` | تَاءٌ | tāʾun | fiche de la lettre ت : le nom | nom de la lettre, métalangue (J10) | `L03.nom` (provisoire) |
| `L04.nom` | ثَاءٌ | thāʾun | fiche de la lettre ث : le nom | nom de la lettre, métalangue (J10) | `L04.nom` (provisoire) |
| `L05.nom` | جِيمٌ | jīmun | fiche de la lettre ج : le nom | nom de la lettre, métalangue (J10) | `L05.nom` (provisoire) |
| `L06.nom` | حَاءٌ | ḥāʾun | fiche de la lettre ح : le nom | nom de la lettre, métalangue (J10) | `L06.nom` (provisoire) |
| `L07.nom` | خَاءٌ | khāʾun | fiche de la lettre خ : le nom | nom de la lettre, métalangue (J10) | `L07.nom` (provisoire) |
| `L08.nom` | دَالٌ | dālun | fiche de la lettre د : le nom | nom de la lettre, métalangue (J10) | `L08.nom` (provisoire) |
| `L09.nom` | ذَالٌ | dhālun | fiche de la lettre ذ : le nom | nom de la lettre, métalangue (J10) | `L09.nom` (provisoire) |
| `L10.nom` | رَاءٌ | rāʾun | fiche de la lettre ر : le nom | nom de la lettre, métalangue (J10) | `L10.nom` (provisoire) |
| `L11.nom` | زَايٌ | zāyun | fiche de la lettre ز : le nom | nom de la lettre, métalangue (J10) | `L11.nom` (provisoire) |
| `L12.nom` | سِينٌ | sīnun | fiche de la lettre س : le nom | nom de la lettre, métalangue (J10) | `L12.nom` (provisoire) |
| `L13.nom` | شِينٌ | shīnun | fiche de la lettre ش : le nom | nom de la lettre, métalangue (J10) | `L13.nom` (provisoire) |
| `L14.nom` | صَادٌ | ṣādun | fiche de la lettre ص : le nom | nom de la lettre, métalangue (J10) | `L14.nom` (provisoire) |
| `L15.nom` | ضَادٌ | ḍādun | fiche de la lettre ض : le nom | nom de la lettre, métalangue (J10) | `L15.nom` (provisoire) |
| `L16.nom` | طَاءٌ | ṭāʾun | fiche de la lettre ط : le nom | nom de la lettre, métalangue (J10) | `L16.nom` (provisoire) |
| `L17.nom` | ظَاءٌ | ẓāʾun | fiche de la lettre ظ : le nom | nom de la lettre, métalangue (J10) | `L17.nom` (provisoire) |
| `L18.nom` | عَيْنٌ | ʿaynun | fiche de la lettre ع : le nom | nom de la lettre, métalangue (J10) | `L18.nom` (provisoire) |
| `L19.nom` | غَيْنٌ | ghaynun | fiche de la lettre غ : le nom | nom de la lettre, métalangue (J10) | `L19.nom` (provisoire) |
| `L20.nom` | فَاءٌ | fāʾun | fiche de la lettre ف : le nom | nom de la lettre, métalangue (J10) | `L20.nom` (provisoire) |
| `L21.nom` | قَافٌ | qāfun | fiche de la lettre ق : le nom | nom de la lettre, métalangue (J10) | `L21.nom` (provisoire) |
| `L22.nom` | كَافٌ | kāfun | fiche de la lettre ك : le nom | nom de la lettre, métalangue (J10) | `L22.nom` (provisoire) |
| `L23.nom` | لَامٌ | lāmun | fiche de la lettre ل : le nom | nom de la lettre, métalangue (J10) | `L23.nom` (provisoire) |
| `L24.nom` | مِيمٌ | mīmun | fiche de la lettre م : le nom | nom de la lettre, métalangue (J10) | `L24.nom` (provisoire) |
| `L25.nom` | نُونٌ | nūnun | fiche de la lettre ن : le nom | nom de la lettre, métalangue (J10) | `L25.nom` (provisoire) |
| `L26.nom` | هَاءٌ | hāʾun | fiche de la lettre ه : le nom | nom de la lettre, métalangue (J10) | `L26.nom` (provisoire) |
| `L27.nom` | وَاوٌ | wāwun | fiche de la lettre و : le nom | nom de la lettre, métalangue (J10) | `L27.nom` (provisoire) |
| `L28.nom` | يَاءٌ | yāʾun | fiche de la lettre ي : le nom | nom de la lettre, métalangue (J10) | `L28.nom` (provisoire) |
| `L29.nom` | هَمْزَةٌ | hamzatun | fiche de la lettre ء : le nom | nom de la lettre, métalangue (J10) | `L29.nom` (provisoire) |

## Rang 2 : voyelles brèves

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `L02.a` | بَ | ba | fiche ب : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L02.a` (provisoire) |
| `L02.u` | بُ | bu | fiche ب : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L02.u` (provisoire) |
| `L02.i` | بِ | bi | fiche ب : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L02.i` (provisoire) |
| `L03.a` | تَ | ta | fiche ت : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L03.a` (provisoire) |
| `L03.u` | تُ | tu | fiche ت : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L03.u` (provisoire) |
| `L03.i` | تِ | ti | fiche ت : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L03.i` (provisoire) |
| `L04.a` | ثَ | tha | fiche ث : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L04.a` (provisoire) |
| `L04.u` | ثُ | thu | fiche ث : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L04.u` (provisoire) |
| `L04.i` | ثِ | thi | fiche ث : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L04.i` (provisoire) |
| `L05.a` | جَ | ja | fiche ج : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L05.a` (provisoire) |
| `L05.u` | جُ | ju | fiche ج : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L05.u` (provisoire) |
| `L05.i` | جِ | ji | fiche ج : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L05.i` (provisoire) |
| `L06.a` | حَ | ḥa | fiche ح : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L06.a` (provisoire) |
| `L06.u` | حُ | ḥu | fiche ح : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L06.u` (provisoire) |
| `L06.i` | حِ | ḥi | fiche ح : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L06.i` (provisoire) |
| `L07.a` | خَ | kha | fiche خ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L07.a` (provisoire) |
| `L07.u` | خُ | khu | fiche خ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L07.u` (provisoire) |
| `L07.i` | خِ | khi | fiche خ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L07.i` (provisoire) |
| `L08.a` | دَ | da | fiche د : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L08.a` (provisoire) |
| `L08.u` | دُ | du | fiche د : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L08.u` (provisoire) |
| `L08.i` | دِ | di | fiche د : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L08.i` (provisoire) |
| `L09.a` | ذَ | dha | fiche ذ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L09.a` (provisoire) |
| `L09.u` | ذُ | dhu | fiche ذ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L09.u` (provisoire) |
| `L09.i` | ذِ | dhi | fiche ذ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L09.i` (provisoire) |
| `L10.a` | رَ | ra | fiche ر : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L10.a` (provisoire) |
| `L10.u` | رُ | ru | fiche ر : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L10.u` (provisoire) |
| `L10.i` | رِ | ri | fiche ر : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L10.i` (provisoire) |
| `L11.a` | زَ | za | fiche ز : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L11.a` (provisoire) |
| `L11.u` | زُ | zu | fiche ز : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L11.u` (provisoire) |
| `L11.i` | زِ | zi | fiche ز : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L11.i` (provisoire) |
| `L12.a` | سَ | sa | fiche س : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L12.a` (provisoire) |
| `L12.u` | سُ | su | fiche س : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L12.u` (provisoire) |
| `L12.i` | سِ | si | fiche س : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L12.i` (provisoire) |
| `L13.a` | شَ | sha | fiche ش : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L13.a` (provisoire) |
| `L13.u` | شُ | shu | fiche ش : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L13.u` (provisoire) |
| `L13.i` | شِ | shi | fiche ش : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L13.i` (provisoire) |
| `L14.a` | صَ | ṣa | fiche ص : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L14.a` (provisoire) |
| `L14.u` | صُ | ṣu | fiche ص : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L14.u` (provisoire) |
| `L14.i` | صِ | ṣi | fiche ص : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L14.i` (provisoire) |
| `L15.a` | ضَ | ḍa | fiche ض : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L15.a` (provisoire) |
| `L15.u` | ضُ | ḍu | fiche ض : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L15.u` (provisoire) |
| `L15.i` | ضِ | ḍi | fiche ض : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L15.i` (provisoire) |
| `L16.a` | طَ | ṭa | fiche ط : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L16.a` (provisoire) |
| `L16.u` | طُ | ṭu | fiche ط : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L16.u` (provisoire) |
| `L16.i` | طِ | ṭi | fiche ط : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L16.i` (provisoire) |
| `L17.a` | ظَ | ẓa | fiche ظ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L17.a` (provisoire) |
| `L17.u` | ظُ | ẓu | fiche ظ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L17.u` (provisoire) |
| `L17.i` | ظِ | ẓi | fiche ظ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L17.i` (provisoire) |
| `L18.a` | عَ | ʿa | fiche ع : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L18.a` (provisoire) |
| `L18.u` | عُ | ʿu | fiche ع : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L18.u` (provisoire) |
| `L18.i` | عِ | ʿi | fiche ع : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L18.i` (provisoire) |
| `L19.a` | غَ | gha | fiche غ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L19.a` (provisoire) |
| `L19.u` | غُ | ghu | fiche غ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L19.u` (provisoire) |
| `L19.i` | غِ | ghi | fiche غ : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L19.i` (provisoire) |
| `L20.a` | فَ | fa | fiche ف : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L20.a` (provisoire) |
| `L20.u` | فُ | fu | fiche ف : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L20.u` (provisoire) |
| `L20.i` | فِ | fi | fiche ف : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L20.i` (provisoire) |
| `L21.a` | قَ | qa | fiche ق : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L21.a` (provisoire) |
| `L21.u` | قُ | qu | fiche ق : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L21.u` (provisoire) |
| `L21.i` | قِ | qi | fiche ق : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L21.i` (provisoire) |
| `L22.a` | كَ | ka | fiche ك : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L22.a` (provisoire) |
| `L22.u` | كُ | ku | fiche ك : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L22.u` (provisoire) |
| `L22.i` | كِ | ki | fiche ك : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L22.i` (provisoire) |
| `L23.a` | لَ | la | fiche ل : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L23.a` (provisoire) |
| `L23.u` | لُ | lu | fiche ل : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L23.u` (provisoire) |
| `L23.i` | لِ | li | fiche ل : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L23.i` (provisoire) |
| `L24.a` | مَ | ma | fiche م : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L24.a` (provisoire) |
| `L24.u` | مُ | mu | fiche م : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L24.u` (provisoire) |
| `L24.i` | مِ | mi | fiche م : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L24.i` (provisoire) |
| `L25.a` | نَ | na | fiche ن : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L25.a` (provisoire) |
| `L25.u` | نُ | nu | fiche ن : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L25.u` (provisoire) |
| `L25.i` | نِ | ni | fiche ن : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L25.i` (provisoire) |
| `L26.a` | هَ | ha | fiche ه : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L26.a` (provisoire) |
| `L26.u` | هُ | hu | fiche ه : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L26.u` (provisoire) |
| `L26.i` | هِ | hi | fiche ه : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L26.i` (provisoire) |
| `L27.a` | وَ | wa | fiche و : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L27.a` (provisoire) |
| `L27.u` | وُ | wu | fiche و : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L27.u` (provisoire) |
| `L27.i` | وِ | wi | fiche و : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L27.i` (provisoire) |
| `L28.a` | يَ | ya | fiche ي : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L28.a` (provisoire) |
| `L28.u` | يُ | yu | fiche ي : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L28.u` (provisoire) |
| `L28.i` | يِ | yi | fiche ي : voyelle brève | syllabe d'entraînement (livre audio T2 : quatre sons par lettre) | `L28.i` (provisoire) |

## Rang 3 : voyelles longues

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `L02.aa` | بَا | bā | fiche ب : voyelle longue | syllabe d'entraînement | `L02.aa` (provisoire) |
| `L02.uu` | بُو | bū | fiche ب : voyelle longue | syllabe d'entraînement | `L02.uu` (provisoire) |
| `L02.ii` | بِي | bī | fiche ب : voyelle longue | syllabe d'entraînement | `L02.ii` (provisoire) |
| `L03.aa` | تَا | tā | fiche ت : voyelle longue | syllabe d'entraînement | `L03.aa` (provisoire) |
| `L03.uu` | تُو | tū | fiche ت : voyelle longue | syllabe d'entraînement | `L03.uu` (provisoire) |
| `L03.ii` | تِي | tī | fiche ت : voyelle longue | syllabe d'entraînement | `L03.ii` (provisoire) |
| `L04.aa` | ثَا | thā | fiche ث : voyelle longue | syllabe d'entraînement | `L04.aa` (provisoire) |
| `L04.uu` | ثُو | thū | fiche ث : voyelle longue | syllabe d'entraînement | `L04.uu` (provisoire) |
| `L04.ii` | ثِي | thī | fiche ث : voyelle longue | syllabe d'entraînement | `L04.ii` (provisoire) |
| `L05.aa` | جَا | jā | fiche ج : voyelle longue | syllabe d'entraînement | `L05.aa` (provisoire) |
| `L05.uu` | جُو | jū | fiche ج : voyelle longue | syllabe d'entraînement | `L05.uu` (provisoire) |
| `L05.ii` | جِي | jī | fiche ج : voyelle longue | syllabe d'entraînement | `L05.ii` (provisoire) |
| `L06.aa` | حَا | ḥā | fiche ح : voyelle longue | syllabe d'entraînement | `L06.aa` (provisoire) |
| `L06.uu` | حُو | ḥū | fiche ح : voyelle longue | syllabe d'entraînement | `L06.uu` (provisoire) |
| `L06.ii` | حِي | ḥī | fiche ح : voyelle longue | syllabe d'entraînement | `L06.ii` (provisoire) |
| `L07.aa` | خَا | khā | fiche خ : voyelle longue | syllabe d'entraînement | `L07.aa` (provisoire) |
| `L07.uu` | خُو | khū | fiche خ : voyelle longue | syllabe d'entraînement | `L07.uu` (provisoire) |
| `L07.ii` | خِي | khī | fiche خ : voyelle longue | syllabe d'entraînement | `L07.ii` (provisoire) |
| `L08.aa` | دَا | dā | fiche د : voyelle longue | syllabe d'entraînement | `L08.aa` (provisoire) |
| `L08.uu` | دُو | dū | fiche د : voyelle longue | syllabe d'entraînement | `L08.uu` (provisoire) |
| `L08.ii` | دِي | dī | fiche د : voyelle longue | syllabe d'entraînement | `L08.ii` (provisoire) |
| `L09.aa` | ذَا | dhā | fiche ذ : voyelle longue | syllabe d'entraînement | `L09.aa` (provisoire) |
| `L09.uu` | ذُو | dhū | fiche ذ : voyelle longue | syllabe d'entraînement | `L09.uu` (provisoire) |
| `L09.ii` | ذِي | dhī | fiche ذ : voyelle longue | syllabe d'entraînement | `L09.ii` (provisoire) |
| `L10.aa` | رَا | rā | fiche ر : voyelle longue | syllabe d'entraînement | `L10.aa` (provisoire) |
| `L10.uu` | رُو | rū | fiche ر : voyelle longue | syllabe d'entraînement | `L10.uu` (provisoire) |
| `L10.ii` | رِي | rī | fiche ر : voyelle longue | syllabe d'entraînement | `L10.ii` (provisoire) |
| `L11.aa` | زَا | zā | fiche ز : voyelle longue | syllabe d'entraînement | `L11.aa` (provisoire) |
| `L11.uu` | زُو | zū | fiche ز : voyelle longue | syllabe d'entraînement | `L11.uu` (provisoire) |
| `L11.ii` | زِي | zī | fiche ز : voyelle longue | syllabe d'entraînement | `L11.ii` (provisoire) |
| `L12.aa` | سَا | sā | fiche س : voyelle longue | syllabe d'entraînement | `L12.aa` (provisoire) |
| `L12.uu` | سُو | sū | fiche س : voyelle longue | syllabe d'entraînement | `L12.uu` (provisoire) |
| `L12.ii` | سِي | sī | fiche س : voyelle longue | syllabe d'entraînement | `L12.ii` (provisoire) |
| `L13.aa` | شَا | shā | fiche ش : voyelle longue | syllabe d'entraînement | `L13.aa` (provisoire) |
| `L13.uu` | شُو | shū | fiche ش : voyelle longue | syllabe d'entraînement | `L13.uu` (provisoire) |
| `L13.ii` | شِي | shī | fiche ش : voyelle longue | syllabe d'entraînement | `L13.ii` (provisoire) |
| `L14.aa` | صَا | ṣā | fiche ص : voyelle longue | syllabe d'entraînement | `L14.aa` (provisoire) |
| `L14.uu` | صُو | ṣū | fiche ص : voyelle longue | syllabe d'entraînement | `L14.uu` (provisoire) |
| `L14.ii` | صِي | ṣī | fiche ص : voyelle longue | syllabe d'entraînement | `L14.ii` (provisoire) |
| `L15.aa` | ضَا | ḍā | fiche ض : voyelle longue | syllabe d'entraînement | `L15.aa` (provisoire) |
| `L15.uu` | ضُو | ḍū | fiche ض : voyelle longue | syllabe d'entraînement | `L15.uu` (provisoire) |
| `L15.ii` | ضِي | ḍī | fiche ض : voyelle longue | syllabe d'entraînement | `L15.ii` (provisoire) |
| `L16.aa` | طَا | ṭā | fiche ط : voyelle longue | syllabe d'entraînement | `L16.aa` (provisoire) |
| `L16.uu` | طُو | ṭū | fiche ط : voyelle longue | syllabe d'entraînement | `L16.uu` (provisoire) |
| `L16.ii` | طِي | ṭī | fiche ط : voyelle longue | syllabe d'entraînement | `L16.ii` (provisoire) |
| `L17.aa` | ظَا | ẓā | fiche ظ : voyelle longue | syllabe d'entraînement | `L17.aa` (provisoire) |
| `L17.uu` | ظُو | ẓū | fiche ظ : voyelle longue | syllabe d'entraînement | `L17.uu` (provisoire) |
| `L17.ii` | ظِي | ẓī | fiche ظ : voyelle longue | syllabe d'entraînement | `L17.ii` (provisoire) |
| `L18.aa` | عَا | ʿā | fiche ع : voyelle longue | syllabe d'entraînement | `L18.aa` (provisoire) |
| `L18.uu` | عُو | ʿū | fiche ع : voyelle longue | syllabe d'entraînement | `L18.uu` (provisoire) |
| `L18.ii` | عِي | ʿī | fiche ع : voyelle longue | syllabe d'entraînement | `L18.ii` (provisoire) |
| `L19.aa` | غَا | ghā | fiche غ : voyelle longue | syllabe d'entraînement | `L19.aa` (provisoire) |
| `L19.uu` | غُو | ghū | fiche غ : voyelle longue | syllabe d'entraînement | `L19.uu` (provisoire) |
| `L19.ii` | غِي | ghī | fiche غ : voyelle longue | syllabe d'entraînement | `L19.ii` (provisoire) |
| `L20.aa` | فَا | fā | fiche ف : voyelle longue | syllabe d'entraînement | `L20.aa` (provisoire) |
| `L20.uu` | فُو | fū | fiche ف : voyelle longue | syllabe d'entraînement | `L20.uu` (provisoire) |
| `L20.ii` | فِي | fī | fiche ف : voyelle longue | syllabe d'entraînement | `L20.ii` (provisoire) |
| `L21.aa` | قَا | qā | fiche ق : voyelle longue | syllabe d'entraînement | `L21.aa` (provisoire) |
| `L21.uu` | قُو | qū | fiche ق : voyelle longue | syllabe d'entraînement | `L21.uu` (provisoire) |
| `L21.ii` | قِي | qī | fiche ق : voyelle longue | syllabe d'entraînement | `L21.ii` (provisoire) |
| `L22.aa` | كَا | kā | fiche ك : voyelle longue | syllabe d'entraînement | `L22.aa` (provisoire) |
| `L22.uu` | كُو | kū | fiche ك : voyelle longue | syllabe d'entraînement | `L22.uu` (provisoire) |
| `L22.ii` | كِي | kī | fiche ك : voyelle longue | syllabe d'entraînement | `L22.ii` (provisoire) |
| `L23.aa` | لَا | lā | fiche ل : voyelle longue | syllabe d'entraînement | `L23.aa` (provisoire) |
| `L23.uu` | لُو | lū | fiche ل : voyelle longue | syllabe d'entraînement | `L23.uu` (provisoire) |
| `L23.ii` | لِي | lī | fiche ل : voyelle longue | syllabe d'entraînement | `L23.ii` (provisoire) |
| `L24.aa` | مَا | mā | fiche م : voyelle longue | syllabe d'entraînement | `L24.aa` (provisoire) |
| `L24.uu` | مُو | mū | fiche م : voyelle longue | syllabe d'entraînement | `L24.uu` (provisoire) |
| `L24.ii` | مِي | mī | fiche م : voyelle longue | syllabe d'entraînement | `L24.ii` (provisoire) |
| `L25.aa` | نَا | nā | fiche ن : voyelle longue | syllabe d'entraînement | `L25.aa` (provisoire) |
| `L25.uu` | نُو | nū | fiche ن : voyelle longue | syllabe d'entraînement | `L25.uu` (provisoire) |
| `L25.ii` | نِي | nī | fiche ن : voyelle longue | syllabe d'entraînement | `L25.ii` (provisoire) |
| `L26.aa` | هَا | hā | fiche ه : voyelle longue | syllabe d'entraînement | `L26.aa` (provisoire) |
| `L26.uu` | هُو | hū | fiche ه : voyelle longue | syllabe d'entraînement | `L26.uu` (provisoire) |
| `L26.ii` | هِي | hī | fiche ه : voyelle longue | syllabe d'entraînement | `L26.ii` (provisoire) |
| `L27.aa` | وَا | wā | fiche و : voyelle longue | syllabe d'entraînement | `L27.aa` (provisoire) |
| `L27.uu` | وُو | wū | fiche و : voyelle longue | syllabe d'entraînement | `L27.uu` (provisoire) |
| `L27.ii` | وِي | wī | fiche و : voyelle longue | syllabe d'entraînement | `L27.ii` (provisoire) |
| `L28.aa` | يَا | yā | fiche ي : voyelle longue | syllabe d'entraînement | `L28.aa` (provisoire) |
| `L28.uu` | يُو | yū | fiche ي : voyelle longue | syllabe d'entraînement | `L28.uu` (provisoire) |
| `L28.ii` | يِي | yī | fiche ي : voyelle longue | syllabe d'entraînement | `L28.ii` (provisoire) |

## Rang 4 : soukoun en contexte

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `L02.ska` | أَبْ | ab | fiche ب : soukoun après une voyelle | syllabe d'entraînement | `L02.as` (provisoire) |
| `L02.sku` | أُبْ | ub | fiche ب : soukoun après une voyelle | syllabe d'entraînement | `L02.us` (provisoire) |
| `L02.ski` | إِبْ | ib | fiche ب : soukoun après une voyelle | syllabe d'entraînement | `L02.is` (provisoire) |
| `L03.ska` | أَتْ | at | fiche ت : soukoun après une voyelle | syllabe d'entraînement | `L03.as` (provisoire) |
| `L03.sku` | أُتْ | ut | fiche ت : soukoun après une voyelle | syllabe d'entraînement | `L03.us` (provisoire) |
| `L03.ski` | إِتْ | it | fiche ت : soukoun après une voyelle | syllabe d'entraînement | `L03.is` (provisoire) |
| `L04.ska` | أَثْ | ath | fiche ث : soukoun après une voyelle | syllabe d'entraînement | `L04.as` (provisoire) |
| `L04.sku` | أُثْ | uth | fiche ث : soukoun après une voyelle | syllabe d'entraînement | `L04.us` (provisoire) |
| `L04.ski` | إِثْ | ith | fiche ث : soukoun après une voyelle | syllabe d'entraînement | `L04.is` (provisoire) |
| `L05.ska` | أَجْ | aj | fiche ج : soukoun après une voyelle | syllabe d'entraînement | `L05.as` (provisoire) |
| `L05.sku` | أُجْ | uj | fiche ج : soukoun après une voyelle | syllabe d'entraînement | `L05.us` (provisoire) |
| `L05.ski` | إِجْ | ij | fiche ج : soukoun après une voyelle | syllabe d'entraînement | `L05.is` (provisoire) |
| `L06.ska` | أَحْ | aḥ | fiche ح : soukoun après une voyelle | syllabe d'entraînement | `L06.as` (provisoire) |
| `L06.sku` | أُحْ | uḥ | fiche ح : soukoun après une voyelle | syllabe d'entraînement | `L06.us` (provisoire) |
| `L06.ski` | إِحْ | iḥ | fiche ح : soukoun après une voyelle | syllabe d'entraînement | `L06.is` (provisoire) |
| `L07.ska` | أَخْ | akh | fiche خ : soukoun après une voyelle | syllabe d'entraînement | `L07.as` (provisoire) |
| `L07.sku` | أُخْ | ukh | fiche خ : soukoun après une voyelle | syllabe d'entraînement | `L07.us` (provisoire) |
| `L07.ski` | إِخْ | ikh | fiche خ : soukoun après une voyelle | syllabe d'entraînement | `L07.is` (provisoire) |
| `L08.ska` | أَدْ | ad | fiche د : soukoun après une voyelle | syllabe d'entraînement | `L08.as` (provisoire) |
| `L08.sku` | أُدْ | ud | fiche د : soukoun après une voyelle | syllabe d'entraînement | `L08.us` (provisoire) |
| `L08.ski` | إِدْ | id | fiche د : soukoun après une voyelle | syllabe d'entraînement | `L08.is` (provisoire) |
| `L09.ska` | أَذْ | adh | fiche ذ : soukoun après une voyelle | syllabe d'entraînement | `L09.as` (provisoire) |
| `L09.sku` | أُذْ | udh | fiche ذ : soukoun après une voyelle | syllabe d'entraînement | `L09.us` (provisoire) |
| `L09.ski` | إِذْ | idh | fiche ذ : soukoun après une voyelle | syllabe d'entraînement | `L09.is` (provisoire) |
| `L10.ska` | أَرْ | ar | fiche ر : soukoun après une voyelle | syllabe d'entraînement | `L10.as` (provisoire) |
| `L10.sku` | أُرْ | ur | fiche ر : soukoun après une voyelle | syllabe d'entraînement | `L10.us` (provisoire) |
| `L10.ski` | إِرْ | ir | fiche ر : soukoun après une voyelle | syllabe d'entraînement | `L10.is` (provisoire) |
| `L11.ska` | أَزْ | az | fiche ز : soukoun après une voyelle | syllabe d'entraînement | `L11.as` (provisoire) |
| `L11.sku` | أُزْ | uz | fiche ز : soukoun après une voyelle | syllabe d'entraînement | `L11.us` (provisoire) |
| `L11.ski` | إِزْ | iz | fiche ز : soukoun après une voyelle | syllabe d'entraînement | `L11.is` (provisoire) |
| `L12.ska` | أَسْ | as | fiche س : soukoun après une voyelle | syllabe d'entraînement | `L12.as` (provisoire) |
| `L12.sku` | أُسْ | us | fiche س : soukoun après une voyelle | syllabe d'entraînement | `L12.us` (provisoire) |
| `L12.ski` | إِسْ | is | fiche س : soukoun après une voyelle | syllabe d'entraînement | `L12.is` (provisoire) |
| `L13.ska` | أَشْ | ash | fiche ش : soukoun après une voyelle | syllabe d'entraînement | `L13.as` (provisoire) |
| `L13.sku` | أُشْ | ush | fiche ش : soukoun après une voyelle | syllabe d'entraînement | `L13.us` (provisoire) |
| `L13.ski` | إِشْ | ish | fiche ش : soukoun après une voyelle | syllabe d'entraînement | `L13.is` (provisoire) |
| `L14.ska` | أَصْ | aṣ | fiche ص : soukoun après une voyelle | syllabe d'entraînement | `L14.as` (provisoire) |
| `L14.sku` | أُصْ | uṣ | fiche ص : soukoun après une voyelle | syllabe d'entraînement | `L14.us` (provisoire) |
| `L14.ski` | إِصْ | iṣ | fiche ص : soukoun après une voyelle | syllabe d'entraînement | `L14.is` (provisoire) |
| `L15.ska` | أَضْ | aḍ | fiche ض : soukoun après une voyelle | syllabe d'entraînement | `L15.as` (provisoire) |
| `L15.sku` | أُضْ | uḍ | fiche ض : soukoun après une voyelle | syllabe d'entraînement | `L15.us` (provisoire) |
| `L15.ski` | إِضْ | iḍ | fiche ض : soukoun après une voyelle | syllabe d'entraînement | `L15.is` (provisoire) |
| `L16.ska` | أَطْ | aṭ | fiche ط : soukoun après une voyelle | syllabe d'entraînement | `L16.as` (provisoire) |
| `L16.sku` | أُطْ | uṭ | fiche ط : soukoun après une voyelle | syllabe d'entraînement | `L16.us` (provisoire) |
| `L16.ski` | إِطْ | iṭ | fiche ط : soukoun après une voyelle | syllabe d'entraînement | `L16.is` (provisoire) |
| `L17.ska` | أَظْ | aẓ | fiche ظ : soukoun après une voyelle | syllabe d'entraînement | `L17.as` (provisoire) |
| `L17.sku` | أُظْ | uẓ | fiche ظ : soukoun après une voyelle | syllabe d'entraînement | `L17.us` (provisoire) |
| `L17.ski` | إِظْ | iẓ | fiche ظ : soukoun après une voyelle | syllabe d'entraînement | `L17.is` (provisoire) |
| `L18.ska` | أَعْ | aʿ | fiche ع : soukoun après une voyelle | syllabe d'entraînement | `L18.as` (provisoire) |
| `L18.sku` | أُعْ | uʿ | fiche ع : soukoun après une voyelle | syllabe d'entraînement | `L18.us` (provisoire) |
| `L18.ski` | إِعْ | iʿ | fiche ع : soukoun après une voyelle | syllabe d'entraînement | `L18.is` (provisoire) |
| `L19.ska` | أَغْ | agh | fiche غ : soukoun après une voyelle | syllabe d'entraînement | `L19.as` (provisoire) |
| `L19.sku` | أُغْ | ugh | fiche غ : soukoun après une voyelle | syllabe d'entraînement | `L19.us` (provisoire) |
| `L19.ski` | إِغْ | igh | fiche غ : soukoun après une voyelle | syllabe d'entraînement | `L19.is` (provisoire) |
| `L20.ska` | أَفْ | af | fiche ف : soukoun après une voyelle | syllabe d'entraînement | `L20.as` (provisoire) |
| `L20.sku` | أُفْ | uf | fiche ف : soukoun après une voyelle | syllabe d'entraînement | `L20.us` (provisoire) |
| `L20.ski` | إِفْ | if | fiche ف : soukoun après une voyelle | syllabe d'entraînement | `L20.is` (provisoire) |
| `L21.ska` | أَقْ | aq | fiche ق : soukoun après une voyelle | syllabe d'entraînement | `L21.as` (provisoire) |
| `L21.sku` | أُقْ | uq | fiche ق : soukoun après une voyelle | syllabe d'entraînement | `L21.us` (provisoire) |
| `L21.ski` | إِقْ | iq | fiche ق : soukoun après une voyelle | syllabe d'entraînement | `L21.is` (provisoire) |
| `L22.ska` | أَكْ | ak | fiche ك : soukoun après une voyelle | syllabe d'entraînement | `L22.as` (provisoire) |
| `L22.sku` | أُكْ | uk | fiche ك : soukoun après une voyelle | syllabe d'entraînement | `L22.us` (provisoire) |
| `L22.ski` | إِكْ | ik | fiche ك : soukoun après une voyelle | syllabe d'entraînement | `L22.is` (provisoire) |
| `L23.ska` | أَلْ | al | fiche ل : soukoun après une voyelle | syllabe d'entraînement | `L23.as` (provisoire) |
| `L23.sku` | أُلْ | ul | fiche ل : soukoun après une voyelle | syllabe d'entraînement | `L23.us` (provisoire) |
| `L23.ski` | إِلْ | il | fiche ل : soukoun après une voyelle | syllabe d'entraînement | `L23.is` (provisoire) |
| `L24.ska` | أَمْ | am | fiche م : soukoun après une voyelle | syllabe d'entraînement | `L24.as` (provisoire) |
| `L24.sku` | أُمْ | um | fiche م : soukoun après une voyelle | syllabe d'entraînement | `L24.us` (provisoire) |
| `L24.ski` | إِمْ | im | fiche م : soukoun après une voyelle | syllabe d'entraînement | `L24.is` (provisoire) |
| `L25.ska` | أَنْ | an | fiche ن : soukoun après une voyelle | syllabe d'entraînement | `L25.as` (provisoire) |
| `L25.sku` | أُنْ | un | fiche ن : soukoun après une voyelle | syllabe d'entraînement | `L25.us` (provisoire) |
| `L25.ski` | إِنْ | in | fiche ن : soukoun après une voyelle | syllabe d'entraînement | `L25.is` (provisoire) |
| `L26.ska` | أَهْ | ah | fiche ه : soukoun après une voyelle | syllabe d'entraînement | `L26.as` (provisoire) |
| `L26.sku` | أُهْ | uh | fiche ه : soukoun après une voyelle | syllabe d'entraînement | `L26.us` (provisoire) |
| `L26.ski` | إِهْ | ih | fiche ه : soukoun après une voyelle | syllabe d'entraînement | `L26.is` (provisoire) |
| `L27.ska` | أَوْ | aw | fiche و : soukoun après une voyelle | syllabe d'entraînement | `L27.as` (provisoire) |
| `L27.sku` | أُوْ | uw | fiche و : soukoun après une voyelle | syllabe d'entraînement | `L27.us` (provisoire) |
| `L27.ski` | إِوْ | iw | fiche و : soukoun après une voyelle | syllabe d'entraînement | `L27.is` (provisoire) |
| `L28.ska` | أَيْ | ay | fiche ي : soukoun après une voyelle | syllabe d'entraînement | `L28.as` (provisoire) |
| `L28.sku` | أُيْ | uy | fiche ي : soukoun après une voyelle | syllabe d'entraînement | `L28.us` (provisoire) |
| `L28.ski` | إِيْ | iy | fiche ي : soukoun après une voyelle | syllabe d'entraînement | `L28.is` (provisoire) |

## Rang 5 : tanwīn et chadda

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `L02.twun` | بٌ | bun | fiche ب : tanwīn | syllabe d'entraînement | `L02.un` (provisoire) |
| `L02.twan` | بًا | ban | fiche ب : tanwīn | syllabe d'entraînement | `L02.an` (provisoire) |
| `L02.twin` | بٍ | bin | fiche ب : tanwīn | syllabe d'entraînement | `L02.in` (provisoire) |
| `L02.ch` | أَبَّ | abba | fiche ب : chadda | syllabe d'entraînement | `L02.ac` (provisoire) |
| `L03.twun` | تٌ | tun | fiche ت : tanwīn | syllabe d'entraînement | `L03.un` (provisoire) |
| `L03.twan` | تًا | tan | fiche ت : tanwīn | syllabe d'entraînement | `L03.an` (provisoire) |
| `L03.twin` | تٍ | tin | fiche ت : tanwīn | syllabe d'entraînement | `L03.in` (provisoire) |
| `L03.ch` | أَتَّ | atta | fiche ت : chadda | syllabe d'entraînement | `L03.ac` (provisoire) |
| `L04.twun` | ثٌ | thun | fiche ث : tanwīn | syllabe d'entraînement | `L04.un` (provisoire) |
| `L04.twan` | ثًا | than | fiche ث : tanwīn | syllabe d'entraînement | `L04.an` (provisoire) |
| `L04.twin` | ثٍ | thin | fiche ث : tanwīn | syllabe d'entraînement | `L04.in` (provisoire) |
| `L04.ch` | أَثَّ | aththa | fiche ث : chadda | syllabe d'entraînement | `L04.ac` (provisoire) |
| `L05.twun` | جٌ | jun | fiche ج : tanwīn | syllabe d'entraînement | `L05.un` (provisoire) |
| `L05.twan` | جًا | jan | fiche ج : tanwīn | syllabe d'entraînement | `L05.an` (provisoire) |
| `L05.twin` | جٍ | jin | fiche ج : tanwīn | syllabe d'entraînement | `L05.in` (provisoire) |
| `L05.ch` | أَجَّ | ajja | fiche ج : chadda | syllabe d'entraînement | `L05.ac` (provisoire) |
| `L06.twun` | حٌ | ḥun | fiche ح : tanwīn | syllabe d'entraînement | `L06.un` (provisoire) |
| `L06.twan` | حًا | ḥan | fiche ح : tanwīn | syllabe d'entraînement | `L06.an` (provisoire) |
| `L06.twin` | حٍ | ḥin | fiche ح : tanwīn | syllabe d'entraînement | `L06.in` (provisoire) |
| `L06.ch` | أَحَّ | aḥḥa | fiche ح : chadda | syllabe d'entraînement | `L06.ac` (provisoire) |
| `L07.twun` | خٌ | khun | fiche خ : tanwīn | syllabe d'entraînement | `L07.un` (provisoire) |
| `L07.twan` | خًا | khan | fiche خ : tanwīn | syllabe d'entraînement | `L07.an` (provisoire) |
| `L07.twin` | خٍ | khin | fiche خ : tanwīn | syllabe d'entraînement | `L07.in` (provisoire) |
| `L07.ch` | أَخَّ | akhkha | fiche خ : chadda | syllabe d'entraînement | `L07.ac` (provisoire) |
| `L08.twun` | دٌ | dun | fiche د : tanwīn | syllabe d'entraînement | `L08.un` (provisoire) |
| `L08.twan` | دًا | dan | fiche د : tanwīn | syllabe d'entraînement | `L08.an` (provisoire) |
| `L08.twin` | دٍ | din | fiche د : tanwīn | syllabe d'entraînement | `L08.in` (provisoire) |
| `L08.ch` | أَدَّ | adda | fiche د : chadda | syllabe d'entraînement | `L08.ac` (provisoire) |
| `L09.twun` | ذٌ | dhun | fiche ذ : tanwīn | syllabe d'entraînement | `L09.un` (provisoire) |
| `L09.twan` | ذًا | dhan | fiche ذ : tanwīn | syllabe d'entraînement | `L09.an` (provisoire) |
| `L09.twin` | ذٍ | dhin | fiche ذ : tanwīn | syllabe d'entraînement | `L09.in` (provisoire) |
| `L09.ch` | أَذَّ | adhdha | fiche ذ : chadda | syllabe d'entraînement | `L09.ac` (provisoire) |
| `L10.twun` | رٌ | run | fiche ر : tanwīn | syllabe d'entraînement | `L10.un` (provisoire) |
| `L10.twan` | رًا | ran | fiche ر : tanwīn | syllabe d'entraînement | `L10.an` (provisoire) |
| `L10.twin` | رٍ | rin | fiche ر : tanwīn | syllabe d'entraînement | `L10.in` (provisoire) |
| `L10.ch` | أَرَّ | arra | fiche ر : chadda | syllabe d'entraînement | `L10.ac` (provisoire) |
| `L11.twun` | زٌ | zun | fiche ز : tanwīn | syllabe d'entraînement | `L11.un` (provisoire) |
| `L11.twan` | زًا | zan | fiche ز : tanwīn | syllabe d'entraînement | `L11.an` (provisoire) |
| `L11.twin` | زٍ | zin | fiche ز : tanwīn | syllabe d'entraînement | `L11.in` (provisoire) |
| `L11.ch` | أَزَّ | azza | fiche ز : chadda | syllabe d'entraînement | `L11.ac` (provisoire) |
| `L12.twun` | سٌ | sun | fiche س : tanwīn | syllabe d'entraînement | `L12.un` (provisoire) |
| `L12.twan` | سًا | san | fiche س : tanwīn | syllabe d'entraînement | `L12.an` (provisoire) |
| `L12.twin` | سٍ | sin | fiche س : tanwīn | syllabe d'entraînement | `L12.in` (provisoire) |
| `L12.ch` | أَسَّ | assa | fiche س : chadda | syllabe d'entraînement | `L12.ac` (provisoire) |
| `L13.twun` | شٌ | shun | fiche ش : tanwīn | syllabe d'entraînement | `L13.un` (provisoire) |
| `L13.twan` | شًا | shan | fiche ش : tanwīn | syllabe d'entraînement | `L13.an` (provisoire) |
| `L13.twin` | شٍ | shin | fiche ش : tanwīn | syllabe d'entraînement | `L13.in` (provisoire) |
| `L13.ch` | أَشَّ | ashsha | fiche ش : chadda | syllabe d'entraînement | `L13.ac` (provisoire) |
| `L14.twun` | صٌ | ṣun | fiche ص : tanwīn | syllabe d'entraînement | `L14.un` (provisoire) |
| `L14.twan` | صًا | ṣan | fiche ص : tanwīn | syllabe d'entraînement | `L14.an` (provisoire) |
| `L14.twin` | صٍ | ṣin | fiche ص : tanwīn | syllabe d'entraînement | `L14.in` (provisoire) |
| `L14.ch` | أَصَّ | aṣṣa | fiche ص : chadda | syllabe d'entraînement | `L14.ac` (provisoire) |
| `L15.twun` | ضٌ | ḍun | fiche ض : tanwīn | syllabe d'entraînement | `L15.un` (provisoire) |
| `L15.twan` | ضًا | ḍan | fiche ض : tanwīn | syllabe d'entraînement | `L15.an` (provisoire) |
| `L15.twin` | ضٍ | ḍin | fiche ض : tanwīn | syllabe d'entraînement | `L15.in` (provisoire) |
| `L15.ch` | أَضَّ | aḍḍa | fiche ض : chadda | syllabe d'entraînement | `L15.ac` (provisoire) |
| `L16.twun` | طٌ | ṭun | fiche ط : tanwīn | syllabe d'entraînement | `L16.un` (provisoire) |
| `L16.twan` | طًا | ṭan | fiche ط : tanwīn | syllabe d'entraînement | `L16.an` (provisoire) |
| `L16.twin` | طٍ | ṭin | fiche ط : tanwīn | syllabe d'entraînement | `L16.in` (provisoire) |
| `L16.ch` | أَطَّ | aṭṭa | fiche ط : chadda | syllabe d'entraînement | `L16.ac` (provisoire) |
| `L17.twun` | ظٌ | ẓun | fiche ظ : tanwīn | syllabe d'entraînement | `L17.un` (provisoire) |
| `L17.twan` | ظًا | ẓan | fiche ظ : tanwīn | syllabe d'entraînement | `L17.an` (provisoire) |
| `L17.twin` | ظٍ | ẓin | fiche ظ : tanwīn | syllabe d'entraînement | `L17.in` (provisoire) |
| `L17.ch` | أَظَّ | aẓẓa | fiche ظ : chadda | syllabe d'entraînement | `L17.ac` (provisoire) |
| `L18.twun` | عٌ | ʿun | fiche ع : tanwīn | syllabe d'entraînement | `L18.un` (provisoire) |
| `L18.twan` | عًا | ʿan | fiche ع : tanwīn | syllabe d'entraînement | `L18.an` (provisoire) |
| `L18.twin` | عٍ | ʿin | fiche ع : tanwīn | syllabe d'entraînement | `L18.in` (provisoire) |
| `L18.ch` | أَعَّ | aʿʿa | fiche ع : chadda | syllabe d'entraînement | `L18.ac` (provisoire) |
| `L19.twun` | غٌ | ghun | fiche غ : tanwīn | syllabe d'entraînement | `L19.un` (provisoire) |
| `L19.twan` | غًا | ghan | fiche غ : tanwīn | syllabe d'entraînement | `L19.an` (provisoire) |
| `L19.twin` | غٍ | ghin | fiche غ : tanwīn | syllabe d'entraînement | `L19.in` (provisoire) |
| `L19.ch` | أَغَّ | aghgha | fiche غ : chadda | syllabe d'entraînement | `L19.ac` (provisoire) |
| `L20.twun` | فٌ | fun | fiche ف : tanwīn | syllabe d'entraînement | `L20.un` (provisoire) |
| `L20.twan` | فًا | fan | fiche ف : tanwīn | syllabe d'entraînement | `L20.an` (provisoire) |
| `L20.twin` | فٍ | fin | fiche ف : tanwīn | syllabe d'entraînement | `L20.in` (provisoire) |
| `L20.ch` | أَفَّ | affa | fiche ف : chadda | syllabe d'entraînement | `L20.ac` (provisoire) |
| `L21.twun` | قٌ | qun | fiche ق : tanwīn | syllabe d'entraînement | `L21.un` (provisoire) |
| `L21.twan` | قًا | qan | fiche ق : tanwīn | syllabe d'entraînement | `L21.an` (provisoire) |
| `L21.twin` | قٍ | qin | fiche ق : tanwīn | syllabe d'entraînement | `L21.in` (provisoire) |
| `L21.ch` | أَقَّ | aqqa | fiche ق : chadda | syllabe d'entraînement | `L21.ac` (provisoire) |
| `L22.twun` | كٌ | kun | fiche ك : tanwīn | syllabe d'entraînement | `L22.un` (provisoire) |
| `L22.twan` | كًا | kan | fiche ك : tanwīn | syllabe d'entraînement | `L22.an` (provisoire) |
| `L22.twin` | كٍ | kin | fiche ك : tanwīn | syllabe d'entraînement | `L22.in` (provisoire) |
| `L22.ch` | أَكَّ | akka | fiche ك : chadda | syllabe d'entraînement | `L22.ac` (provisoire) |
| `L23.twun` | لٌ | lun | fiche ل : tanwīn | syllabe d'entraînement | `L23.un` (provisoire) |
| `L23.twan` | لًا | lan | fiche ل : tanwīn | syllabe d'entraînement | `L23.an` (provisoire) |
| `L23.twin` | لٍ | lin | fiche ل : tanwīn | syllabe d'entraînement | `L23.in` (provisoire) |
| `L23.ch` | أَلَّ | alla | fiche ل : chadda | syllabe d'entraînement | `L23.ac` (provisoire) |
| `L24.twun` | مٌ | mun | fiche م : tanwīn | syllabe d'entraînement | `L24.un` (provisoire) |
| `L24.twan` | مًا | man | fiche م : tanwīn | syllabe d'entraînement | `L24.an` (provisoire) |
| `L24.twin` | مٍ | min | fiche م : tanwīn | syllabe d'entraînement | `L24.in` (provisoire) |
| `L24.ch` | أَمَّ | amma | fiche م : chadda | syllabe d'entraînement | `L24.ac` (provisoire) |
| `L25.twun` | نٌ | nun | fiche ن : tanwīn | syllabe d'entraînement | `L25.un` (provisoire) |
| `L25.twan` | نًا | nan | fiche ن : tanwīn | syllabe d'entraînement | `L25.an` (provisoire) |
| `L25.twin` | نٍ | nin | fiche ن : tanwīn | syllabe d'entraînement | `L25.in` (provisoire) |
| `L25.ch` | أَنَّ | anna | fiche ن : chadda | syllabe d'entraînement | `L25.ac` (provisoire) |
| `L26.twun` | هٌ | hun | fiche ه : tanwīn | syllabe d'entraînement | `L26.un` (provisoire) |
| `L26.twan` | هًا | han | fiche ه : tanwīn | syllabe d'entraînement | `L26.an` (provisoire) |
| `L26.twin` | هٍ | hin | fiche ه : tanwīn | syllabe d'entraînement | `L26.in` (provisoire) |
| `L26.ch` | أَهَّ | ahha | fiche ه : chadda | syllabe d'entraînement | `L26.ac` (provisoire) |
| `L27.twun` | وٌ | wun | fiche و : tanwīn | syllabe d'entraînement | `L27.un` (provisoire) |
| `L27.twan` | وًا | wan | fiche و : tanwīn | syllabe d'entraînement | `L27.an` (provisoire) |
| `L27.twin` | وٍ | win | fiche و : tanwīn | syllabe d'entraînement | `L27.in` (provisoire) |
| `L27.ch` | أَوَّ | awwa | fiche و : chadda | syllabe d'entraînement | `L27.ac` (provisoire) |
| `L28.twun` | يٌ | yun | fiche ي : tanwīn | syllabe d'entraînement | `L28.un` (provisoire) |
| `L28.twan` | يًا | yan | fiche ي : tanwīn | syllabe d'entraînement | `L28.an` (provisoire) |
| `L28.twin` | يٍ | yin | fiche ي : tanwīn | syllabe d'entraînement | `L28.in` (provisoire) |
| `L28.ch` | أَيَّ | ayya | fiche ي : chadda | syllabe d'entraînement | `L28.ac` (provisoire) |

## Rang 6 : paires de sons proches, durée et gémination

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `C.ع-ء` | عَ / أَ | ʿa / a | contraste de sons proches (fiches ع et ء) | ordres V4, 5E ; livre audio T2 (paires) | `L18.a` + `L29.a` (provisoire) |
| `C.ك-ق` | كَ / قَ | ka / qa | contraste de sons proches (fiches ك et ق) | ordres V4, 5E ; livre audio T2 (paires) | `L22.a` + `L21.a` (provisoire) |
| `C.خ-ح` | خَ / حَ | kha / ḥa | contraste de sons proches (fiches خ et ح) | ordres V4, 5E ; livre audio T2 (paires) | `L07.a` + `L06.a` (provisoire) |
| `C.ح-ه` | حَ / هَ | ḥa / ha | contraste de sons proches (fiches ح et ه) | ordres V4, 5E ; livre audio T2 (paires) | `L06.a` + `L26.a` (provisoire) |
| `C.ذ-ظ` | ذَ / ظَ | dha / ẓa | contraste de sons proches (fiches ذ et ظ) | ordres V4, 5E ; livre audio T2 (paires) | `L09.a` + `L17.a` (provisoire) |
| `C.د-ض` | دَ / ضَ | da / ḍa | contraste de sons proches (fiches د et ض) | ordres V4, 5E ; livre audio T2 (paires) | `L08.a` + `L15.a` (provisoire) |
| `C.ت-ط` | تَ / طَ | ta / ṭa | contraste de sons proches (fiches ت et ط) | ordres V4, 5E ; livre audio T2 (paires) | `L03.a` + `L16.a` (provisoire) |
| `C.س-ص` | سَ / صَ | sa / ṣa | contraste de sons proches (fiches س et ص) | ordres V4, 5E ; livre audio T2 (paires) | `L12.a` + `L14.a` (provisoire) |
| `C.ذ-ز` | ذَ / زَ | dha / za | contraste de sons proches (fiches ذ et ز) | ordres V4, 5E ; livre audio T2 (paires) | `L09.a` + `L11.a` (provisoire) |
| `C.ث-س` | ثَ / سَ | tha / sa | contraste de sons proches (fiches ث et س) | ordres V4, 5E ; livre audio T2 (paires) | `L04.a` + `L12.a` (provisoire) |
| `C.duree` | بَ / بَا | ba / bā | durée : brève et longue | ordres V4, 5E | `L02.a` + `L02.aa` (provisoire) |
| `C.chadda` | أَبَ / أَبَّ | aba / abba | gémination : sans et avec chadda | ordres V4, 5E | sans fichier |

## Rang 7 : mots des leçons au format V4 (lent et naturel)

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `A-002.m.1` | ا | nom : alif ; allonge le a : بَا = bā | A-002 : mot de la leçon (alif : allonge le son a → ā) | relevé (mot imprimé) | `L01.nom` (provisoire) |
| `A-002.m.2` | و | nom : wāw | A-002 : mot de la leçon (wāw : allonge le son u → ū (se lit aussi w)) | relevé (mot imprimé) | `L27.nom` (provisoire) |
| `A-002.m.3` | ي | nom : yā' | A-002 : mot de la leçon (yā' : allonge le son i → ī (se lit aussi y)) | relevé (mot imprimé) | `L28.nom` (provisoire) |
| `A-003.m.4` | ب | nom : bā' | A-003 : mot de la leçon (bā' : le son b (un point dessous)) | relevé (mot imprimé) | `L02.nom` (provisoire) |
| `A-003.m.5` | ت | nom : tā' | A-003 : mot de la leçon (tā' : le son t (deux points dessus)) | relevé (mot imprimé) | `L03.nom` (provisoire) |
| `A-003.m.6` | ث | nom : thā' | A-003 : mot de la leçon (thā' : la pointe de la langue posée légèrement entre les dents, l'air passe sans que la gorge vibre (trois points dessus)) | relevé (mot imprimé) | `L04.nom` (provisoire) |
| `A-003.m.7` | وَاحِدٌ | wāḥidun | A-003 : mot de la leçon (un (١)) | relevé (mot imprimé) | `T3cdce2f89a` (provisoire) |
| `A-003.m.8` | اثْنَانِ | ithnāni | A-003 : mot de la leçon (deux (٢)) | relevé (mot imprimé) | `T5fad6a327e` (provisoire) |
| `A-003.m.9` | ثَلَاثَةٌ | thalāthatun | A-003 : mot de la leçon (trois (٣)) | relevé (mot imprimé) | `T8811b3146c` (provisoire) |
| `A-003.m.10` | أَرْبَعَةٌ | arbaʿatun | A-003 : mot de la leçon (quatre (٤)) | relevé (mot imprimé) | `T1cafda6cb2` (provisoire) |
| `A-003.m.11` | خَمْسَةٌ | khamsatun | A-003 : mot de la leçon (cinq (٥)) | relevé (mot imprimé) | `Td94c5fce41` (provisoire) |
| `A-003.m.12` | سِتَّةٌ | sittatun | A-003 : mot de la leçon (six (٦)) | relevé (mot imprimé) | `T4fd8c9c48b` (provisoire) |
| `A-004.m.13` | ج | nom : jīm | A-004 : mot de la leçon (jīm : le son dj de « djinn » (un point à l'intérieur)) | relevé (mot imprimé) | `L05.nom` (provisoire) |
| `A-004.m.14` | ح | nom : ḥā' | A-004 : mot de la leçon (ḥā' : un h soufflé du fond de la gorge, comme pour embuer une vitre (pas de point)) | relevé (mot imprimé) | `L06.nom` (provisoire) |
| `A-004.m.15` | خ | nom : khā' | A-004 : mot de la leçon (khā' : son rauque et soufflé, l'air frotte au fond du palais ; ce n'est pas un r (un point dessus)) | relevé (mot imprimé) | `L07.nom` (provisoire) |
| `A-005.m.16` | د | nom : dāl | A-005 : mot de la leçon (dāl : le son d (ne s'attache pas à la suivante)) | relevé (mot imprimé) | `L08.nom` (provisoire) |
| `A-005.m.17` | ذ | nom : dhāl | A-005 : mot de la leçon (dhāl : la même position que ث, mais la gorge vibre (un point dessus)) | relevé (mot imprimé) | `L09.nom` (provisoire) |
| `A-006.m.18` | ر | nom : rā' | A-006 : mot de la leçon (rā' : un r roulé du bout de la langue (ne s'attache pas à la suivante)) | relevé (mot imprimé) | `L10.nom` (provisoire) |
| `A-006.m.19` | ز | nom : zāy | A-006 : mot de la leçon (zāy : le son z (un point dessus)) | relevé (mot imprimé) | `L11.nom` (provisoire) |
| `A-007.m.20` | س | nom : sīn | A-007 : mot de la leçon (sīn : le son s) | relevé (mot imprimé) | `L12.nom` (provisoire) |
| `A-007.m.21` | ش | nom : shīn | A-007 : mot de la leçon (shīn : le son ch de « chat » (trois points dessus)) | relevé (mot imprimé) | `L13.nom` (provisoire) |
| `A-007.m.22` | سَبْعَةٌ | sabʿatun | A-007 : mot de la leçon (sept (٧)) | relevé (mot imprimé) | `T5ca324e6f3` (provisoire) |
| `A-007.m.23` | ثَمَانِيَةٌ | thamāniyatun | A-007 : mot de la leçon (huit (٨)) | relevé (mot imprimé) | `T76e3a2134a` (provisoire) |
| `A-007.m.24` | تِسْعَةٌ | tisʿatun | A-007 : mot de la leçon (neuf (٩)) | relevé (mot imprimé) | `T7b876c5b3b` (provisoire) |
| `A-007.m.25` | عَشَرَةٌ | ʿasharatun | A-007 : mot de la leçon (dix (١٠)) | relevé (mot imprimé) | `Tf4eaff663c` (provisoire) |
| `A-008.m.26` | ص | nom : ṣād | A-008 : mot de la leçon (ṣād : un s « épais », arrière de la langue relevé et reculé, son grave (pas de point)) | relevé (mot imprimé) | `L14.nom` (provisoire) |
| `A-008.m.27` | ض | nom : ḍād | A-008 : mot de la leçon (ḍād : un d « épais » (un point dessus)) | relevé (mot imprimé) | `L15.nom` (provisoire) |
| `A-009.m.28` | ط | nom : ṭā' | A-009 : mot de la leçon (ṭā' : un t « épais », langue contre le palais (pas de point)) | relevé (mot imprimé) | `L16.nom` (provisoire) |
| `A-009.m.29` | ظ | nom : ẓā' | A-009 : mot de la leçon (ẓā' : un dh « épais », langue entre les dents (un point dessus)) | relevé (mot imprimé) | `L17.nom` (provisoire) |
| `A-010.m.30` | ع | nom : ʿayn | A-010 : mot de la leçon (ʿayn : son du fond de la gorge, gorge serrée (pas de point)) | relevé (mot imprimé) | `L18.nom` (provisoire) |
| `A-010.m.31` | غ | nom : ghayn | A-010 : mot de la leçon (ghayn : un r grasseyé, comme le r parisien (un point dessus)) | relevé (mot imprimé) | `L19.nom` (provisoire) |
| `A-011.m.32` | ف | nom : fā' | A-011 : mot de la leçon (fā' : le son f (un point dessus)) | relevé (mot imprimé) | `L20.nom` (provisoire) |
| `A-011.m.33` | ق | nom : qāf | A-011 : mot de la leçon (qāf : un k prononcé tout au fond de la gorge (deux points dessus)) | relevé (mot imprimé) | `L21.nom` (provisoire) |
| `A-012.m.34` | ك | nom : kāf | A-012 : mot de la leçon (kāf : le son k ordinaire) | relevé (mot imprimé) | `L22.nom` (provisoire) |
| `A-012.m.35` | ل | nom : lām | A-012 : mot de la leçon (lām : le son l) | relevé (mot imprimé) | `L23.nom` (provisoire) |
| `A-013.m.36` | م | nom : mīm | A-013 : mot de la leçon (mīm : le son m) | relevé (mot imprimé) | `L24.nom` (provisoire) |
| `A-013.m.37` | ن | nom : nūn | A-013 : mot de la leçon (nūn : le son n (un point dessus)) | relevé (mot imprimé) | `L25.nom` (provisoire) |
| `A-013.m.38` | ى |  | A-013 : mot de la leçon (alif maqṣūra : un ā en fin de mot, écrit comme un yā' sans points) | relevé (mot imprimé) | `T22b8382cfd` (provisoire) |
| `A-014.m.39` | ه | nom : hā' | A-014 : mot de la leçon (hā' : un h léger que l'on entend : un simple souffle expiré) | relevé (mot imprimé) | `L26.nom` (provisoire) |
| `A-014.m.40` | ء | nom : hamza | A-014 : mot de la leçon (hamza : un petit coup de glotte, comme l'arrêt dans « oh ! oh ! ») | relevé (mot imprimé) | `L29.nom` (provisoire) |
| `A-015.m.41` | ة | h | A-015 : mot de la leçon (tā' marbūṭa : fin de mot, souvent féminine ; se lit t (h à la pause)) | relevé (mot imprimé) | `Td341b6f03f` (provisoire) |
| `B-001.m.42` | هَٰذَا | hādhā | B-001 : mot de la leçon (ceci, ce (proche)) | relevé (mot imprimé) | `T16e9e67d64` (provisoire) |
| `B-001.m.43` | مَا | mā | B-001 : mot de la leçon (que ?, qu'est-ce que ? (pour une chose)) | relevé (mot imprimé) | `L24.aa` (provisoire) |
| `B-001.m.44` | بَيْتٌ | baytun | B-001 : mot de la leçon (une maison) | relevé (mot imprimé) | `Tf681630e99` (provisoire) |
| `B-001.m.45` | مَسْجِدٌ | masjidun | B-001 : mot de la leçon (une mosquée) | relevé (mot imprimé) | `Tf5e111bd99` (provisoire) |
| `B-001.m.46` | بَابٌ | bābun | B-001 : mot de la leçon (une porte) | relevé (mot imprimé) | `Tb7831c1d13` (provisoire) |
| `B-001.m.47` | كِتَابٌ | kitābun | B-001 : mot de la leçon (un livre) | relevé (mot imprimé) | `Tedbacf7ab4` (provisoire) |
| `B-001.m.48` | قَلَمٌ | qalamun | B-001 : mot de la leçon (un stylo, un crayon) | relevé (mot imprimé) | `Tc5cd3bad9c` (provisoire) |
| `B-001.m.49` | مِفْتَاحٌ | miftāḥun | B-001 : mot de la leçon (une clé) | relevé (mot imprimé) | `A-004.e1.3` (provisoire) |
| `B-001.m.50` | مَكْتَبٌ | maktabun | B-001 : mot de la leçon (un bureau (le meuble, et aussi la pièce)) | relevé (mot imprimé) | `T9b5fb3903f` (provisoire) |
| `B-001.m.51` | سَرِيرٌ | sarīrun | B-001 : mot de la leçon (un lit) | relevé (mot imprimé) | `T9d18b957b2` (provisoire) |
| `B-001.m.52` | كُرْسِيٌّ | kursiyyun | B-001 : mot de la leçon (une chaise) | relevé (mot imprimé) | `Tf8c06dec51` (provisoire) |
| `B-001.m.53` | قَمِيصٌ | qamīṣun | B-001 : mot de la leçon (une chemise) | relevé (mot imprimé) | `T92aed13e0e` (provisoire) |
| `B-002.m.54` | نَعَمْ | naʿam | B-002 : mot de la leçon (oui) | relevé (mot imprimé) | `Tf7443118d6` (provisoire) |
| `B-002.m.55` | لَا | lā | B-002 : mot de la leçon (non) | relevé (mot imprimé) | `L23.aa` (provisoire) |
| `B-002.m.56` | مَنْ | man | B-002 : mot de la leçon (qui ? (pour une personne)) | relevé (mot imprimé) | `T2348694c3c` (provisoire) |
| `B-002.m.57` | رَجُلٌ | rajulun | B-002 : mot de la leçon (un homme) | relevé (mot imprimé) | `T44767a34bc` (provisoire) |
| `B-002.m.58` | وَلَدٌ | waladun | B-002 : mot de la leçon (un garçon) | relevé (mot imprimé) | `Tef7a497be3` (provisoire) |
| `B-002.m.59` | طَالِبٌ | ṭālibun | B-002 : mot de la leçon (un étudiant) | relevé (mot imprimé) | `Tbea7c61ac7` (provisoire) |
| `B-002.m.60` | مُدَرِّسٌ | mudarrisun | B-002 : mot de la leçon (un enseignant) | relevé (mot imprimé) | `Tb8d8904a76` (provisoire) |
| `B-002.m.61` | طَبِيبٌ | ṭabībun | B-002 : mot de la leçon (un médecin) | relevé (mot imprimé) | `T0695f0f381` (provisoire) |
| `B-002.m.62` | كَلْبٌ | kalbun | B-002 : mot de la leçon (un chien) | relevé (mot imprimé) | `Td375e861ea` (provisoire) |
| `B-002.m.63` | قِطٌّ | qiṭṭun | B-002 : mot de la leçon (un chat) | relevé (mot imprimé) | `T39b5062441` (provisoire) |
| `B-002.m.64` | حِصَانٌ | ḥiṣānun | B-002 : mot de la leçon (un cheval) | relevé (mot imprimé) | `Te3bff32e3c` (provisoire) |
| `B-002.m.65` | جَمَلٌ | jamalun | B-002 : mot de la leçon (un chameau) | relevé (mot imprimé) | `T8e17efc8e2` (provisoire) |
| `B-003.m.66` | ذَٰلِكَ | dhālika | B-003 : mot de la leçon (cela, ce… là-bas (éloigné)) | relevé (mot imprimé) | `T3036dc5b53` (provisoire) |
| `B-003.m.67` | إِمَامٌ | imāmun | B-003 : mot de la leçon (un imam) | relevé (mot imprimé) | `Tf0d2d8bc22` (provisoire) |
| `B-003.m.68` | حَجَرٌ | ḥajarun | B-003 : mot de la leçon (une pierre) | relevé (mot imprimé) | `T326113d809` (provisoire) |
| `B-003.m.69` | سُكَّرٌ | sukkarun | B-003 : mot de la leçon (du sucre) | relevé (mot imprimé) | `Teae7437553` (provisoire) |
| `B-003.m.70` | لَبَنٌ | labanun | B-003 : mot de la leçon (du lait) | relevé (mot imprimé) | `T9aa8cbd8c3` (provisoire) |
| `B-004.m.71` | السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ | as-salāmu ʿalaykum waraḥmatu llāhi wabarakātuhu | B-004 : mot de la leçon (que la paix soit sur vous, ainsi que la miséricorde d'Allah et Ses bénédictions (salutation)) | relevé (mot imprimé) | `T7c9f9a2407` (provisoire) |
| `B-004.m.72` | وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ | waʿalaykumu s-salāmu waraḥmatu llāhi wabarakātuhu | B-004 : mot de la leçon (et sur vous la paix, la miséricorde d'Allah et Ses bénédictions (réponse)) | relevé (mot imprimé) | `Ta4f23e2045` (provisoire) |
| `B-004.m.73` | أَنَا | anā | B-004 : mot de la leçon (je, moi) | relevé (mot imprimé) | `T77317e2753` (provisoire) |
| `B-004.m.74` | أَنْتَ | anta | B-004 : mot de la leçon (tu, toi (masculin)) | relevé (mot imprimé) | `T3165396e20` (provisoire) |
| `B-004.m.75` | هُوَ | huwa | B-004 : mot de la leçon (il, lui) | relevé (mot imprimé) | `Tf080a220a3` (provisoire) |
| `B-004.m.76` | مِنْ | min | B-004 : mot de la leçon (de (origine) ; aussi « depuis », « parmi ») | relevé (mot imprimé) | `T45ece67b16` (provisoire) |
| `B-004.m.77` | أَيْنَ | ayna | B-004 : mot de la leçon (où ?) | relevé (mot imprimé) | `Tcfcbb8a757` (provisoire) |
| `B-004.m.78` | مِنْ أَيْنَ | min ayna | B-004 : mot de la leçon (d'où ?) | relevé (mot imprimé) | `Tef1e65ac84` (provisoire) |
| `B-004.m.79` | اسْمٌ | ismun | B-004 : mot de la leçon (un nom) | relevé (mot imprimé) | `Tf44a34d2e0` (provisoire) |
| `B-004.m.80` | مَرْحَبًا بِكَ | marḥaban bika | B-004 : mot de la leçon (bienvenue à toi) | relevé (mot imprimé) | `Tf6e802a1ab` (provisoire) |
| `B-004.m.81` | كُلِّيَّةٌ | kulliyyatun | B-004 : mot de la leçon (une faculté) | relevé (mot imprimé) | `T6a013341ea` (provisoire) |
| `B-004.m.82` | يَدْرُسُ | yadrusu | B-004 : mot de la leçon (il étudie) | relevé (mot imprimé) | `Tdf96c73f87` (provisoire) |
| `B-004.m.83` | طُلَّابٌ | ṭullābun | B-004 : mot de la leçon (des étudiants) | relevé (mot imprimé) | `T28fd9a2ac2` (provisoire) |
| `B-005.m.84` | كَيْفَ حَالُكَ؟ | kayfa ḥāluka? | B-005 : mot de la leçon (comment vas-tu ?) | relevé (mot imprimé) | `T251f7e1e65` (provisoire) |
| `B-005.m.85` | بِخَيْرٍ | bikhayrin | B-005 : mot de la leçon (bien, en bonne santé) | relevé (mot imprimé) | `A-004.q3` (provisoire) |
| `B-005.m.86` | الْحَمْدُ لِلَّهِ | al-ḥamdu lillāhi | B-005 : mot de la leçon (louange à Allah ; s'emploie aussi comme « Dieu merci » (بِخَيْرٍ، الْحَمْدُ لِلَّهِ : bien, Dieu merci)) | relevé (mot imprimé) | `T78af948e1c` (provisoire) |
| `B-005.m.87` | إِلَى اللِّقَاءِ | ilā l-liqāʾi | B-005 : mot de la leçon (au revoir) | relevé (mot imprimé) | `Ta5d8c794ca` (provisoire) |
| `B-005.m.88` | مَدِينَةٌ | madīnatun | B-005 : mot de la leçon (une ville) | relevé (mot imprimé) | `Te91c192a8e` (provisoire) |
| `B-005.m.89` | عَاصِمَةٌ | ʿāṣimatun | B-005 : mot de la leçon (une capitale) | relevé (mot imprimé) | `T39e0b8d6d1` (provisoire) |
| `B-005.m.90` | بَلَدٌ | baladun | B-005 : mot de la leçon (un pays) | relevé (mot imprimé) | `T750d30f1b6` (provisoire) |
| `B-005.m.91` | بِلَادٌ | bilādun | B-005 : mot de la leçon (des pays) | relevé (mot imprimé) | `T207e8abe90` (provisoire) |
| `B-005.m.92` | فِي | fī | B-005 : mot de la leçon (dans, à, en) | relevé (mot imprimé) | `L20.ii` (provisoire) |
| `B-005.m.93` | فَرَنْسِيٌّ | faransiyyun | B-005 : mot de la leçon (français (nationalité)) | relevé (mot imprimé) | `T8fd72f515a` (provisoire) |
| `B-005.m.94` | لُغَةٌ | lughatun | B-005 : mot de la leçon (une langue) | relevé (mot imprimé) | `Ta5689680ac` (provisoire) |
| `B-005.m.95` | صَعْبٌ | ṣaʿbun | B-005 : mot de la leçon (difficile) | relevé (mot imprimé) | `Tc4a52b8fb7` (provisoire) |
| `B-005.m.96` | سَهْلٌ | sahlun | B-005 : mot de la leçon (facile) | relevé (mot imprimé) | `T334c67bf62` (provisoire) |
| `B-006.m.97` | جَدِيدٌ | jadīdun | B-006 : mot de la leçon (neuf, nouveau) | relevé (mot imprimé) | `Tbc60168bb7` (provisoire) |
| `B-006.m.98` | قَدِيمٌ | qadīmun | B-006 : mot de la leçon (ancien, vieux) | relevé (mot imprimé) | `T47a6413615` (provisoire) |
| `B-006.m.99` | نَظِيفٌ | naẓīfun | B-006 : mot de la leçon (propre) | relevé (mot imprimé) | `T80d700b584` (provisoire) |
| `B-006.m.100` | وَسِخٌ | wasikhun | B-006 : mot de la leçon (sale) | relevé (mot imprimé) | `T86c82e8685` (provisoire) |
| `B-006.m.101` | كَبِيرٌ | kabīrun | B-006 : mot de la leçon (grand) | relevé (mot imprimé) | `T1fabde614f` (provisoire) |
| `B-006.m.102` | صَغِيرٌ | ṣaghīrun | B-006 : mot de la leçon (petit) | relevé (mot imprimé) | `T2353820d7b` (provisoire) |
| `B-006.m.103` | مَفْتُوحٌ | maftūḥun | B-006 : mot de la leçon (ouvert) | relevé (mot imprimé) | `Te62a6814ef` (provisoire) |
| `B-006.m.104` | مَكْسُورٌ | maksūrun | B-006 : mot de la leçon (cassé) | relevé (mot imprimé) | `T984755d22f` (provisoire) |
| `B-006.m.105` | جَالِسٌ | jālisun | B-006 : mot de la leçon (assis) | relevé (mot imprimé) | `Td2b7e8c6cd` (provisoire) |
| `B-006.m.106` | وَاقِفٌ | wāqifun | B-006 : mot de la leçon (debout) | relevé (mot imprimé) | `T1df03f42f6` (provisoire) |
| `B-006.m.107` | حَارٌّ | ḥārrun | B-006 : mot de la leçon (chaud) | relevé (mot imprimé) | `Tcc2178c63d` (provisoire) |
| `B-006.m.108` | بَارِدٌ | bāridun | B-006 : mot de la leçon (froid) | relevé (mot imprimé) | `Tb42bf8999b` (provisoire) |

## Rang 8 : phrases (exemples corrigés, albums), par mot puis par phrase

| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |
|---|---|---|---|---|---|
| `A-001.x1` | بَابٌ | bābun | A-001 : exemple corrigé (une porte) | phrase originale, mots du relevé | `Tb7831c1d13` (provisoire) |
| `A-001.x2` | كِتَابٌ | kitābun | A-001 : exemple corrigé (un livre) | phrase originale, mots du relevé | `Tedbacf7ab4` (provisoire) |
| `A-001.x3` | كَلْبٌ | kalbun | A-001 : exemple corrigé (un chien) | phrase originale, mots du relevé | `Td375e861ea` (provisoire) |
| `A-001.x4` | دَرْسٌ | darsun | A-001 : exemple corrigé (une leçon) | phrase originale, mots du relevé | `Td13ac4ee73` (provisoire) |
| `A-001.x5` | وَرْدٌ | wardun | A-001 : exemple corrigé (des roses) | phrase originale, mots du relevé | `T4b9431dd74` (provisoire) |
| `A-001.x6` | دَارٌ | dārun | A-001 : exemple corrigé (une maison) | phrase originale, mots du relevé | `Td88ed34b2e` (provisoire) |
| `A-001.album.1` | بَابٌ | bābun | A-001 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tb7831c1d13` (provisoire) |
| `A-001.album.2` | دَارٌ | dārun | A-001 : fiche d'album, phrase 2 | texte original, mots du relevé | `Td88ed34b2e` (provisoire) |
| `A-001.album.3` | دَرْسٌ | darsun | A-001 : fiche d'album, phrase 3 | texte original, mots du relevé | `Td13ac4ee73` (provisoire) |
| `A-002.x1` | بَ | ba | A-002 : exemple corrigé (ba) | phrase originale, mots du relevé | `L02.a` (provisoire) |
| `A-002.x2` | بِ | bi | A-002 : exemple corrigé (bi) | phrase originale, mots du relevé | `L02.i` (provisoire) |
| `A-002.x3` | بُ | bu | A-002 : exemple corrigé (bu) | phrase originale, mots du relevé | `L02.u` (provisoire) |
| `A-002.x4` | بَا | bā | A-002 : exemple corrigé (bā) | phrase originale, mots du relevé | `L02.aa` (provisoire) |
| `A-002.x5` | سُوقٌ | sūqun | A-002 : exemple corrigé (un marché) | phrase originale, mots du relevé | `Taa5a6fe6a1` (provisoire) |
| `A-002.x6` | بِي | bī | A-002 : exemple corrigé (bī) | phrase originale, mots du relevé | `L02.ii` (provisoire) |
| `A-002.album.1` | بَابٌ | bābun | A-002 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tb7831c1d13` (provisoire) |
| `A-002.album.2` | سُوقٌ | sūqun | A-002 : fiche d'album, phrase 2 | texte original, mots du relevé | `Taa5a6fe6a1` (provisoire) |
| `A-002.album.3` | تِينٌ | tīnun | A-002 : fiche d'album, phrase 3 | texte original, mots du relevé | `Tcb7852b019` (provisoire) |
| `A-003.x1` | بَيْتٌ | baytun | A-003 : exemple corrigé (une maison) | phrase originale, mots du relevé | `Tf681630e99` (provisoire) |
| `A-003.x2` | ثَوْبٌ | thawbun | A-003 : exemple corrigé (un vêtement) | phrase originale, mots du relevé | `Ta0a6866249` (provisoire) |
| `A-003.x3` | بَيْتٌ | baytun | A-003 : exemple corrigé (une maison) | phrase originale, mots du relevé | `Tf681630e99` (provisoire) |
| `A-003.x4` | بَيْتٌ | baytun | A-003 : exemple corrigé (une maison) | phrase originale, mots du relevé | `Tf681630e99` (provisoire) |
| `A-003.x5` | ثَوْبٌ | thawbun | A-003 : exemple corrigé (un vêtement) | phrase originale, mots du relevé | `Ta0a6866249` (provisoire) |
| `A-003.x6` | بُيُوتٌ | buyūtun | A-003 : exemple corrigé (des maisons) | phrase originale, mots du relevé | `T47c482d5ed` (provisoire) |
| `A-003.album.1` | بَيْتٌ | baytun | A-003 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tf681630e99` (provisoire) |
| `A-003.album.2` | بُيُوتٌ | buyūtun | A-003 : fiche d'album, phrase 2 | texte original, mots du relevé | `T47c482d5ed` (provisoire) |
| `A-003.album.3` | بَابٌ | bābun | A-003 : fiche d'album, phrase 3 | texte original, mots du relevé | `Tb7831c1d13` (provisoire) |
| `A-004.x1` | جَمَلٌ | jamalun | A-004 : exemple corrigé (un chameau) | phrase originale, mots du relevé | `T8e17efc8e2` (provisoire) |
| `A-004.x2` | مِفْتَاحٌ | miftāḥun | A-004 : exemple corrigé (une clé) | phrase originale, mots du relevé | `A-004.e1.3` (provisoire) |
| `A-004.x3` | خُبْزٌ | khubzun | A-004 : exemple corrigé (du pain) | phrase originale, mots du relevé | `T96ab68e09c` (provisoire) |
| `A-004.x4` | جَمَلٌ | jamalun | A-004 : exemple corrigé (un chameau) | phrase originale, mots du relevé | `T8e17efc8e2` (provisoire) |
| `A-004.x5` | بِخَيْرٍ | bikhayrin | A-004 : exemple corrigé (bien, en bonne santé) | phrase originale, mots du relevé | `A-004.q3` (provisoire) |
| `A-004.x6` | شُكْرًا | shukran | A-004 : exemple corrigé (merci) | phrase originale, mots du relevé | `T85934d9777` (provisoire) |
| `A-004.x7` | حَ | ḥa | A-004 : exemple corrigé (ḥa) | phrase originale, mots du relevé | `L06.a` (provisoire) |
| `A-004.x8` | حِ | ḥi | A-004 : exemple corrigé (ḥi) | phrase originale, mots du relevé | `L06.i` (provisoire) |
| `A-004.x9` | حَالٌ | ḥālun | A-004 : exemple corrigé (un état) | phrase originale, mots du relevé | `A-004.e1.2` (provisoire) |
| `A-004.album.1` | خُبْزٌ | khubzun | A-004 : fiche d'album, phrase 1 | texte original, mots du relevé | `T96ab68e09c` (provisoire) |
| `A-004.album.2` | جَمَلٌ | jamalun | A-004 : fiche d'album, phrase 2 | texte original, mots du relevé | `T8e17efc8e2` (provisoire) |
| `A-004.album.3` | مِفْتَاحٌ | miftāḥun | A-004 : fiche d'album, phrase 3 | texte original, mots du relevé | `A-004.e1.3` (provisoire) |
| `A-005.x1` | دَجَاجٌ | dajājun | A-005 : exemple corrigé (du poulet) | phrase originale, mots du relevé | `T98f3d9e24e` (provisoire) |
| `A-005.x2` | جَدِيدٌ | jadīdun | A-005 : exemple corrigé (neuf, nouveau) | phrase originale, mots du relevé | `Tbc60168bb7` (provisoire) |
| `A-005.x3` | جَدِيدٌ | jadīdun | A-005 : exemple corrigé (neuf, nouveau) | phrase originale, mots du relevé | `Tbc60168bb7` (provisoire) |
| `A-005.x4` | جَيِّدٌ | jayyidun | A-005 : exemple corrigé (bon) | phrase originale, mots du relevé | `Ta34e9925d4` (provisoire) |
| `A-005.x5` | حَادٌّ | ḥāddun | A-005 : exemple corrigé (tranchant, pointu) | phrase originale, mots du relevé | `Tc90f26d424` (provisoire) |
| `A-005.x6` | جَدِيدٌ | jadīdun | A-005 : exemple corrigé (neuf, nouveau) | phrase originale, mots du relevé | `Tbc60168bb7` (provisoire) |
| `A-005.album.1` | ثَوْبٌ جَدِيدٌ | thawbun jadīdun | A-005 : fiche d'album, phrase 1 | texte original, mots du relevé | `T26d0084c03` (provisoire) |
| `A-005.album.2` | جَيِّدٌ جِدًّا | jayyidun jiddan | A-005 : fiche d'album, phrase 2 | texte original, mots du relevé | `Te62ec2ec58` (provisoire) |
| `A-006.x1` | جَارٌ | jārun | A-006 : exemple corrigé (un voisin) | phrase originale, mots du relevé | `T807a9907ba` (provisoire) |
| `A-006.x2` | خُبْزٌ | khubzun | A-006 : exemple corrigé (du pain) | phrase originale, mots du relevé | `T96ab68e09c` (provisoire) |
| `A-006.x3` | جَارٌ | jārun | A-006 : exemple corrigé (un voisin) | phrase originale, mots du relevé | `T807a9907ba` (provisoire) |
| `A-006.x4` | خُبْزٌ | khubzun | A-006 : exemple corrigé (du pain) | phrase originale, mots du relevé | `T96ab68e09c` (provisoire) |
| `A-006.x5` | زَوْجٌ | zawjun | A-006 : exemple corrigé (un époux) | phrase originale, mots du relevé | `T22fd8ed2bd` (provisoire) |
| `A-006.x6` | ذَابَ | dhāba | A-006 : exemple corrigé (il a fondu) | phrase originale, mots du relevé | `Tbe51cb1818` (provisoire) |
| `A-006.album.1` | خُبْزٌ حَارٌّ | khubzun ḥārrun | A-006 : fiche d'album, phrase 1 | texte original, mots du relevé | `T20297bd2ec` (provisoire) |
| `A-006.album.2` | سَرِيرٌ جَدِيدٌ | sarīrun jadīdun | A-006 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tadd0cac288` (provisoire) |
| `A-007.x1` | دَرْسٌ | darsun | A-007 : exemple corrigé (une leçon) | phrase originale, mots du relevé | `Td13ac4ee73` (provisoire) |
| `A-007.x2` | شَايٌ | shāyun | A-007 : exemple corrigé (du thé) | phrase originale, mots du relevé | `T4076b47ec2` (provisoire) |
| `A-007.x3` | سَبَبٌ | sababun | A-007 : exemple corrigé (une cause) | phrase originale, mots du relevé | `T6d6c3ebf54` (provisoire) |
| `A-007.x4` | جَرَسٌ | jarasun | A-007 : exemple corrigé (une cloche) | phrase originale, mots du relevé | `T162fc4aeb3` (provisoire) |
| `A-007.x5` | ثَوْبٌ | thawbun | A-007 : exemple corrigé (un vêtement) | phrase originale, mots du relevé | `Ta0a6866249` (provisoire) |
| `A-007.x6` | سَبَبٌ | sababun | A-007 : exemple corrigé (une cause) | phrase originale, mots du relevé | `T6d6c3ebf54` (provisoire) |
| `A-007.album.1` | شَايٌ حَارٌّ | shāyun ḥārrun | A-007 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tce767b92aa` (provisoire) |
| `A-007.album.2` | شَرَابٌ بَارِدٌ | sharābun bāridun | A-007 : fiche d'album, phrase 2 | texte original, mots du relevé | `T33e02b1fa0` (provisoire) |
| `A-008.x1` | صَوْتٌ | ṣawtun | A-008 : exemple corrigé (une voix, un son) | phrase originale, mots du relevé | `Tf7fbc93cb7` (provisoire) |
| `A-008.x2` | بَيْضٌ | bayḍun | A-008 : exemple corrigé (des œufs) | phrase originale, mots du relevé | `T9a744f63f2` (provisoire) |
| `A-008.x3` | رَخِيصٌ | rakhīṣun | A-008 : exemple corrigé (bon marché) | phrase originale, mots du relevé | `T085510d514` (provisoire) |
| `A-008.x4` | صَبْرٌ | ṣabrun | A-008 : exemple corrigé (la patience) | phrase originale, mots du relevé | `Tff4573d108` (provisoire) |
| `A-008.x5` | بَيْضٌ | bayḍun | A-008 : exemple corrigé (des œufs) | phrase originale, mots du relevé | `T9a744f63f2` (provisoire) |
| `A-008.x6` | صَارَ | ṣāra | A-008 : exemple corrigé (il est devenu) | phrase originale, mots du relevé | `T7b27e31415` (provisoire) |
| `A-008.album.1` | بَيْضٌ رَخِيصٌ | bayḍun rakhīṣun | A-008 : fiche d'album, phrase 1 | texte original, mots du relevé | `T26028bcfdb` (provisoire) |
| `A-008.album.2` | ثَوْبٌ رَخِيصٌ | thawbun rakhīṣun | A-008 : fiche d'album, phrase 2 | texte original, mots du relevé | `T7958ad0ef6` (provisoire) |
| `A-009.x1` | طَبِيبٌ | ṭabībun | A-009 : exemple corrigé (un médecin) | phrase originale, mots du relevé | `T0695f0f381` (provisoire) |
| `A-009.x2` | وَسَطٌ | wasaṭun | A-009 : exemple corrigé (le milieu) | phrase originale, mots du relevé | `Te47ccc2fed` (provisoire) |
| `A-009.x3` | طَبِيبٌ | ṭabībun | A-009 : exemple corrigé (un médecin) | phrase originale, mots du relevé | `T0695f0f381` (provisoire) |
| `A-009.x4` | وَسَطٌ | wasaṭun | A-009 : exemple corrigé (le milieu) | phrase originale, mots du relevé | `Te47ccc2fed` (provisoire) |
| `A-009.x5` | ظَبْيٌ | ẓabyun | A-009 : exemple corrigé (une gazelle) | phrase originale, mots du relevé | `T9c11dc1a99` (provisoire) |
| `A-009.x6` | سَطَرَ | saṭara | A-009 : exemple corrigé (il a écrit en lignes) | phrase originale, mots du relevé | `T7fb9c83345` (provisoire) |
| `A-009.album.1` | خِطَابٌ | khiṭābun | A-009 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tda31bba322` (provisoire) |
| `A-009.album.2` | خُطُوطٌ | khuṭūṭun | A-009 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tbe8dfffdd0` (provisoire) |
| `A-010.x1` | عَصِيرٌ | ʿaṣīrun | A-010 : exemple corrigé (du jus) | phrase originale, mots du relevé | `Te834a523e2` (provisoire) |
| `A-010.x2` | بَعِيدٌ | baʿīdun | A-010 : exemple corrigé (loin) | phrase originale, mots du relevé | `Tb27f06451a` (provisoire) |
| `A-010.x3` | صَعْبٌ | ṣaʿbun | A-010 : exemple corrigé (difficile) | phrase originale, mots du relevé | `Tc4a52b8fb7` (provisoire) |
| `A-010.x4` | غَدًا | ghadan | A-010 : exemple corrigé (demain) | phrase originale, mots du relevé | `T7268f632e3` (provisoire) |
| `A-010.x5` | خُبْزٌ | khubzun | A-010 : exemple corrigé (du pain) | phrase originale, mots du relevé | `T96ab68e09c` (provisoire) |
| `A-010.x6` | غَابَ | ghāba | A-010 : exemple corrigé (il s'est absenté) | phrase originale, mots du relevé | `T49fd3b4df0` (provisoire) |
| `A-010.album.1` | شَارِعٌ صَغِيرٌ | shāriʿun ṣaghīrun | A-010 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tb635ceec83` (provisoire) |
| `A-010.album.2` | عَصِيرٌ رَخِيصٌ | ʿaṣīrun rakhīṣun | A-010 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tbac4bdef94` (provisoire) |
| `A-011.x1` | فَوْقَ | fawqa | A-011 : exemple corrigé (au-dessus de) | phrase originale, mots du relevé | `Tc80a41a48f` (provisoire) |
| `A-011.x2` | سَفَرٌ | safarun | A-011 : exemple corrigé (un voyage) | phrase originale, mots du relevé | `Tb3402615c8` (provisoire) |
| `A-011.x3` | حَرْفٌ | ḥarfun | A-011 : exemple corrigé (une lettre de l'alphabet) | phrase originale, mots du relevé | `T8ff7f8de5b` (provisoire) |
| `A-011.x4` | الْقِطَارُ | al-qiṭāru | A-011 : exemple corrigé (le train) | phrase originale, mots du relevé | `T6df3346a8a` (provisoire) |
| `A-011.x5` | الْفَرَحُ | al-faraḥu | A-011 : exemple corrigé (la joie) | phrase originale, mots du relevé | `Te4bcb266a3` (provisoire) |
| `A-011.x6` | الْوَرَقُ | al-waraqu | A-011 : exemple corrigé (le papier) | phrase originale, mots du relevé | `T43051dee7c` (provisoire) |
| `A-011.album.1` | الْوَرَقُ | al-waraqu | A-011 : fiche d'album, phrase 1 | texte original, mots du relevé | `T43051dee7c` (provisoire) |
| `A-011.album.2` | الْحِبْرُ | al-ḥibru | A-011 : fiche d'album, phrase 2 | texte original, mots du relevé | `T301d93dd3c` (provisoire) |
| `A-012.x1` | كِتَابٌ | kitābun | A-012 : exemple corrigé (un livre) | phrase originale, mots du relevé | `Tedbacf7ab4` (provisoire) |
| `A-012.x2` | بَلَدٌ | baladun | A-012 : exemple corrigé (un pays) | phrase originale, mots du relevé | `T750d30f1b6` (provisoire) |
| `A-012.x3` | عَسَلٌ | ʿasalun | A-012 : exemple corrigé (du miel) | phrase originale, mots du relevé | `T5c3aec1111` (provisoire) |
| `A-012.x4` | الْكِتَابُ | al-kitābu | A-012 : exemple corrigé (le livre) | phrase originale, mots du relevé | `Tfc164be6be` (provisoire) |
| `A-012.x5` | الدَّرْسُ | ad-darsu | A-012 : exemple corrigé (la leçon) | phrase originale, mots du relevé | `T9fd363beda` (provisoire) |
| `A-012.x6` | الْبَابُ | al-bābu | A-012 : exemple corrigé (la porte) | phrase originale, mots du relevé | `Tf497e0e407` (provisoire) |
| `A-012.album.1` | الْكِتَابُ | al-kitābu | A-012 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tfc164be6be` (provisoire) |
| `A-012.album.2` | الدَّرْسُ | ad-darsu | A-012 : fiche d'album, phrase 2 | texte original, mots du relevé | `T9fd363beda` (provisoire) |
| `A-013.x1` | قَلَمٌ | qalamun | A-013 : exemple corrigé (un stylo) | phrase originale, mots du relevé | `Tc5cd3bad9c` (provisoire) |
| `A-013.x2` | جُبْنٌ | jubnun | A-013 : exemple corrigé (du fromage) | phrase originale, mots du relevé | `T7353cc9b53` (provisoire) |
| `A-013.x3` | نَعَمْ | naʿam | A-013 : exemple corrigé (oui) | phrase originale, mots du relevé | `Tf7443118d6` (provisoire) |
| `A-013.x4` | عَلَى | ʿalā | A-013 : exemple corrigé (sur) | phrase originale, mots du relevé | `T452a5d58c4` (provisoire) |
| `A-013.x5` | مَتَى | matā | A-013 : exemple corrigé (quand ?) | phrase originale, mots du relevé | `Tc7d7cb8280` (provisoire) |
| `A-013.x6` | مَتَى | matā | A-013 : exemple corrigé (quand ?) | phrase originale, mots du relevé | `Tc7d7cb8280` (provisoire) |
| `A-013.album.1` | النَّجْمُ | an-najmu | A-013 : fiche d'album, phrase 1 | texte original, mots du relevé | `T110a9d9a42` (provisoire) |
| `A-013.album.2` | الْقَمَرُ | al-qamaru | A-013 : fiche d'album, phrase 2 | texte original, mots du relevé | `Td50c858964` (provisoire) |
| `A-014.x1` | هُنَا | hunā | A-014 : exemple corrigé (ici) | phrase originale, mots du relevé | `Tcc7d2511fa` (provisoire) |
| `A-014.x2` | شَهْرٌ | shahrun | A-014 : exemple corrigé (un mois) | phrase originale, mots du relevé | `T5c4e49a446` (provisoire) |
| `A-014.x3` | هُوَ | huwa | A-014 : exemple corrigé (il, lui) | phrase originale, mots du relevé | `Tf080a220a3` (provisoire) |
| `A-014.x4` | أَنَا | anā | A-014 : exemple corrigé (moi) | phrase originale, mots du relevé | `T77317e2753` (provisoire) |
| `A-014.x5` | مَاءٌ | māʾun | A-014 : exemple corrigé (de l'eau) | phrase originale, mots du relevé | `T8bc24c13a6` (provisoire) |
| `A-014.x6` | أَخٌ | akhun | A-014 : exemple corrigé (un frère) | phrase originale, mots du relevé | `Tea297f87a8` (provisoire) |
| `A-014.album.1` | هُنَا مَاءٌ | hunā māʾun | A-014 : fiche d'album, phrase 1 | texte original, mots du relevé | `T36af7eab55` (provisoire) |
| `A-014.album.2` | هُنَا شَايٌ | hunā shāyun | A-014 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tcb4e873b9c` (provisoire) |
| `A-015.x1` | يَوْمٌ | yawmun | A-015 : exemple corrigé (un jour) | phrase originale, mots du relevé | `T031c241145` (provisoire) |
| `A-015.x2` | وَلَدٌ | waladun | A-015 : exemple corrigé (un garçon) | phrase originale, mots du relevé | `Tef7a497be3` (provisoire) |
| `A-015.x3` | نُورٌ | nūrun | A-015 : exemple corrigé (une lumière) | phrase originale, mots du relevé | `T6f670ffb7f` (provisoire) |
| `A-015.x4` | سَاعَةٌ | sāʿatun | A-015 : exemple corrigé (une heure, une montre) | phrase originale, mots du relevé | `Tac9b3059e0` (provisoire) |
| `A-015.x5` | مَدِينَةٌ | madīnatun | A-015 : exemple corrigé (une ville) | phrase originale, mots du relevé | `Te91c192a8e` (provisoire) |
| `A-015.x6` | بِنْتٌ | bintun | A-015 : exemple corrigé (une fille) | phrase originale, mots du relevé | `Tdb9e49cfe2` (provisoire) |
| `A-015.album.1` | مَدِينَةٌ | madīnatun | A-015 : fiche d'album, phrase 1 | texte original, mots du relevé | `Te91c192a8e` (provisoire) |
| `A-015.album.2` | سَاعَةٌ | sāʿatun | A-015 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tac9b3059e0` (provisoire) |
| `A-015.album.3` | يَوْمٌ جَدِيدٌ | yawmun jadīdun | A-015 : fiche d'album, phrase 3 | texte original, mots du relevé | `Ta57712e017` (provisoire) |
| `B-001.x1` | هَٰذَا قَلَمٌ. | hādhā qalamun. | B-001 : exemple corrigé (C'est un stylo.) | phrase originale, mots du relevé | `T836eb582ee` (provisoire) |
| `B-001.x2` | هَٰذَا كِتَابٌ. | hādhā kitābun. | B-001 : exemple corrigé (C'est un livre.) | phrase originale, mots du relevé | `Tf62cf3e3a6` (provisoire) |
| `B-001.x3` | هَٰذَا بَابٌ. | hādhā bābun. | B-001 : exemple corrigé (C'est une porte.) | phrase originale, mots du relevé | `T2e14dc5c8a` (provisoire) |
| `B-001.x4` | مَا هَٰذَا؟ — هَٰذَا مِفْتَاحٌ. | mā hādhā? — hādhā miftāḥun. | B-001 : exemple corrigé (Qu'est-ce que c'est ? — C'est une clé.) | phrase originale, mots du relevé | `Tc44e81da37` (provisoire) |
| `B-001.x5` | مَا هَٰذَا؟ — هَٰذَا بَيْتٌ. | mā hādhā? — hādhā baytun. | B-001 : exemple corrigé (Qu'est-ce que c'est ? — C'est une maison.) | phrase originale, mots du relevé | `T696f38fb6b` (provisoire) |
| `B-001.x6` | هَٰذَا مَسْجِدٌ. | hādhā masjidun. | B-001 : exemple corrigé (C'est une mosquée.) | phrase originale, mots du relevé | `T4afb674af7` (provisoire) |
| `B-001.album.1` | مَا هَٰذَا؟ | mā hādhā? | B-001 : fiche d'album, phrase 1 | texte original, mots du relevé | `T44a5917ef6` (provisoire) |
| `B-001.album.2` | هَٰذَا مِفْتَاحٌ. | hādhā miftāḥun. | B-001 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tdf534e0fc2` (provisoire) |
| `B-001.album.3` | مَا هَٰذَا؟ | mā hādhā? | B-001 : fiche d'album, phrase 3 | texte original, mots du relevé | `T44a5917ef6` (provisoire) |
| `B-001.album.4` | هَٰذَا كُرْسِيٌّ. | hādhā kursiyyun. | B-001 : fiche d'album, phrase 4 | texte original, mots du relevé | `T9b1ddfbc6a` (provisoire) |
| `B-001.album.5` | مَا هَٰذَا؟ | mā hādhā? | B-001 : fiche d'album, phrase 5 | texte original, mots du relevé | `T44a5917ef6` (provisoire) |
| `B-001.album.6` | هَٰذَا سَرِيرٌ. | hādhā sarīrun. | B-001 : fiche d'album, phrase 6 | texte original, mots du relevé | `T7925d7927e` (provisoire) |
| `B-002.x1` | أَهَٰذَا قَلَمٌ؟ — نَعَمْ، هَٰذَا قَلَمٌ. | ahādhā qalamun? — naʿam, hādhā qalamun. | B-002 : exemple corrigé (Est-ce un stylo ? — Oui, c'est un stylo.) | phrase originale, mots du relevé | `T6f40af680c` (provisoire) |
| `B-002.x2` | أَهَٰذَا بَابٌ؟ — لَا، هَٰذَا بَيْتٌ. | ahādhā bābun? — lā, hādhā baytun. | B-002 : exemple corrigé (Est-ce une porte ? — Non, c'est une maison.) | phrase originale, mots du relevé | `T1f2e63d506` (provisoire) |
| `B-002.x3` | أَهَٰذَا كَلْبٌ؟ | ahādhā kalbun? | B-002 : exemple corrigé (Est-ce un chien ?) | phrase originale, mots du relevé | `Tb2d949b82b` (provisoire) |
| `B-002.x4` | مَنْ هَٰذَا؟ — هَٰذَا مُدَرِّسٌ. | man hādhā? — hādhā mudarrisun. | B-002 : exemple corrigé (Qui est-ce ? — C'est un enseignant.) | phrase originale, mots du relevé | `Tc3bbfb84e2` (provisoire) |
| `B-002.x5` | مَنْ هَٰذَا؟ — هَٰذَا تَاجِرٌ. | man hādhā? — hādhā tājirun. | B-002 : exemple corrigé (Qui est-ce ? — C'est un commerçant.) | phrase originale, mots du relevé | `T6b39691329` (provisoire) |
| `B-002.x6` | مَا هَٰذَا؟ — هَٰذَا حِصَانٌ. | mā hādhā? — hādhā ḥiṣānun. | B-002 : exemple corrigé (Qu'est-ce que c'est ? — C'est un cheval.) | phrase originale, mots du relevé | `T14c7c7fd11` (provisoire) |
| `B-002.album.1` | مَنْ هَٰذَا؟ | man hādhā? | B-002 : fiche d'album, phrase 1 | texte original, mots du relevé | `T6bd8d7c4d4` (provisoire) |
| `B-002.album.2` | هَٰذَا مُدَرِّسٌ. | hādhā mudarrisun. | B-002 : fiche d'album, phrase 2 | texte original, mots du relevé | `Tf63ef74cb6` (provisoire) |
| `B-002.album.3` | أَهَٰذَا طَالِبٌ؟ | ahādhā ṭālibun? | B-002 : fiche d'album, phrase 3 | texte original, mots du relevé | `T4b9f9561d7` (provisoire) |
| `B-002.album.4` | نَعَمْ، هَٰذَا طَالِبٌ. | naʿam, hādhā ṭālibun. | B-002 : fiche d'album, phrase 4 | texte original, mots du relevé | `T8604788c4a` (provisoire) |
| `B-002.album.5` | أَهَٰذَا طَبِيبٌ؟ | ahādhā ṭabībun? | B-002 : fiche d'album, phrase 5 | texte original, mots du relevé | `Tee1740ee22` (provisoire) |
| `B-002.album.6` | لَا، هَٰذَا تَاجِرٌ. | lā, hādhā tājirun. | B-002 : fiche d'album, phrase 6 | texte original, mots du relevé | `Tee103f81bc` (provisoire) |
| `B-003.x1` | ذَٰلِكَ مَسْجِدٌ. | dhālika masjidun. | B-003 : exemple corrigé (C'est une mosquée (là-bas).) | phrase originale, mots du relevé | `Te0a30ddbbc` (provisoire) |
| `B-003.x2` | ذَٰلِكَ نَجْمٌ. | dhālika najmun. | B-003 : exemple corrigé (C'est une étoile (là-bas).) | phrase originale, mots du relevé | `Td544d49f9d` (provisoire) |
| `B-003.x3` | ذَٰلِكَ مِفْتَاحٌ. | dhālika miftāḥun. | B-003 : exemple corrigé (C'est une clé (là-bas).) | phrase originale, mots du relevé | `T253f9fc443` (provisoire) |
| `B-003.x4` | مَا ذَٰلِكَ؟ — ذَٰلِكَ بَيْتٌ. | mā dhālika? — dhālika baytun. | B-003 : exemple corrigé (Qu'est-ce que c'est, là-bas ? — C'est une maison.) | phrase originale, mots du relevé | `T695baa96d9` (provisoire) |
| `B-003.x5` | مَنْ ذَٰلِكَ؟ — ذَٰلِكَ طَبِيبٌ. | man dhālika? — dhālika ṭabībun. | B-003 : exemple corrigé (Qui est-ce, là-bas ? — C'est un médecin.) | phrase originale, mots du relevé | `T6c19cfbcde` (provisoire) |
| `B-003.x6` | أَذَٰلِكَ جَمَلٌ؟ — لَا، ذَٰلِكَ حِصَانٌ. | adhālika jamalun? — lā, dhālika ḥiṣānun. | B-003 : exemple corrigé (Est-ce un chameau, là-bas ? — Non, c'est un cheval.) | phrase originale, mots du relevé | `Te28d282607` (provisoire) |
| `B-003.album.1` | مَا ذَٰلِكَ؟ | mā dhālika? | B-003 : fiche d'album, phrase 1 | texte original, mots du relevé | `Tb4dca688e9` (provisoire) |
| `B-003.album.2` | ذَٰلِكَ نَجْمٌ. | dhālika najmun. | B-003 : fiche d'album, phrase 2 | texte original, mots du relevé | `Td544d49f9d` (provisoire) |
| `B-003.album.3` | أَذَٰلِكَ مَسْجِدٌ؟ | adhālika masjidun? | B-003 : fiche d'album, phrase 3 | texte original, mots du relevé | `Tc1734e5ff0` (provisoire) |
| `B-003.album.4` | نَعَمْ، ذَٰلِكَ مَسْجِدٌ. | naʿam, dhālika masjidun. | B-003 : fiche d'album, phrase 4 | texte original, mots du relevé | `Tdc0e37784f` (provisoire) |
| `B-003.album.5` | وَمَا هَٰذَا؟ | wamā hādhā? | B-003 : fiche d'album, phrase 5 | texte original, mots du relevé | `T030fbe465d` (provisoire) |
| `B-003.album.6` | هَٰذَا لَبَنٌ. | hādhā labanun. | B-003 : fiche d'album, phrase 6 | texte original, mots du relevé | `T2784540da0` (provisoire) |
| `B-004.x1` | حَسَنٌ مِنَ الْهِنْدِ. | ḥasanun mina l-hindi. | B-004 : exemple corrigé (Hasan est d'Inde.) | phrase originale, mots du relevé | `T0073bab02d` (provisoire) |
| `B-004.x2` | مُحَمَّدٌ طَالِبٌ جَدِيدٌ مِنْ فَرَنْسَا. | muḥammadun ṭālibun jadīdun min faransā. | B-004 : exemple corrigé (Muhammad est un nouvel étudiant, de France.) | phrase originale, mots du relevé | `T4ee25b8b73` (provisoire) |
| `B-004.x3` | خَالِدٌ مِنْ تُرْكِيَا وَعَلِيٌّ مِنَ الصِّينِ. | khālidun min turkiyā waʿaliyyun mina ṣ-ṣīni. | B-004 : exemple corrigé (Khalid est de Turquie et Ali de Chine.) | phrase originale, mots du relevé | `Tc4a16d3f33` (provisoire) |
| `B-004.x4` | اسْمِي مُحَمَّدٌ. | ismī muḥammadun. | B-004 : exemple corrigé (Je m'appelle Muhammad.) | phrase originale, mots du relevé | `T13d064c8d2` (provisoire) |
| `B-004.x5` | مَا اسْمُكَ؟ | mā ismuka? | B-004 : exemple corrigé (Comment t'appelles-tu ?) | phrase originale, mots du relevé | `T9f58900fb5` (provisoire) |
| `B-004.x6` | هُوَ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ. | huwa yadrusu l-lughata l-ʿarabiyyata. | B-004 : exemple corrigé (Il étudie la langue arabe.) | phrase originale, mots du relevé | `Te271bc29f5` (provisoire) |
| `B-004.album.1` | أَنَا طَالِبٌ جَدِيدٌ. | anā ṭālibun jadīdun. | B-004 : fiche d'album, phrase 1 | texte original, mots du relevé | `T579d02e8be` (provisoire) |
| `B-004.album.2` | اسْمِي مُحَمَّدٌ. | ismī muḥammadun. | B-004 : fiche d'album, phrase 2 | texte original, mots du relevé | `T13d064c8d2` (provisoire) |
| `B-004.album.3` | أَنَا مِنْ فَرَنْسَا. | anā min faransā. | B-004 : fiche d'album, phrase 3 | texte original, mots du relevé | `Ta34c840fda` (provisoire) |
| `B-004.album.4` | مَا اسْمُكَ؟ | mā ismuka? | B-004 : fiche d'album, phrase 4 | texte original, mots du relevé | `T9f58900fb5` (provisoire) |
| `B-004.album.5` | اسْمِي حَسَنٌ. | ismī ḥasanun. | B-004 : fiche d'album, phrase 5 | texte original, mots du relevé | `T5d789418d1` (provisoire) |
| `B-004.album.6` | أَنَا مِنَ الْهِنْدِ. | anā mina l-hindi. | B-004 : fiche d'album, phrase 6 | texte original, mots du relevé | `Tfb54dbace5` (provisoire) |
| `B-005.x1` | السَّلَامُ عَلَيْكُمْ. — وَعَلَيْكُمُ السَّلَامُ. | as-salāmu ʿalaykum. — waʿalaykumu s-salāmu. | B-005 : exemple corrigé (Que la paix soit sur vous. — Et sur vous la paix.) | phrase originale, mots du relevé | `T7a098b87d9` (provisoire) |
| `B-005.x2` | كَيْفَ حَالُكَ؟ — بِخَيْرٍ، الْحَمْدُ لِلَّهِ. | kayfa ḥāluka? — bikhayrin, al-ḥamdu lillāhi. | B-005 : exemple corrigé (Comment vas-tu ? — Bien, Dieu merci.) | phrase originale, mots du relevé | `T13ac926299` (provisoire) |
| `B-005.x3` | مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنْ فَرَنْسَا. | min ayna anta? — anā min faransā. | B-005 : exemple corrigé (D'où es-tu ? — Je suis de France.) | phrase originale, mots du relevé | `T1c788b8960` (provisoire) |
| `B-005.x4` | بَارِيسُ عَاصِمَةُ فَرَنْسَا. | bārīsu ʿāṣimatu faransā. | B-005 : exemple corrigé (Paris est la capitale de la France.) | phrase originale, mots du relevé | `T02025938c5` (provisoire) |
| `B-005.x5` | طُوكْيُو عَاصِمَةُ الْيَابَانِ. | ṭūkyū ʿāṣimatu l-yābāni. | B-005 : exemple corrigé (Tokyo est la capitale du Japon.) | phrase originale, mots du relevé | `Taf869ff4a7` (provisoire) |
| `B-005.x6` | دَلْهِي مَدِينَةٌ فِي الْهِنْدِ. | dalhī madīnatun fī l-hindi. | B-005 : exemple corrigé (Delhi est une ville en Inde.) | phrase originale, mots du relevé | `T49d6b209f9` (provisoire) |
| `B-005.x7` | أَنَا مِنَ الْهِنْدِ. أَنَا هِنْدِيٌّ. | anā mina l-hindi. anā hindiyyun. | B-005 : exemple corrigé (Je suis d'Inde. Je suis indien.) | phrase originale, mots du relevé | `Tf9d4ab88ff` (provisoire) |
| `B-005.x8` | أَنَا مِنْ فَرَنْسَا. أَنَا فَرَنْسِيٌّ. | anā min faransā. anā faransiyyun. | B-005 : exemple corrigé (Je suis de France. Je suis français.) | phrase originale, mots du relevé | `T6ab7ef9d2f` (provisoire) |
| `B-005.x9` | أَنَا هِنْدِيٌّ. | anā hindiyyun. | B-005 : exemple corrigé (Je suis indien.) | phrase originale, mots du relevé | `T8e1d6a933a` (provisoire) |
| `B-005.album.1` | كَيْفَ حَالُكَ؟ | kayfa ḥāluka? | B-005 : fiche d'album, phrase 1 | texte original, mots du relevé | `T251f7e1e65` (provisoire) |
| `B-005.album.2` | بِخَيْرٍ، الْحَمْدُ لِلَّهِ. | bikhayrin, al-ḥamdu lillāhi. | B-005 : fiche d'album, phrase 2 | texte original, mots du relevé | `T30fa1e4966` (provisoire) |
| `B-005.album.3` | مِنْ أَيْنَ أَنْتَ؟ | min ayna anta? | B-005 : fiche d'album, phrase 3 | texte original, mots du relevé | `T7c2f0030aa` (provisoire) |
| `B-005.album.4` | أَنَا مِنَ الْهِنْدِ. | anā mina l-hindi. | B-005 : fiche d'album, phrase 4 | texte original, mots du relevé | `Tfb54dbace5` (provisoire) |
| `B-005.album.5` | أَنَا هِنْدِيٌّ. | anā hindiyyun. | B-005 : fiche d'album, phrase 5 | texte original, mots du relevé | `T8e1d6a933a` (provisoire) |
| `B-006.x1` | الْكِتَابُ جَدِيدٌ. | al-kitābu jadīdun. | B-006 : exemple corrigé (Le livre est neuf.) | phrase originale, mots du relevé | `T72ed6996da` (provisoire) |
| `B-006.x2` | الْبَابُ مَفْتُوحٌ. | al-bābu maftūḥun. | B-006 : exemple corrigé (La porte est ouverte.) | phrase originale, mots du relevé | `T47c5ffdef8` (provisoire) |
| `B-006.x3` | الْكِتَابُ جَدِيدٌ. | al-kitābu jadīdun. | B-006 : exemple corrigé (Le livre est neuf. (phrase complète)) | phrase originale, mots du relevé | `T72ed6996da` (provisoire) |
| `B-006.x4` | الْبَيْتُ | al-baytu | B-006 : exemple corrigé (la maison) | phrase originale, mots du relevé | `Tb8cca83ab2` (provisoire) |
| `B-006.x5` | الْقَلَمُ | al-qalamu | B-006 : exemple corrigé (le stylo) | phrase originale, mots du relevé | `Tf7e9c84d23` (provisoire) |
| `B-006.x6` | السَّرِيرُ | as-sarīru | B-006 : exemple corrigé (le lit) | phrase originale, mots du relevé | `T7eb52a1881` (provisoire) |
| `B-006.album.1` | السَّرِيرُ جَدِيدٌ | as-sarīru jadīdun | B-006 : fiche d'album, phrase 1 | texte original, mots du relevé | `T1600ca6c38` (provisoire) |
| `B-006.album.2` | وَالْكُرْسِيُّ صَغِيرٌ. | wa-l-kursiyyu ṣaghīrun. | B-006 : fiche d'album, phrase 2 | texte original, mots du relevé | `T0695577d8d` (provisoire) |
| `B-006.album.3` | الْمَكْتَبُ كَبِيرٌ. | al-maktabu kabīrun. | B-006 : fiche d'album, phrase 3 | texte original, mots du relevé | `T73fe26712a` (provisoire) |
