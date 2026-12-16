# MAD-012 : voix arabe définitive avec VoxCPM2, compte rendu de livraison

15 décembre 2026, complété le 16 décembre 2026 (voix studio E et F), Claude Code. Étude et prototypes seulement : **aucun son de MADINA modifié, appli inchangée, VoiceStudio non modifié, rien publié, aucune dépense, rien envoyé à un prestataire.** Aucune prononciation n'est déclarée validée : seules des mesures automatiques ont été faites.

## 1. À écouter d'abord
- **Voix studio (16 décembre 2026, demande du propriétaire : « plus professionnelle, son plus en mode studio, beaucoup plus standardisée, toujours arabe parfait »)** : [`demo_voix_E_studio.wav`](MAD-012_voix/demo_voix_E_studio.wav) (homme), [`demo_voix_F_studio.wav`](MAD-012_voix/demo_voix_F_studio.wav) (femme) ; versions brutes `demo_voix_E.wav`, `demo_voix_F.wav` ; même traitement studio appliqué à A, C, D : `demo_voix_{A,C,D}_studio.wav`. Détail en section 4 bis.
- Démonstrations (les 4 phrases de référence, une par voix) : [`MAD-012_voix/demo_voix_A.wav`](MAD-012_voix/demo_voix_A.wav), [`demo_voix_B.wav`](MAD-012_voix/demo_voix_B.wav), [`demo_voix_C.wav`](MAD-012_voix/demo_voix_C.wav), [`demo_voix_D.wav`](MAD-012_voix/demo_voix_D.wav) (voix féminine ajoutée le 15 décembre 2026 à la demande du propriétaire).
- Comparaison complète, page locale non publiée : ouvrir `docs/audits/MAD-012_voix/comparer.html` dans un navigateur, depuis une copie locale du dépôt. Pour chaque texte et chaque voix : génération isolée, morceau découpé de la série, mesures et transcription Whisper. Depuis le 16 décembre : 6 voix et, sous chaque isolé, sa version studio (697 lecteurs, chacun relié à un fichier présent, contrôle par script).
- Fichiers : `MAD-012_voix/{A,B,C,D,E,F}/reference.wav`, `isole/` (41 tests), `serie/` (9 groupes), `decoupe/` (morceaux des séries) ; WAV 48 kHz, 24 bits, mono, sans aucun traitement ; copies studio dans `MAD-012_voix/studio/{A,C,D,E,F}/` (référence et isolés).

## 2. Étude technique (phase 1)
- **VoiceStudio** (lu à `a9855fc`, non modifié, licence AGPL-3.0 ; aucun code copié) : VoxCPM2 y est un moteur optionnel (`voxcpm>=2.0.3`, modèle `openbmb/VoxCPM2` épinglé à la révision `7936080b41163874f38610f46f438e2c0757f9fd`). Voice Design = description entre parenthèses en tête du texte ; cfg 2,0 ; 10 étapes par défaut (1 à 64) ; `retry_badcase` coupé pour la vitesse ; seed transmise à chaque demande ; sortie 48 kHz sans chaîne de mastering (normalisation de volume seulement).
- **Exécution ici** : pas l'application VoiceStudio (bureau, Electron), mais **le même moteur, le même modèle à la même révision et la même traduction des réglages**, appelés directement par `work/mad012/voix.py`. Le moteur demandé n'a pas été remplacé.
- **Matériel** : 4 processeurs Xeon (instructions AMX bf16), 15 Go de mémoire, **aucune carte graphique**. VoxCPM2 tourne sur processeur en bfloat16 (sa précision native), environ 7 Go de mémoire. Vitesse à 30 étapes : référence de 14 à 19 s calculée en 104 à 148 s ; élément isolé 14 à 71 s (souvent 20 à 30 s) ; série 22 à 140 s. Les 153 générations : 75 minutes de calcul.
- **Dépendances** : torch 2.15.0+cpu, voxcpm 2.0.3, soundfile, librosa (mesures), faster-whisper (contrôle). Modèle 4,6 Go (Apache-2.0), empreinte vérifiée contre Hugging Face. Tout est hors dépôt.
- **Guide officiel VoxCPM** (usage guide) : étapes conseillées 4 à 30, davantage = plus de détail et de naturel ; textes très courts instables (entraînement sur ≥ 1 s environ) ; le point crée une vraie pause, la virgule une pause courte.

