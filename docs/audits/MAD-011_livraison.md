# MAD-011 — Livraison : audio intégré complet, une voix d'homme, aucune voix de l'appareil

Claude Code, 14 décembre 2026. Branche `main`. Commits : `aebb31b` (inventaire, convertisseur, échantillon), `0b79fd0` (1 363 sons : alphabet, A, B, R, Lexique), `85c32f6` (lecteur exclusif, lettres lues par leur nom), `59752d2` (mots propres aux fiches, ذَ refaite, رِيَالٌ), `3f99b05` (contrôles, cache, tests, documents), puis le commit de clôture (résultats, fiche, relais).

Statut demandé : **À AUDITER** (Astra). Tous les sons restent **provisoires** jusqu'à l'écoute d'un arabophone (MAD-004).

## 1. Ce qui change pour l'élève
- Un haut-parleur (zone tactile de 44 px) à côté de chaque lettre, syllabe, mot, phrase, réplique et texte à écouter : 29 fiches de l'alphabet, 26 séances, épreuve A, Lexique, cartes, Mes erreurs, albums.
- Le son vient toujours d'un fichier intégré, avec une seule voix d'homme en arabe classique. La voix du téléphone n'est plus jamais appelée.
- Lettre seule ou liste de lettres : on entend leur nom (ب → بَاءٌ ; « ب ي ت » → بَاءٌ، يَاءٌ، تَاءٌ ; ة → تَاءٌ مَرْبُوطَةٌ). Jamais une consonne nue. Mot coupé par la tatouil (الْـكِتَابُ) : on entend le mot entier.
- Lent (même timbre, débit 0,75) et ×3 là où ils existaient ; Réglages → Son : vitesse, lecture automatique, « Tester le son ».
- Son absent ou illisible : bouton « son indisponible » visible, « Touchez pour réessayer », lettres latines. Aucune écoute n'est créditée (F1).
- Hors ligne : tout le catalogue est mis en cache à l'installation.

## 2. Critères d'acceptation

### C1 Couverture réelle
- Inventaire machine-lisible : `docs/audits/MAD-011_inventaire.csv` (`python3 -I scripts/sons.py inventaire`) : **1 474 cibles**, dont 1 012 à haut-parleur ou en lecture lancée, et 462 en arabe à toucher.
  - Sources : fiches de l'alphabet (en entier), séances, épreuves, `mots.json`, `hors_livre.json`, `grammaire.json`, mots de découverte.
  - Clé de rapprochement : la même dans le lecteur (`cle()`, `aJouer`) et dans l'inventaire (`cle()`, `jouable`).
- **1 474 / 1 474** cibles reliées à un fichier présent, décodable, non muet, au bon texte et à la bonne empreinte.
  - Rapport par catégorie, par séance (26/26) et par écran commun, avec les 29 noms de lettres : `docs/audits/MAD-011_couverture.md` (`verifier --rapport`).
- **61 exclusions justifiées**. Aucune ne porte un haut-parleur, sauf les phrases à trou, qui ne sont jamais lues :

| Raison | Nombre |
|---|---|
| Phrase à trou (jamais lue) | 39 |
| Signe isolé sans voyelle complète (َ, ـَا ā…), touché seulement | 18 |
| Morceau de mot qui commence par un soukoun (رْدٌ, حْ) | 2 |
| Schéma avec chiffres (chaque mot a son propre son) | 1 |
| Trait de liaison ـ seul | 1 |

- Contrôle de livraison permanent : `build_contenu.py` appelle `sons.couverture()`.
  - Il refuse toute cible sans fichier, un texte différent, un fichier manquant, une empreinte différente ou un son sans cible.
  - `sons.py verifier` refuse en plus tout texte à haut-parleur exclu, sauf une phrase à trou.
- Pannes provoquées : `scripts/test_sons.py`, 0 échec (sortie : `preuves_MAD-011/test_sons.txt`).
  - Cas couverts : piste supprimée, fichier corrompu, fichier muet, fichier modifié sans le catalogue, son au mauvais texte, son sans cible, nouvelle séance B-099 sans son.

### C2 Voix uniforme
- Voix : Piper, modèle `ar_JO-clartts-medium` (un seul locuteur, un homme, arabe classique), empreinte sha256 `51b34b7b…0a09`.
  - Licences : modèle MIT (dépôt piper-voices) ; jeu de données ClArTTS sous CC BY 4.0, selon la fiche du modèle.
  - Mention dans Réglages → Crédits et dans `sons.json` (`voix`). La synthèse tourne en local : rien n'est envoyé à un service.
