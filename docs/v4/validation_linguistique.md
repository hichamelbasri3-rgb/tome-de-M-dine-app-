# Validation linguistique (V4)

**État : aucune relecture humaine n'a encore été faite.** Les contrôles ci-dessous sont automatiques ; ils vérifient la forme, pas la justesse de l'arabe. La justesse demande un arabophone compétent (statut « validation linguistique nécessaire » dans `rapport_tests.md`).

## Ce qui est vérifié automatiquement (à chaque `python3 -I scripts/build_contenu.py`)

| Contrôle | Portée | Résultat au 12 décembre 2026 |
|---|---|---|
| Chaque mot arabe d'une séance existe dans le relevé des quatre tomes (`inventaire/banque_tout.json`) | toutes les séances, albums, exemples corrigés, « À vous de jouer », aides | aucun écart |
| Voyelles complètes sur chaque lettre (sauf lettres de prolongation et lam solaire) | idem, plus `alphabet.json` (noms des lettres compris) | aucun écart |
| Forme retenue quand le relevé hésite entre deux vocalisations (`banque_tout_a_revoir_tri.json`) | idem | aucun écart |
| P03 : une séance V4 du module B n'emploie dans ses exemples, son « À vous de jouer » et ses aides que des mots déjà montrés | B-001 à B-006 | aucun écart ; défaut provoqué refusé (`scripts/test_v4.py`) |
| Aucun verset, aucune sourate, aucun texte des livres recopié | toutes les séances | aucun écart (mots interdits refusés) |

Ces contrôles **ne disent pas** si une phrase est naturelle, si l'accord est juste, si une voyelle finale convient à la fonction du mot, ni si une indication de prononciation est exacte.

## À faire relire par un arabophone

### 1. Textes arabes nouveaux des cinq pilotes (98 segments)

Écrits pour V4, absents des livres (contenu original fait de mots du relevé) :

| Pilote | Segments arabes nouveaux | Où |
|---|---|---|
| A-001 | 15 | exemples corrigés, « À vous de jouer », aides, album (nouveau) |
| A-002 | 21 | idem, schéma de l'album |
| A-004 | 14 | idem, album (nouveau) |
| B-001 | 25 | idem ; phrases de la progression de Médine (هَٰذَا قَلَمٌ, مَا هَٰذَا؟…) |
| B-006 | 38 | idem ; phrases nominales avec article, contrastes phrase / groupe nominal |

### 1 bis. Textes arabes nouveaux des séances généralisées (167 segments, G3 et G4)

Mêmes règles que les pilotes ; les corrections expliquées et les mots de découverte remplacés sont aussi à relire.

| Séance | Segments arabes nouveaux | Où |
|---|---|---|
| A-003 | 5 | exemples corrigés, « À vous de jouer », aides, album |
| A-005 | 7 | exemples corrigés, « À vous de jouer », aides, album |
| A-006 | 8 | exemples corrigés, « À vous de jouer », aides, album |
| A-007 | 10 | exemples corrigés, « À vous de jouer », aides, album |
| A-008 | 9 | exemples corrigés, « À vous de jouer », aides, album |
| A-009 | 7 | exemples corrigés, « À vous de jouer », aides, album |
| A-010 | 11 | exemples corrigés, « À vous de jouer », aides, album |
| A-011 | 8 | exemples corrigés, « À vous de jouer », aides, album |
| A-012 | 7 | exemples corrigés, « À vous de jouer », aides, album |
| A-013 | 10 | exemples corrigés, « À vous de jouer », aides, album |
| A-014 | 11 | exemples corrigés, « À vous de jouer », aides, album |
| A-015 | 9 | exemples corrigés, « À vous de jouer », aides, album |
| B-002 | 19 | exemples corrigés, « À vous de jouer », aides, album |
| B-003 | 16 | exemples corrigés, « À vous de jouer », aides, album |
| B-004 | 14 | exemples corrigés, « À vous de jouer », aides, album |
| B-005 | 16 | exemples corrigés, « À vous de jouer », aides, album |

Liste complète, notion par notion : `referentiel_exemples_corriges.md`. Points à regarder en priorité :
- les **contrastes** de B-006 (الْكِتَابُ جَدِيدٌ. / الْكِتَابُ الْجَدِيدُ) : cas et définition des deux mots ;
- les **voyelles finales** dans les phrases reliées par وَ (B-006) ;
- le **petit alif** de هَٰذَا partout (B-001) ;
- les mots de A-004 donnés comme exemples de ج ح خ, et leur place (début, milieu, fin).

### 2. Noms des lettres en arabe (29)

Champ `nom_ar` de `app/content/fr/alphabet.json` (بَاءٌ, جِيمٌ…), affiché et lu en tête de chaque fiche de lettre, avec la mention « à relire par un arabophone ». Exception au principe « un mot = un mot du relevé » (journal J10). À vérifier : vocalisation et tanwīn de chaque nom, et forme d'usage (par exemple هَاءٌ, وَاوٌ, يَاءٌ, et le nom de ء).

### 3. Mots-exemples des fiches de lettres (86) et paires à ne pas confondre (29 fiches)

Trois mots par lettre (début, milieu, fin) choisis automatiquement dans les livres de langue des Tomes 1 et 2 (`work/v4/lettres.py`, noms propres exclus). À vérifier : que la lettre soulignée est bien à la place annoncée dans la forme écrite, et que les contrastes de sons (`confusions.son`) sont pertinents pour un francophone.

### 4. Indications de prononciation (approximations)

Marquées « indication approchée, à relire » dans les séances :
- ح et خ (A-004 : « ne pas prononcer ح comme un h français ») ;
- ر roulé (A-006), ordre et description des emphatiques (A-009), غ comparé au r grasseyé (A-010) — déjà signalés dans `docs/suivi_cahier.md`.

### 5. Référentiel audio (696 pistes, statut « provisoire »)

`referentiel_audio.md` : toutes les pistes sont aujourd'hui lues par la voix de synthèse de l'appareil, dont la qualité dépend du téléphone. Une piste ne passe à « validée » qu'après écoute par un arabophone sur au moins une voix iPhone et une voix Android. Les syllabes avec soukoun (أَجْ…) et le tanwīn isolé sont les plus exposés aux erreurs de synthèse.

## Comment faire la relecture

1. Ouvrir `referentiel_exemples_corriges.md` et cocher chaque modèle (juste / à corriger, avec la correction proposée).
2. Pour les fiches de lettres : parcourir Vocabulaire → L'alphabet, lettre par lettre (nom, trois mots, contrastes).
3. Écouter les pistes sur un vrai téléphone (iPhone et Android) avec une voix arabe installée.
4. Reporter les corrections ici ; je les applique ensuite par script (jamais à la main dans le JSON), puis je relance le contrôle et les essais.
