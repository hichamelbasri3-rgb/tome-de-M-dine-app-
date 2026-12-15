# MAD-012 : voix arabe définitive avec VoxCPM2, compte rendu de livraison

15 décembre 2026, Claude Code. Étude et prototypes seulement : **aucun son de MADINA modifié, appli inchangée, VoiceStudio non modifié, rien publié, aucune dépense, rien envoyé à un prestataire.** Aucune prononciation n'est déclarée validée : seules des mesures automatiques ont été faites.

## 1. À écouter d'abord
- Démonstrations (les 4 phrases de référence, une par voix) : [`MAD-012_voix/demo_voix_A.wav`](MAD-012_voix/demo_voix_A.wav), [`demo_voix_B.wav`](MAD-012_voix/demo_voix_B.wav), [`demo_voix_C.wav`](MAD-012_voix/demo_voix_C.wav), [`demo_voix_D.wav`](MAD-012_voix/demo_voix_D.wav) (voix féminine ajoutée le 15 décembre 2026 à la demande du propriétaire).
- Comparaison complète, page locale non publiée : ouvrir `docs/audits/MAD-012_voix/comparer.html` dans un navigateur, depuis une copie locale du dépôt. Pour chaque texte et chaque voix : génération isolée, morceau découpé de la série, mesures et transcription Whisper. Les 332 lecteurs audio se chargent (contrôle Chromium).
- Fichiers : `MAD-012_voix/{A,B,C}/reference.wav`, `isole/` (41 tests), `serie/` (9 groupes), `decoupe/` (morceaux des séries) ; WAV 48 kHz, 24 bits, mono, sans aucun traitement.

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

Lecture :
- **A** a le timbre le plus régulier et donne les meilleurs morceaux découpés. Ses isolés sont moins sûrs (alif, tā', thā'). L'écart entre brève et longue est faible (rapport 1,2 à 1,4), à vérifier à l'oreille.
- **B** est instable : timbre qui varie, séries qui dérapent, syllabes isolées anormalement longues. **À écarter.**
- **D** (ajoutée à la demande du propriétaire : femme, littéraire, lente et claire) : référence et phrases exactes, hauteur stable sur les phrases (239 à 264 Hz), bonnes découpes (18/22). Mais **elle ne distingue presque pas brève et longue** (بَ/بَا identiques, بِ plus long que بِي), son timbre varie sur 7 éléments courts, et elle est moins lente que A malgré la consigne.
- **C** est la mieux reconnue en isolé, et marque le plus nettement les voyelles longues (rapport 1,4 à 1,9). Mais son enregistrement est très faible (environ 18 dB sous A), et sa hauteur varie beaucoup sur les éléments courts. Cela peut venir d'une voix grave ou « craquée », ou d'erreurs de la mesure : à écouter.
- La mesure de hauteur (pyin) n'est pas fiable sur des éléments de moins d'une seconde (elle tombe à son plancher de 60 Hz, même pour la voix féminine) : seules la référence et les phrases comptent. La durée sonore inclut la consonne : ce n'est pas une mesure de la voyelle seule.

## 5. Recommandation (provisoire, à confirmer à l'oreille)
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
`generer` reprend où il s'est arrêté (fichiers déjà faits sautés). Options d'expérience : `--mode consigne`, `--groupes lettres,chadda`.
