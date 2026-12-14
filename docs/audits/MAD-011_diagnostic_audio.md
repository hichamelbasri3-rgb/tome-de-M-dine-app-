# MAD-011 — Diagnostic de l'audio et cadrage (Astra, 14 décembre 2026)

Base inspectée : dépôt `hichamelbasri3-rgb/tome-de-M-dine-app-`, branche `main`, commit `de52398a13852bc82986eb2b4b504849d47acadf` (dernier commit fonctionnel `5bd85c7`).
Signalement du propriétaire : pas d'audio notamment pour les premières lettres et mots ; un petit symbole audio à côté de chaque élément ; voix masculine neutre préproduite par Claude et non par le téléphone.

## Constats indépendants sur le dépôt

| Contrôle | Constat |
|---|---|
| Catalogue `app/content/fr/sons.json` | 29 entrées distinctes selon la clé du lecteur |
| Fichiers `app/sons/` | 29 MP3, 384 978 octets au total ; tous les chemins du catalogue existent dans l'arbre Git et dans la liste du service worker |
| Pilote A-004 | 3 noms + 9 syllabes brèves + 9 longues (ج ح خ) + 8 textes d'exercices/quiz |
| Noms des lettres | 3 sur 29, les 26 autres absents |
| Mots des fiches de l'alphabet | 0 sur 79 textes distincts (115 occurrences, champs exemple.ar et mots[].ar) |
| Vocabulaire `mots.json` | 2 sur 75 entrées non-lettres (106 entrées dont 31 de catégorie lettre), à savoir مِفْتَاحٌ et بِخَيْرٍ |
| Phrases de `mots.json` | 0 sur 83 |
| Vocabulaire hors livre de `mots.json` | 0 sur 97 |
| Modèles validés par un humain | 0, selon le catalogue et les preuves de Claude |

Les décomptes de correspondance utilisent **exactement** la fonction `cle()` de `app/lecteur.js` (NFC, suppression de la ponctuation reconnue, espaces normalisés, harakāt conservés). Les listes de catégories se recoupent : ne pas additionner ces dénominateurs. Le référentiel V4 contient 696 cibles *historiques*, non 696 fichiers réellement présents.

## Cause technique

- `app/app.js` lignes 174–201 : cherche une voix arabe système avec `speechSynthesis.getVoices()` ; la disponibilité dépend du lecteur et d'une protection contre l'envoi de consonnes nues.
- `app/lecteur.js` : `disponible(t)` renvoie vrai si la clé a un fichier OU s'il existe une voix de l'appareil ; si le MP3 manque ou échoue avant lecture, le lecteur peut basculer vers la voix de l'appareil.
- `app/app.js` lignes 285–294 : `boutonSon()` appelle `attenteSon()` ; un son non disponible produit un `span hidden`, au lieu d'un haut-parleur. Les commandes apparaissent si une voix système arrive ; ce n'est pas le fonctionnement souhaité.
- `blocFormes()`, `seriesSons()`, `pistesLettre()`, `ecranLettre()`, `blocMot()` et `carteMot()` disposent déjà de mécanismes de lecture ; `seriesSons()` ne montre une série que lorsque tous ses fichiers existent. Les cartes de lettres nues exigent une résolution vers le nom ou une syllabe appropriée.
- `scripts/sons.py` est actuellement fixé au CSV `docs/audits/MAD-009_cibles_A-004.csv` ; le catalogue et le cache ne peuvent pas représenter automatiquement toute la couverture actuelle sans adaptation.
- `app/app.js` initialise le catalogue via fetch ; un échec est avalé et l'ancienne logique se contente de la voix système. En MAD-011 l'échec doit être explicite, sans changer l'enseignement.
- `app/sw.js` version `mam-2026-12-14-mad010-2` : les 29 chemins sont inscrits en dur. La mise à jour et le cache doivent s'adapter à un catalogue plus grand sans mélanger les versions.
- La page d'essai privée est encore, selon STATUS et le relais, sur `3e5b655` (13 décembre). Elle n'inclut pas les dernières corrections. L'empaquetage des fichiers et la lecture dans cet aperçu sont à vérifier séparément ; aucune actualisation sans autorisation explicite.

## Reproduction du défaut

Exécution indépendante dans Node.js du fichier `app/lecteur.js` exact du commit de référence, avec le catalogue réel. Instancier `creerLecteur`, appeler `charger(catalogue)`, puis `fichierDe(t)` et `disponible(t)` sans voix et avec une voix système simulée :

| Texte | Fichier | Disponible sans voix | Disponible avec voix système simulée |
|---|---|---|---|
| أَلِفٌ | non | non | oui |
| بَاءٌ | non | non | oui |
| جِيمٌ | oui | oui | oui |
| حَاءٌ | oui | oui | oui |
| خَاءٌ | oui | oui | oui |
| بَيْتٌ | non | non | oui |
| جَمَلٌ | non | non | oui |
| مِفْتَاحٌ | oui | oui | oui |
| كِتَابٌ | non | non | oui |

Cette reproduction teste les décisions de disponibilité du vrai lecteur, pas la restitution sonore d'un MP3. Le code confirme pourquoi l'icône est absente sur un appareil dépourvu de voix arabe.

## Ne pas confondre résultats de Claude et audit

Le rapport `docs/audits/MAD-009_010_corrections.md` et ses preuves consignent 76/76 tests unitaires, 20/20 T01–T20, 53/53 cas nommés, 29/29 MP3 décodables et lus hors ligne. Ces tests vérifient les 29 fichiers existants, pas la couverture générale de l'alphabet ou des 26 séances. Les tests de repli sur la voix système étaient conformes à l'ancienne décision. MAD-011 les remplace par des tests de lecture intégrée exclusive et de panne explicite, sans affaiblir F1.

Le modèle déjà employé est Piper ClArTTS `ar_JO-clartts-medium` (un locuteur homme, source et droits documentés dans `MAD-009_sons_A-004.md`, synthèse locale). Le rapport indique des corrections manuelles des phonèmes et des durées brèves/longues. Une neutralité et une prononciation naturelles ne peuvent pas être déduites du seul nom du modèle ; faire écouter des échantillons.

## Décision de cadrage

**MAD-011 P0, PRÊT**, fiche normative dans `TASKS.md`, décision dans `DECISIONS.md`. Étendre aux contenus existants, avec priorité aux lettres et aux mots débutants ; remplacer la dépendance à la voix système par la lecture exclusive des fichiers intégrés. Couverture automatique vérifiable, pas de nouveau pilote en guise de livraison complète. Préserver MAD-010 et les acquis antérieurs. Réalisation par Claude Code, audit indépendant par Astra et validation finale par le propriétaire. MAD-004 reste nécessaire pour la validation humaine des sons.

Limites : Astra n'a pas écouté les 29 MP3, exécuté une recette navigateur complète, ni confirmé la page privée sur un téléphone réel. Le contre-audit indépendant des quatre corrections MAD-009/010 reste à faire. Ce commit de cadrage ne modifie pas l'application et ne publie rien.
