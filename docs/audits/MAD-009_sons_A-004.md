# MAD-009 : modèles sonores de A-004 (provenance, droits, validation)

Généré à partir de `app/content/fr/sons.json` (`python3 -I scripts/sons.py verifier` pour le recontrôler).

## Provenance et droits (tous les fichiers)
- **Source** : synthèse vocale locale, moteur Piper 1.9.1, voix `ar_JO-clartts-medium` (corpus ClArTTS, arabe classique, un seul locuteur, un homme : environ 12 h extraites d'un livre audio LibriVox, selon le résumé de l'article ClArTTS, arXiv 2303.00069 ; vérifié le 14 décembre 2026, site www.clartts.com injoignable depuis l'environnement de Claude Code), téléchargée une fois depuis Hugging Face avec l'accord du propriétaire (13 décembre 2026). Somme sha256 de la voix : `51b34b7b88800a6c76ec6e7ea9a6f968b7c8a76803ca7cf4410b0fc801bc8a09`.
- **Droits** : licence CC BY 4.0 selon la fiche du modèle. Attribution due : corpus ClArTTS et voix Piper. Aucun texte envoyé à un service ; aucune dépense.
- **Texte** : uniquement les cibles de `docs/audits/MAD-009_cibles_A-004.csv` (noms de lettres, syllabes, mots déjà présents dans A-004). Aucun texte de livre.
- **Traitement** : phonèmes écrits par `scripts/sons.py` (le phonétiseur par défaut perdait le tanwīn et allongeait les brèves) ; voyelle des syllabes calibrée (brève ≈ 0,15 s, longue ≈ 0,34 s, rapport ≥ 1,8) ; volume normalisé à −16 LUFS ; MP3 mono 96 kbit/s.
- **Statut** : **provisoire** pour les 29. Aucun modèle n'est approuvé par un humain. Validation prévue : écoute par un arabophone sur haut-parleur de téléphone (MAD-004), puis `scripts/sons.py valider <ids> --par <nom>`. Un enregistrement humain peut remplacer un fichier (`scripts/sons.py importer`).

## Fichiers

| Cible | Texte | Usage | Fichier | Durée (s) | Statut |
|---|---|---|---|---|---|
| A-004.e1.1 | خَالٌ | mot | `app/sons/A-004.e1.1.mp3` | 1.12 | provisoire |
| A-004.e1.2 | حَالٌ | mot | `app/sons/A-004.e1.2.mp3` | 1.09 | provisoire |
| A-004.e1.3 | مِفْتَاحٌ | mot | `app/sons/A-004.e1.3.mp3` | 1.3 | provisoire |
| A-004.e5.1 | جَيْبٌ | mot | `app/sons/A-004.e5.1.mp3` | 1.12 | provisoire |
| A-004.e5.2 | تَحْتَ | mot | `app/sons/A-004.e5.2.mp3` | 1.12 | provisoire |
| A-004.q3 | بِخَيْرٍ | mot | `app/sons/A-004.q3.mp3` | 1.38 | provisoire |
| A-004.q7 | حَبِيبٌ | mot | `app/sons/A-004.q7.mp3` | 1.2 | provisoire |
| A-004.q8 | خَابَ | mot | `app/sons/A-004.q8.mp3` | 1.09 | provisoire |
| L05.a | جَ | breve | `app/sons/L05.a.mp3` | 0.78 | provisoire |
| L05.aa | جَا | longue | `app/sons/L05.aa.mp3` | 1.2 | provisoire |
| L05.i | جِ | breve | `app/sons/L05.i.mp3` | 0.75 | provisoire |
| L05.ii | جِي | longue | `app/sons/L05.ii.mp3` | 0.96 | provisoire |
| L05.nom | جِيمٌ | nom | `app/sons/L05.nom.mp3` | 1.15 | provisoire |
| L05.u | جُ | breve | `app/sons/L05.u.mp3` | 0.73 | provisoire |
| L05.uu | جُو | longue | `app/sons/L05.uu.mp3` | 1.01 | provisoire |
| L06.a | حَ | breve | `app/sons/L06.a.mp3` | 0.96 | provisoire |
| L06.aa | حَا | longue | `app/sons/L06.aa.mp3` | 1.04 | provisoire |
| L06.i | حِ | breve | `app/sons/L06.i.mp3` | 0.86 | provisoire |
| L06.ii | حِي | longue | `app/sons/L06.ii.mp3` | 0.96 | provisoire |
| L06.nom | حَاءٌ | nom | `app/sons/L06.nom.mp3` | 1.07 | provisoire |
| L06.u | حُ | breve | `app/sons/L06.u.mp3` | 0.96 | provisoire |
| L06.uu | حُو | longue | `app/sons/L06.uu.mp3` | 1.12 | provisoire |
| L07.a | خَ | breve | `app/sons/L07.a.mp3` | 0.83 | provisoire |
| L07.aa | خَا | longue | `app/sons/L07.aa.mp3` | 1.09 | provisoire |
| L07.i | خِ | breve | `app/sons/L07.i.mp3` | 0.75 | provisoire |
| L07.ii | خِي | longue | `app/sons/L07.ii.mp3` | 1.01 | provisoire |
| L07.nom | خَاءٌ | nom | `app/sons/L07.nom.mp3` | 1.09 | provisoire |
| L07.u | خُ | breve | `app/sons/L07.u.mp3` | 0.86 | provisoire |
| L07.uu | خُو | longue | `app/sons/L07.uu.mp3` | 0.96 | provisoire |