## 3. Méthode (phases 2 et 3)
1. **Référence** de chaque voix par Voice Design : `(description)` + les 4 phrases, seed fixe (A 1101, B 2202, C 3303, D 4404). Descriptions recopiées telles quelles de la commande.
2. **Tests** : chaque élément de la commande (41 au total) généré **seul**, en clonage « fidèle » de la référence de sa voix (audio de référence + sa transcription exacte, mode Hi-Fi de VoxCPM2), même seed.
3. **Séries** : chaque groupe d'un seul tenant, éléments séparés par des points, puis **découpé** aux silences les plus longs (`analyser`). Aucune voyelle n'est étirée ni retouchée.
4. Réglages finaux : 30 étapes, cfg 2,0, `retry_badcase` activé (3 essais, défaut de voxcpm), `normalize` et `denoise` coupés. Tout est consigné dans `parametres.json`.

### Choix appuyés par des essais (voix A, mesurés)
| Essai | Résultat | Décision |
|---|---|---|
| 10 étapes, virgules (`experience_essai10_*`) | 4 phrases exactes ; بَاءٌ, ثَاءٌ inintelligibles ; مُدَرِّسٌ suivi de 4 s de phrase inventée ; séries de syllabes impossibles à découper | passer à 30 étapes, séparer les séries par des points |
| 30 étapes, mode « consigne » (timbre seul + consigne de diction) | ajouts inventés (حَاءٌ 5,8 s, خَاءٌ « خاؤن ترددين أرمين »), séries non découpables | **écarté** |
| 30 étapes, mode « fidèle » | مُدَرِّسٌ correct ; séries découpables | **retenu** |

## 4. Comparaison objective (phase 4)
Whisper large-v3 local transcrit les mots et phrases (pas les syllabes seules : ce ne sont pas des mots). Un élément est « reconnu » si ses lettres transcrites sont les attendues ; un tanwin entendu (« ون » ou « ن » final) est accepté. **Indicateur seulement** : Whisper peut se tromper dans les deux sens (exemple : il invente « اشتركوا في القناة » sur un morceau presque silencieux).

| Mesure | Voix A | Voix B | Voix C | Voix D (féminine) |
|---|---|---|---|---|
| Référence (4 phrases) transcrite | exacte | exacte | exacte | exacte |
| 4 phrases isolées | 4/4 | 4/4 | 4/4 | 4/4 |
| Mots et noms de lettres reconnus, isolés (22) | 14 | 13 | **17** | 16 |
| Mêmes, découpés de la série (22) | **19** | 11 | 17 | 18 |
| Séries découpables (9) | 8 | 6 | 8 | 8 |
| Générations aberrantes | الشَّمْسُ isolé : 5,8 s de syllabes inventées | série emphatiques : 15,8 s ; بَ 1,6 s ; بُ 2,3 s | aucune repérée | aucune repérée |
| Stabilité du timbre (empreinte spectrale, isolés / référence) : moyenne ; éléments < 0,7 | **0,93 ; 0** | 0,76 ; 10 | 0,88 ; 2 | 0,79 ; 7 |
| Volume des isolés (RMS médian) ; crête max | −9,5 dBFS ; −0,0 dBFS | −12,5 ; −0,0 | **−27,4 ; −10,4** (très faible) | −11,2 ; −0,0 |
| Écrêtage (échantillons ≥ 0,999) | 0 | 0 | 0 | 0 |
| Silences intérieurs > 0,5 s (isolés) | 0 | 0 | 0 | 0 |
| Brève / longue isolées, durée sonore (بَ/بَا, بِ/بِي, بُ/بُو) | 0,24/0,34 ; 0,34/0,40 ; 0,26/0,32 | 1,56/0,32 ; 0,30/0,40 ; 2,28/0,42 | 0,28/0,40 ; 0,32/0,48 ; 0,24/0,46 | 0,34/0,34 ; 0,46/0,40 ; 0,30/0,36 |
| Hauteur médiane (F0) référence | 146 Hz | 172 Hz | 157 Hz | 232 Hz |
| F0 des 4 phrases isolées | 144 à 149 Hz | 111 à 188 Hz | 107 à 161 Hz (1 non mesurée) | 239 à 264 Hz |
| Durée de la référence (même texte : plus long = plus lent) | 19,2 s | 14,1 s | 15,5 s | 17,0 s |

