# MAD-012 : fiche de reprise (voix arabe définitive, VoxCPM2)

Fiche de travail à relire après une coupure, plutôt que l'historique. Ordre du propriétaire du 15 décembre 2026 (texte collé : phases 1 à 5).

## Contraintes (rappel)
- Ne modifier aucun son de MADINA, ni le fonctionnement de l'appli, ni le dépôt VoiceStudio ; ne pas générer les 1 474 fichiers.
- Rien publier, aucune dépense, aucun envoi du contenu à un prestataire ; moteur demandé : VoxCPM2 (`openbmb/VoxCPM2`), pas de remplacement silencieux.
- WAV 48 kHz gardés, pas de MP3 ; aucune prononciation déclarée validée par un test automatique.

## Faits établis
- Conteneur : 4 processeurs Xeon (AMX bf16), 15 Go de mémoire, **aucune carte graphique**. VoxCPM2 tourne sur processeur en bfloat16 (environ 7 Go de mémoire).
- Environnement hors dépôt : `…/scratchpad/mad012/venv` (torch 2.15.0+cpu, voxcpm 2.0.3, faster-whisper) ; modèle `…/mad012/modele` (révision `7936080b41163874f38610f46f438e2c0757f9fd`, celle qu'épingle VoiceStudio ; empreinte de `model.safetensors` conforme à Hugging Face) ; Whisper large-v3 (`Systran/faster-whisper-large-v3`, révision `edaa852e…`) dans `…/mad012/whisper`.
- Vitesse : référence de 15 s en 53 s (10 étapes) ; un mot isolé ≈ 12 à 19 s de calcul.
- VoiceStudio (lu, non modifié, `a9855fc`) : Voice Design = description entre parenthèses en tête du texte ; cfg 2,0 ; étapes 10 par défaut (1 à 64) ; `retry_badcase` coupé pour la vitesse.
- Guide officiel VoxCPM : étapes « 4 à 30 », plus = plus de détail ; textes très courts instables (entraînement ≥ 1 s) ; le point marque une vraie pause.

## Essai 1 (voix A, 10 étapes, clonage « fidèle », séparateur virgule)
- Référence et 4 phrases : transcription Whisper exacte.
- Mots isolés : بَاءٌ et ثَاءٌ inintelligibles ; مُدَرِّسٌ suivi de 4 s de phrase inventée ; autres mots corrects.
- Séries de syllabes trop rapides : découpage impossible (voyelles, proches, emphatiques).

## Fait (15 décembre 2026)
- Mode `fidele` retenu ; passage complet A, B, C ; livraison `docs/audits/MAD-012_livraison.md`, `docs/audits/MAD-012_voix/`. Choix du propriétaire attendu.

## En cours (16 décembre 2026) : voix « studio » E (homme) et F (femme)
- Demande du propriétaire : « voix plus professionnelle, son plus en mode studio, beaucoup plus standardisée, toujours arabe parfait ».
- Étapes : 1) `generer --voix E|F --candidats …` (4 références par voix, seeds E 5505-5535, F 6606-6636) ; 2) `choisir --whisper` (exactitude Whisper puis F0 la plus régulière) et fixer la seed dans `VOIX` ; copier la candidate retenue en `X/reference.wav` ; 3) `generer --voix E,F` ; 4) `studio` (copie `studio/` : bords égalisés, coupe-bas 70 Hz, compression 2:1, RMS actif -20 dBFS, crête -1 dBFS, aucun étirement vérifié) ; 5) `analyser --whisper` ; livraison, fiches, transmission.
- Essai `studio` sur A-D : écart type du niveau des mots isolés 0,8-2,9 dB devenu 0 dB.

## Avant (historique)
- Expérience voix A, 30 étapes, groupes lettres, voyelles, emphatiques, chadda : mode `fidele` contre mode `consigne` (clonage contrôlable + consigne de diction) ; séries séparées par des points. Sorties : `…/mad012/exp_fidele`, `…/mad012/exp_consigne`.
- Ensuite : passage complet des 3 voix avec le mode retenu, `analyser --whisper`, livraison (`docs/audits/MAD-012_…`), carte `TASKS.md`, fiches `contexte/audio.md`, transmission à Astra.

## Script
`work/mad012/voix.py` (`generer`, `analyser`) ; toutes les valeurs dans `parametres.json` et `mesures.json` de chaque dossier de sortie.
