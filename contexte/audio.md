# Contexte : audio (sons, voix, écoute)

## Règles
- Fichiers intégrés seulement (`app/sons/`, catalogue `app/content/fr/sons.json`) ; **jamais** `speechSynthesis` ni la voix du téléphone (MAD-011, `DECISIONS.md`).
- Une seule voix : **F** (VoxCPM2, présentatrice, licence Apache 2.0), clonée sur `docs/audits/MAD-013_reference.wav` (liste « ʿayn » de F, seed 6606 ; `REFERENCE_PROD`, `TEXTE_PROD` dans `sons.py`). Piper retiré (MAD-013). Changer de voix ou de moteur : accord du propriétaire.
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
- Fiche de lettre (`pistes_lettre` = `logic.pistesLettre`) : nom ; َ ُ ِ ; ا و ي longues ; soukoun أَXْ ; puis bloc tanwīn et chadda. Cas adaptés : ا = بَا تَا سَا ; ء = أَ أُ إِ / آ أُو إِي / بَأْ.
- `scripts/test_sons.py` (pannes provoquées) ; `build_contenu.py` appelle `sons.couverture()`.
- `docs/audits/MAD-011_inventaire.csv`, `MAD-011_couverture.md` (générés), `MAD-011_livraison.md`, `MAD-011_echantillon/`.
- `docs/v4/referentiel_audio.md` (généré par `work/v4/referentiel_audio.py`).

## Ajouter ou changer un texte arabe écoutable
1. Modifier le contenu (script Python `-I`, voir `seances.md`).
2. `python3 -I scripts/sons.py inventaire` puis `venv/bin/python scripts/sons.py produire …` (sans `-I` : le script ajoute lui-même `scripts/`) ; un texte sans toutes ses voyelles est refusé : corriger le contenu, ne rien inventer.
3. `verifier --rapport` ; `build_contenu.py` ; puis `VERSION` dans `app/sw.js`.

## Pièges connus
- `produire` : prises successives (seeds 6606 et suivantes, 5 au plus ; 10 pour une paire brève/longue) jusqu'à une prise sans défaut (durée, silence intérieur, niveau, timbre ≥ 0,8, Whisper pour les mots de 3 lettres et plus) ; sinon la meilleure, marquée `douteux`. La longue doit durer au moins 1,25 × la brève ; jamais d'étirement artificiel. Ponctuation finale essayée (rien, « . », « ، ») : aucun effet constant, non retenue.
- `verifier` attrape une brève pas plus courte que sa longue : refaire avec `--refaire`.
- ع en début de mot reste faible (Whisper entend « أين ») : écoute humaine obligatoire (MAD-004).
- Une référence coupée avant la fin fait « finir la liste » au modèle en tête de chaque son : références seed 6607 rejetées.
- L'inventaire doit parcourir **tout** le contenu (fiches de l'alphabet comprises) : la sonde « sons indisponibles » de `tests/e2e.js` révèle un oubli.

## Voix définitive (MAD-012, en cours de choix)
- Voix Piper actuelle **rejetée par le propriétaire** ; elle reste dans l'appli tant qu'aucune autre n'est choisie, validée (MAD-004) et commandée.
- Candidates VoxCPM2 A, B, C (hommes), D (femme, demandée le 15 décembre 2026), E et F (présentateur et présentatrice « studio », demandées le 16 décembre 2026) ; traitement studio en copie (`studio` : niveau commun −20 dBFS RMS, coupe-bas 70 Hz, compression 2:1, crête −1 dBFS, aucun étirement) : `docs/audits/MAD-012_livraison.md`, `docs/audits/MAD-012_voix/`, script `scripts/voix.py` (modèle et environnement hors dépôt, environ 7 Go de mémoire, sans carte graphique : 20 à 30 s par mot).
- Pièges : textes très courts (syllabe seule) instables ; mode « consigne » (clonage contrôlable + consigne) invente des suites ; Whisper hallucine sur un morceau presque silencieux ; mesure de hauteur peu fiable sous une seconde ; un clic au début d'une série décale le découpage (corrigé) ; E et F dosent mal brève et longue d'après les mesures.

## État (15 décembre 2026)
- 1 474 cibles, 1 474 fichiers (17 Mo), 61 exclusions justifiées ; 0 écouté ni approuvé par un humain.
- Page d'essai Claude : sons regroupés dans un seul fichier (limite de 512 fichiers), lus par `work/page_essai/essai-sons.js` ; hors ligne absent dans cette page (pas de service worker).
- Timbre Piper rejeté ; F jugée bien par le propriétaire (16 décembre 2026), essai F sur l'alphabet et 22 mots livré (`MAD-012_voix/essai_F/`) ; décision attendue. Prises ratées repérées par la durée, refaites avec une seed notée (`--seed`). MAD-011 À AUDITER.