Lecture (A à D) :
- **A** a le timbre le plus régulier et donne les meilleurs morceaux découpés. Ses isolés sont moins sûrs (alif, tā', thā'). L'écart entre brève et longue est faible (rapport 1,2 à 1,4), à vérifier à l'oreille.
- **B** est instable : timbre qui varie, séries qui dérapent, syllabes isolées anormalement longues. **À écarter.**
- **D** (ajoutée à la demande du propriétaire : femme, littéraire, lente et claire) : référence et phrases exactes, hauteur stable sur les phrases (239 à 264 Hz), bonnes découpes (18/22). Mais **elle ne distingue presque pas brève et longue** (بَ/بَا identiques, بِ plus long que بِي), son timbre varie sur 7 éléments courts, et elle est moins lente que A malgré la consigne.
- **C** est la mieux reconnue en isolé, et marque le plus nettement les voyelles longues (rapport 1,4 à 1,9). Mais son enregistrement est très faible (environ 18 dB sous A), et sa hauteur varie beaucoup sur les éléments courts. Cela peut venir d'une voix grave ou « craquée », ou d'erreurs de la mesure : à écouter.
- La mesure de hauteur (pyin) n'est pas fiable sur des éléments de moins d'une seconde (elle tombe à son plancher de 60 Hz, même pour la voix féminine) : seules la référence et les phrases comptent. La durée sonore inclut la consonne : ce n'est pas une mesure de la voyelle seule.

### 4 bis. Voix studio E et F (16 décembre 2026)
**Méthode.**
- Deux descriptions nouvelles (présentateur et présentatrice d'une chaîne d'information en arabe littéral, voix posée et constante, prise de son rapprochée en studio traité) : `VOIX['E']`, `VOIX['F']` de `work/mad012/voix.py`.
- **Référence choisie parmi 4** par voix (`generer --candidats`, puis `choisir`) : transcription Whisper exacte d'abord, puis hauteur la plus régulière (écart type de F0 en demi-tons). Résultat dans `candidats.json` :
  - E : seeds 5505, 5515, 5525, 5535 toutes exactes, F0 2,0 à 3,9 demi-tons → **5525** (2,0) ;
  - F : 6616 fausse (écart 0,57) ; 6606, 6626, 6636 exactes, 2,4 à 4,4 demi-tons → **6606** (2,4).
- Tests et séries ensuite exactement comme A à D (30 étapes, cfg 2,0, clonage fidèle).
- **Traitement studio** (`studio`, copie dans `studio/`, originaux intacts) :
  - silences de début et de fin égalisés (0,1 s de marge + 0,25 s) ;
  - coupe-bas 70 Hz ;
  - compression douce 2:1 ;
  - niveau de parole commun (RMS des passages parlés à −20 dBFS) ;
  - crête limitée à −1 dBFS.
  - **Aucun étirement** : la durée de chaque fichier est vérifiée égale, à l'échantillon près, au morceau gardé plus ses bords.

**Résultats** (mots et phrases reconnus comptés par `compter`, règle écrite dans le script ; ce comptage donne pour C et D une unité de moins que le comptage à la main de la section 4) :

| Mesure | A | B | C | D | **E (homme)** | **F (femme)** |
|---|---|---|---|---|---|---|
| Reconnus isolés (22) | 14 | 13 | 16 | 16 | **19** | 15 |
| Reconnus découpés de la série (22) | **19** | 11 | 16 | 17 | 14 | 14 |
| Séries découpables (9) | 8 | 6 | 8 | 8 | 6 | 7 |
| Phrases isolées exactes | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 | 4/4 |
| Stabilité du timbre : moyenne ; éléments < 0,7 | 0,93 ; 0 | 0,76 ; 10 | 0,88 ; 2 | 0,79 ; 7 | **0,95 ; 0** | 0,94 ; 1 |
| F0 des 4 phrases | 144 à 149 Hz | 111 à 188 | 107 à 161 | 239 à 264 | 155 à 167 (question : 237) | **202 à 204** |
| Brève / longue, durée sonore (بَ/بَا ; بِ/بِي ; بُ/بُو) | 0,24/0,34 ; 0,34/0,40 ; 0,26/0,32 | 1,56/0,32 ; 0,30/0,40 ; 2,28/0,42 | 0,28/0,40 ; 0,32/0,48 ; 0,24/0,46 | 0,34/0,34 ; 0,46/0,40 ; 0,30/0,36 | 0,50/0,62 ; 0,62/0,72 ; **0,96/0,78** | 0,24/0,42 ; **0,52/0,42 ; 0,46/0,40** |
| Générations aberrantes | الشَّمْسُ 5,8 s | plusieurs | aucune repérée | aucune repérée | غَ isolé 4,3 s | ضَ isolé 4,6 s |
| Écart type du niveau des isolés, brut → studio | 0,8 → 0,0 dB | 2,5 → 0,0 | 2,9 → 0,0 | 2,4 → 0,0 | 2,4 → 0,4 | 1,7 → 0,1 |
| Durée de la référence | 19,2 s | 14,1 s | 15,5 s | 17,0 s | 15,7 s | 17,4 s |

