# Contexte : audio (sons, voix, écoute)

## Règles
- Fichiers intégrés seulement (`app/sons/`, catalogue `app/content/fr/sons.json`) ; **jamais** `speechSynthesis` ni la voix du téléphone (MAD-011, `DECISIONS.md`).
- Une seule voix : **F** (VoxCPM2, présentatrice, licence Apache 2.0), clonée sur sa référence d'origine `docs/audits/MAD-012_voix/F/reference.wav` avec sa transcription (méthode de l'essai F ; la référence « liste » a donné un son jugé mauvais, 18 décembre 2026). Piper retiré (MAD-013). Changer de voix ou de moteur : accord du propriétaire.
- Synthèse locale ; rien envoyé à un service. Modèle hors dépôt (à retélécharger pour `fabriquer`).
- Tous les sons sont **provisoires** jusqu'à l'écoute d'un arabophone (MAD-004, `sons.py valider`).
- F1 : une écoute ne compte que si le son est allé au bout avant la réponse ; son absent ou illisible : « son indisponible », jamais crédité.
- Lettre seule ou liste de lettres : on entend le(s) nom(s) ; mot coupé par la tatouil : le mot entier ; jamais de consonne nue (`aJouer` dans `app/app.js` = `jouable` dans `scripts/sons.py` : les garder identiques).
- Aucun micro, aucune invitation à parler (MAD-010).
- **Plus aucun son pour un texte de plus d'un mot** (MAD-013, décision du 17 décembre 2026) : `phrase()` dans `app/app.js` (= `exclusion()` de `sons.py`) : ni bouton, ni lent, ni « indisponible », ni toucher, ni lecture auto ; les mots seuls gardent tout (F1). `build_contenu.py` refuse un `audio` de plus d'un mot. ×3 retiré ; lent gardé (sons proches, modèles d'un mot).

## Fichiers
- `app/lecteur.js` (lecteur, `cle()`), `app/app.js` (`parler`, `aJouer`, `phrase`, `sonDispo`, `caseSon`, `chargerSons`, `testerSon`), `app/style.css` (`.son`, 44 px).
- `scripts/sons.py` : convertisseur arabe → phonèmes (`test`, 43 cas), `inventaire`, `produire --modele <VoxCPM2> --whisper <faster-whisper> [--lot lettres|mots] [--refaire id,…] [--originaux <dossier>]`, `ecoute` (page `docs/audits/MAD-013_ecoute.html`, douteux d'abord), `importer`, `valider`, `verifier --rapport`.
- `scripts/voix.py` : `studio_wav` (−18 dBFS, coupe-bas, compression, aucun étirement), `mesurer`, `timbre`, `reconnu` ; environnement hors dépôt (venv torch, voxcpm 2.0.3, faster-whisper, modèles VoxCPM2 et Whisper large-v3).
- Synthèse arrêtée (18 décembre 2026) : le propriétaire enregistre les 822 sons ; découpe, nettoyage et `sons.py importer` selon `docs/audits/MAD-013_reprise.md` ; sons actuels gardés jusque-là. Son manquant : commande gardée, libellé « à venir ». Les tanwīn des séances (`L02.un`, `L03.un`, `L08.un`, `L12.un`, `L24.un`) restent des cibles même hors des fiches.
- Fiche de lettre (`pistes_lettre` = `logic.pistesLettre`) : nom ; َ ُ ِ ; ا و ي longues ; soukoun أَXْ ; rien d'autre (tanwīn et chadda retirés le 18 décembre 2026). Cas adaptés : ا = بَا تَا سَا ; ء = أَ أُ إِ / آ أُو إِي / بَأْ.
- `scripts/test_sons.py` (pannes provoquées) ; `build_contenu.py` appelle `sons.couverture()`.
- `docs/audits/MAD-011_inventaire.csv`, `MAD-011_couverture.md` (générés), `MAD-011_livraison.md`, `MAD-011_echantillon/`.
- `docs/v4/referentiel_audio.md` (généré par `work/v4/referentiel_audio.py`).

## Ajouter ou changer un texte arabe écoutable
1. Modifier le contenu (script Python `-I`, voir `seances.md`).
2. `python3 -I scripts/sons.py inventaire` puis `venv/bin/python scripts/sons.py produire …` (sans `-I` : le script ajoute lui-même `scripts/`) ; un texte sans toutes ses voyelles est refusé : corriger le contenu, ne rien inventer.
3. `verifier --rapport` ; `build_contenu.py` ; puis `VERSION` dans `app/sw.js`.

## Pièges connus
- `produire` : 3 prises au plus (seeds 6606, 6607, 6608), reprise seulement sur défaut de son (durée, silence intérieur, niveau) ; timbre < 0,8, Whisper (mots de 3 lettres et plus) et longue pas 1,25 × plus longue que la brève sont **signalés** (`douteux`) sans relancer. Jamais d'étirement artificiel. Les reprises en boucle de MAD-013 (jusqu'à 15 prises) gardaient des prises moins nettes : retirées. Ponctuation finale essayée (rien, « . », « ، ») : aucun effet constant, non retenue.
- `verifier` attrape une brève pas plus courte que sa longue : refaire avec `--refaire`.
- ع en début de mot reste faible (Whisper entend « أين ») : écoute humaine obligatoire (MAD-004).
- Une référence coupée avant la fin fait « finir la liste » au modèle en tête de chaque son : références seed 6607 rejetées.
- L'inventaire doit parcourir **tout** le contenu (fiches de l'alphabet comprises) : la sonde « sons indisponibles » de `tests/e2e.js` révèle un oubli.

## Voix (MAD-013, 18 décembre 2026)
- Voix F choisie par le propriétaire (17 décembre 2026) ; Piper et les candidates de MAD-012 ne servent plus (`docs/audits/MAD-012_livraison.md` pour l'historique).
- Production : `scripts/sons.py produire` (VoxCPM2 local, 30 étapes, cfg 2,0 ; clonage sur `MAD-012_voix/F/reference.wav` ; studio −18 dBFS ; MP3 44,1 kHz 96 kb/s). Environ 10 à 25 s par prise sur 4 processeurs ; lot lettres environ 6 h, lot mots environ 9 h.
- Chaque son garde dans `sons.json` : `voix`, `seed`, `essais`, `parole_s`, `timbre`, `whisper`, `douteux`.

## État (18 décembre 2026)
- 979 cibles (lettres 387, mots et fragments 592), 979 fichiers F ; 504 exclusions justifiées (dont les phrases) ; 0 écouté ni approuvé par un humain.
- 89 sons douteux d'après les contrôles automatiques (24 lettres, 65 mots ; 78 fois « Whisper entend » autre chose, souvent une simple graphie) : `docs/audits/MAD-013_ecoute.html`, douteux d'abord.
- `verifier` : 13 refus brève/longue sur 10 paires de lettres (L05, L07, L13, L14, L21, L22, L24, L25, L28), restés après reprises : à juger à l'oreille (MAD-004).
- Page d'essai Claude : pas mise à jour (aucune autorisation demandée).