- Corrections phonétiques : `scripts/sons.py`, convertisseur arabe vocalisé → phonèmes, avec 43 cas de test. Il refuse un texte sans toutes ses voyelles.
  - Cas traités : ة, article (lettres solaires et lunaires), hamzat al-waṣl (en tête, en liaison, en milieu de mot), ى, آ, ٱ, nom de Dieu, pauses.
- Brève / longue :
  - sur les syllabes isolées, la voyelle est fixée à 0,15 s (brève) et 0,34 s (longue) par Rubber Band, sans changer la hauteur ni le timbre ;
  - `verifier` contrôle les 81 paires : rapport longue/brève d'au moins 1,8, et syllabe brève entière plus courte que la longue ;
  - ذَ a été refaite (consonne trop étirée : 1,15 s contre 0,91 s pour ذَا, puis 0,73 s).
  - 165 fichiers portent la mention de ce traitement.
- Échantillon envoyé au propriétaire : `docs/audits/MAD-011_echantillon/` (25 éléments, 47 s). **Avis du propriétaire sur le timbre : en attente.**
- États séparés (`sons.json`, rapport) : générés 1 474 ; valides techniquement 1 474 ; écoutés par un humain 0 ; approuvés 0.

### C3 Zéro dépendance système
- `app/lecteur.js` : fichiers seulement. Les raisons d'échec `absent` et `illisible` (rien n'a démarré en 5 s, erreur, lecture refusée) sont dites telles quelles, sans repli.
- Tests unitaires `app/lecteur.test.mjs` (15 du lecteur, 76 en tout) :
  - une fausse voix piège tout appel ; elle n'est jamais appelée ;
  - absent, illisible, lent, interrompu, ×3, dialogue, fin sans début.
- Recette `MAD011` :
  - avec `speechSynthesis` absent, puis avec une voix piégée (tout appel compté comme faute) : 10 vrais sons lus jusqu'au bout chaque fois ;
  - noms ا et ب, syllabes, بَيْتٌ, كِتَابٌ, A-001, A-002.
- Pistes en panne, dans `MAD009son`, `F1avantDelai`, `F1corrigeTardif` et `F1dictee` :
  - pistes testées : retard de 2 s, trop lente (7 s), illisible, absente (404), muette, interrompue, tardive ;
  - écoute à reprendre, hors score, jamais créditée si la fin n'a pas été entendue ;
  - « Tester le son » donne un diagnostic clair. Aucun appel au micro (sonde MAD-010).
- Anciens tests adaptés, chacun avec sa justification dans le code :
  - `voixSimulee` devient un faux lecteur audio, avec les mêmes modes ;
  - « fichier absent » n'est plus crédité, faute de repli ;
  - `MAD009son` : une lettre nue touchée fait entendre son nom, au lieu de « aucune lettre nue écoutable » ;
  - `B_modele`, `DIALOGUE_changement` : « sans son » = catalogue vide ;
  - `B_reprise` : catalogue réduit à A-004 ;
  - `B_avis` : toutes les écoutes en attente avant l'arrivée des sons ;
  - `V04`, `V27` : nouveaux textes ;
  - `MAJ` : l'enregistreur n'est exigé au départ que si la version de départ l'avait ;
  - essai complet : il attend la fin du son sur une carte d'écoute, comme un élève.

### C4 Interface
- Recette `MAD011`, vrais clics sur 53 écrans (29 fiches, Lexique, 2 albums, 20 leçons A et B) :
  - 1 145 haut-parleurs visibles, 831 clics ;
  - chacun a joué le fichier de son propre texte, lettre seule → son nom ;
  - 0 « indisponible » ; ×3 → 3 lectures ; lent → débit 0,75.
- Essais complets (26 séances), sonde MAD-011 :
  - ordinateur : 969 haut-parleurs vus, 0 appel à la voix de l'appareil, 0 son indisponible, 0 micro, 0 erreur console ;
  - iPhone SE simulé : 1 191 haut-parleurs vus, 0 appel à la voix de l'appareil, 0 son indisponible.
- Captures avant (`5bd85c7`) / après, à 390 px en clair et 320 px en sombre : `preuves_MAD-011/captures/`.

| Écran | Haut-parleurs avant | après |
|---|---|---|
| Fiche ب | 0 | 57 |
| Lexique | 2 | 203 |
| Album B-006 | 0 | 4 |
| Leçon A-004 | 18 | 22 |
| Leçon B-001 | 1 | 15 |

  - « Avant », sur Chromium sans voix arabe, les haut-parleurs étaient masqués.
  - Le script est rejouable : `node work/mad011_captures.js <url> <dossier> <avant|apres>`.
- Clavier : les haut-parleurs sont des `button` ; l'arabe à toucher est `role="button"`, `tabindex=0`, avec Entrée et Espace. Sur les 61 exclusions, aucun haut-parleur sans fichier.