Lecture E et F :
- **E** est la voix la plus uniforme mesurée : timbre le plus constant, aucun élément hors timbre, et le plus de mots reconnus en isolé. Mais ses syllabes isolées sont longues et la brève بُ dure plus que la longue بُو. Ses séries se découpent moins bien (6/9) ; son غَ isolé est raté.
- **F** a la hauteur la plus régulière de toutes sur les phrases et un timbre très constant. Mais elle distingue mal بِ/بِي et بُ/بُو (brève plus longue que la longue), et son ضَ isolé est raté.
- Le traitement studio rend le niveau identique d'un fichier à l'autre et d'une voix à l'autre. Il ne change ni la prononciation, ni le timbre, ni les durées.
- Correction du découpage (16 décembre) : un clic de moins de 50 ms au début des séries de E décalait tous les morceaux d'un rang. Ces clics sont désormais ignorés, au début du fichier seulement, et les résultats de A à D sont inchangés.

### 4 ter. Essai de la voix F sur l'alphabet et des mots de l'appli (16 décembre 2026)
- Le propriétaire trouve **F** « bien » et demande l'alphabet et des mots du cours avant de décider.
- **Textes, pris dans l'appli** (`app/content/fr/alphabet.json`, `essai_F/textes.json`) :
  - les 29 noms de lettres (`nom_ar`, de أَلِفٌ à هَمْزَةٌ) ;
  - 22 mots des fiches, choisis pour les sons difficiles (emphatiques, ع/غ, ح/خ, chadda, solaires, hamza).
- **Mêmes réglages que F** (seed 6606, référence `F/reference.wav`, 30 étapes, clonage fidèle) : récitation d'un trait (série) et chaque élément seul ; traitement studio.
- **À écouter** :
  - `essai_F/F_alphabet_recite.mp3` (25,6 s) et `F_alphabet_un_par_un.mp3` (prises isolées mises bout à bout, 0,5 s entre elles) ;
  - `F_mots_recites.mp3` et `F_mots_un_par_un.mp3`.
  - Ce sont des MP3 d'écoute ; les originaux WAV 48 kHz 24 bits sont dans `essai_F/F/` et `essai_F/studio/F/`.
- **Résultats**
  - Les deux récitations d'un trait sont complètes et dans l'ordre (contrôle Whisper par morceaux).
  - Deux lettres seules étaient ratées et ont été **reprises avec la seed 6607**, notée dans `parametres.json` ; les prises ratées sont gardées dans `essai_F/ratees/` :
    - ثَاءٌ (1,9 s avec des syllabes en trop) ;
    - زَايٌ (7,4 s de texte inventé).
  - Mots seuls : 20/22 reconnus. Lettres seules : la plupart reconnues, souvent avec un tanwin entendu (« ون »).
  - **Doutes à écouter** :
    - lettres : عَيْنٌ (Whisper « أين », ع non entendu), كَافٌ (« أس »), حَاءٌ (« تاب »), خَاءٌ (« خ »), ظَاءٌ (« ضاء »), ثَاءٌ reprise (« ساقن ») ;
    - mots : قَلَمٌ (« ألم »), عِنْدَ (« أنجل »), خَرَجَ (« آخر وجه »).
  - Whisper se trompe souvent sur un mot très court : ces doutes ne sont pas des fautes établies.
- **Limites**
  - Les lettres isolées sont courtes (0,6 à 1 s de fichier) : débit vif pour un débutant.
  - Le découpage automatique d'une longue série ne fonctionne pas : les pauses entre les noms sont trop courtes. Pour l'appli, il faudrait donc générer chaque élément seul et refaire les prises ratées.

## 5. Recommandation (provisoire, à confirmer à l'oreille)
0. **Mise à jour du 16 décembre** : pour la demande « professionnelle, studio, standardisée », écouter d'abord **E studio** (homme, la plus uniforme) et **F studio** (femme, hauteur la plus régulière), puis **A studio** pour comparer. Pour E et F, écouter surtout les voyelles (بَ/بَا, بِ/بِي, بُ/بُو) : leurs mesures montrent des brèves trop longues. Le traitement studio s'applique à la voix choisie, quelle qu'elle soit.
1. **Écouter A, C et D** ; B est écartée par les mesures. Pour D, écouter surtout les voyelles (بَ/بَا, بِ/بِي, بُ/بُو).
2. Si le timbre plaît autant : **A pour la stabilité** (1 474 fichiers d'une même voix), à condition qu'un arabophone confirme les voyelles longues. Sinon **C pour la netteté des mots et des voyelles longues**, avec un simple gain de volume en production (changement de niveau, pas de traitement du timbre).
3. Méthode de production conseillée, quelle que soit la voix :
   - phrases et mots : génération isolée en clonage fidèle de la référence ;
   - noms de lettres : série puis découpage ;
   - syllabes : à traiter à part (voir limites) ;
   - contrôle automatique des durées anormales, puis régénération avec une autre seed notée ;
   - écoute humaine de tout avant intégration (MAD-004).

## 6. Limites restantes
- **Syllabes seules** (بَ, حَ, صَ…) : le modèle est fragile sous une seconde. Les séries de syllabes sont rapides et leur découpage n'est pas fiable (les morceaux des emphatiques de A durent de 0,08 à 0,7 s). Pistes à essayer avant la production, sans étirer de voyelle : porteur court (« هَذَا بَ »), ou séries plus lentes.
- **Linguistique** : rien n'est validé. Ni Whisper ni les mesures ne jugent l'emphase (ص/س, ط/ت, ض/د, ظ/ذ), ع/غ, ح/ه, la gémination, les lettres solaires ni les désinences ; un arabophone doit écouter (MAD-004). L'alif et le tā' isolés de A sont douteux pour Whisper.
- **Reproductibilité** : seeds et réglages notés. Sur un autre processeur ou sur carte graphique, les calculs ne sont pas identiques au bit près ; un même réglage peut donner une prise légèrement différente.
- **Descriptions** : VoxCPM2 suit la description « selon la voix et la langue » (doc VoiceStudio) ; l'âge et le caractère demandés ne sont pas mesurables automatiquement.
- **Studio** : compression et niveau commun rendent les fichiers réguliers, mais ne corrigent ni une syllabe ratée ni une voyelle mal dosée. Les silences de bord sont mesurés à −40 dB sous la crête : une fin de mot très douce pourrait être raccourcie, à vérifier à l'écoute. Le niveau −20 dBFS est un choix de départ, à confirmer sur téléphone.
- **Choix de la référence** (E, F) : sur deux mesures seulement (Whisper, régularité de la hauteur) ; les candidates écartées n'ont pas été écoutées.
- **Licence** : VoxCPM2 Apache-2.0 (usage commercial permis) ; voix entièrement synthétiques, sans clonage d'une personne réelle.

## 7. Refaire (phase 5, scripts reproductibles)
```bash
python3 -m venv venv
venv/bin/pip install --index-url https://download.pytorch.org/whl/cpu torch torchaudio   # carte NVIDIA : build CUDA à la place
venv/bin/pip install "voxcpm==2.0.3" soundfile faster-whisper
# modèle : openbmb/VoxCPM2, révision 7936080b41163874f38610f46f438e2c0757f9fd, dans un dossier MODELE
venv/bin/python -I work/mad012/voix.py generer --modele MODELE --sortie SORTIE --voix A,B,C --etapes 30
venv/bin/python -I work/mad012/voix.py analyser --sortie SORTIE --whisper DOSSIER_FASTER_WHISPER_LARGE_V3
```
Voix studio : `generer --voix E --candidats 5505,5515,5525,5535`, puis `choisir --sortie SORTIE --whisper …`, seed retenue dans `VOIX`, candidate copiée en `E/reference.wav`, puis `generer --voix E,F`, `analyser`, `compter`, `studio`.
`generer` reprend où il s'est arrêté (fichiers déjà faits sautés). Options d'expérience : `--mode consigne`, `--groupes lettres,chadda`.