### C5 Hors ligne et mise à jour
- `app/sw.js` (`mam-2026-12-14-mad011-2`) : la liste des sons est lue dans `sons.json`. Rien n'est à recopier ; une mise à jour est refusée si un fichier manque. Les requêtes par morceaux (Range) reçoivent 206 ou 416.
- `MAD011` : après installation puis coupure réseau, avec la voix piégée, **1 474 / 1 474** fichiers ont été lus jusqu'au bout. Un morceau a été servi en 206 depuis le cache.
  - Premier passage : 118 / 1 474, lancé pendant qu'un autre navigateur faisait l'essai complet et pendant que j'ajoutais des sons. Repassé seul sur l'état final : 1 474 / 1 474.
  - Le test liste désormais chaque échec avec sa cause.
- `MAJ` depuis `9de4849` et depuis `5bd85c7` :
  - version téléchargée pendant la séance, appliquée à la sortie ;
  - profil, cartes et échéances identiques ;
  - 1 474 / 1 474 sons hors ligne ; 0 appel au micro.
- **Restent à valider sur vrais appareils** : Android, iPhone, Safari (lecture par morceaux, mise en cache de 17 Mo, lecture sans geste de l'utilisateur pour la lecture automatique).

### C6 Non-régression
Voir « Tests » ci-dessous (passe finale sur l'état livré).

## 3. Contenu modifié
- `alphabet.json` : رِيالٌ → رِيَالٌ, par le script rejouable `work/mad011_riyal.py`. La fatha manquait sur le ي, donc aucun son juste n'était possible. L'indice de la lettre étudiée passe de 3 à 4. Aucune autre modification de séance, aucune nouvelle leçon.

## 4. Tests (passe finale, état livré : `mam-2026-12-14-mad011-2`, aucun changement pendant la passe)
| Contrôle | Résultat | Preuve |
|---|---|---|
| `python3 -I scripts/build_contenu.py` (couverture des sons comprise) | `problemes: aucun` | — |
| `scripts/test_v4.py`, `scripts/test_profils.py` | 0 échec, 0 échec | — |
| `scripts/test_sons.py` (pannes provoquées) | 0 échec | `preuves_MAD-011/test_sons.txt` |
| `scripts/sons.py test` ; `verifier --rapport` | 43 cas justes ; 1 474 / 1 474, `problemes: aucun` | `MAD-011_couverture.md` |
| `node --test app/*.test.mjs` | 76 / 76 | — |
| Recette T01-T20 | 20 / 20 | `preuves_MAD-011/recette_T01-T20.txt` |
| 53 cas nommés (`preuves_MAD-009/contre_audit2/liste_cas.txt`, dont `MAJ` depuis 9de4849, F1, MAD-009, MAD-010, `ORAL_memoire`, `DIALOGUE_changement`, `B_avis`) | 53 / 53 | `preuves_MAD-011/cas_nommes.txt` |
| `MAD011` | réussi | `preuves_MAD-011/MAD011_MAJ5bd85c7.txt` |
| `MAJ_DEPUIS=5bd85c7 … MAJ` | réussi | même fichier |
| `node tests/affichage.js` | 0 défaut | `preuves_MAD-011/affichage.txt` |
| `node tests/e2e.js` (ordinateur) | 26 séances, sondes MAD-010 et MAD-011 à 0, 0 erreur console | `preuves_MAD-011/e2e_ordinateur.txt` |
| `TELEPHONE="iPhone SE" node tests/e2e.js` | idem (1 191 haut-parleurs vus) ; passé sur `59752d2`, avant le seul changement de `VERSION` | `preuves_MAD-011/e2e_iphone_se.txt` |

Échecs rencontrés en cours de route, tous corrigés avant la passe finale :
- **Défauts de l'appli ou des données :**
  - 9 textes à haut-parleur sans son (listes de lettres, ة, ى, الْـكِتَابُ) : lus par les noms, 77 sons ;
  - mots propres aux fiches non inventoriés, dont جَلَسَ et خَرَجَ trouvés par la sonde de l'essai complet : 34 sons ;
  - رِيالٌ non vocalisé ;
  - ذَ plus longue que ذَا.
- **Attentes de tests liées à l'ancienne voix** : listées au § C3.

## 5. Limites
- Aucune écoute humaine : prononciation, accent tonique, liaisons et pauses restent à valider par un arabophone (MAD-004).
  - La synthèse peut se tromper sur un mot rare.
  - Les syllabes isolées sont retouchées (durée de la voyelle).
- Timbre : avis du propriétaire en attente sur l'échantillon.
- Safari, iPhone et Android réels : non testés (Chromium seulement, iPhone SE simulé).
- Lecteur d'écran non testé.
- Taille : 17 Mo de sons à la première installation.
