# MAD-009 et MAD-010 : corrections du contre-audit (points 1 à 4), 14 décembre 2026

Claude Code · `main` · base `e115ae8` · contre-audit : [`MAD-009_010_contre_audit.md`](MAD-009_010_contre_audit.md).
Preuves : `docs/audits/preuves_MAD-009/contre_audit2/` : `avant.txt`, `avant_oral.txt` et `avant_maj_version_seule.txt` pour les anomalies reproduites, `apres_*` pour la version finale. MAD-001, MAD-002 et F1 ne sont pas touchés. Aucune leçon ni piste sonore ajoutée.

## 1. P0 · Une installation précédente gardait le micro : corrigé
- **Cause** : `VERSION` n'avait pas été changée dans `app/sw.js` lors de MAD-010. Le suivi annonçait `mam-2026-12-14-mad010-1`, mais le fichier n'avait pas été modifié et l'appareil ne voyait aucune mise à jour.
- **Second défaut, trouvé en écrivant le test** : avec une nouvelle `VERSION` seule, l'installation reprenait l'ancien `app.js` dans le cache HTTP du navigateur (essai avec un serveur qui annonce un cache d'une heure, comme un hébergeur). Le nouveau cache contenait donc encore l'enregistreur (`avant_maj_version_seule.txt`).
- **Correction** : `VERSION` passe à `mam-2026-12-14-mad010-2`. À l'installation, chaque fichier est téléchargé à neuf (`cache: 'reload'`). Le refus d'une mise à jour incomplète (T19) reste en place.
- **Test `MAJ`** : il installe `9de4849` tiré de Git, sur un petit serveur local dont on change les fichiers sans changer d'adresse. Il ouvre ensuite une séance, publie la version de travail et vérifie :
  - la mise à jour est téléchargée sans recharger la séance, puis appliquée à la sortie ;
  - la fiche ح n'a plus d'enregistrement, en ligne et hors ligne ;
  - le nouveau cache ne contient plus `getUserMedia` ;
  - le profil, les cartes et les échéances sont identiques à ceux d'une installation neuve qui fait le même parcours ;
  - les 29 sons sont lus hors ligne et le micro n'est jamais appelé.
- **Avant** (`avant.txt`) : « aucune nouvelle version trouvée depuis 9de4849 ». Le test se rejoue depuis une autre version avec `MAJ_DEPUIS=<commit>`.

## 2. P1 · Écrire de mémoire sans voix : corrigé
- **Reproduit** (`avant_oral.txt`, 22 écarts) dans A-008.e5.1, B-001.e10.1 et B-004.e8.1 :
  - « Je l'ai écouté » est proposé avec ou sans voix ;
  - sans son, une consigne d'écoute s'affiche à côté de « Pas de son » ;
  - les lettres latines du modèle (par exemple « hādhā qalamun. ») restent visibles pendant l'écriture, que la translittération soit activée ou non.
- **Correction** dans `exOral` (`app/app.js`) :
  - le bouton devient « Masquer le modèle et écrire de mémoire » ;
  - l'avis « Pas de son » et ses lettres latines sont rangés dans le bloc du modèle, qui disparaît d'un seul geste ;
  - la lecture en cours s'arrête au masquage ;
  - les lettres latines suivent le réglage et ne s'affichent jamais en séance d'écriture ;
  - quand l'élève doit construire une réponse, la question reste affichée ;
  - le modèle et le corrigé expliqué n'apparaissent qu'après l'essai, et l'autoévaluation reste sans crédit d'écoute.
- **Consignes** : « écoutez ou lisez » dans A-008, B-001, B-004 et B-005 (7 textes, via `work/v4/mad010_silence.py`, qui reste rejouable).
- **Test `ORAL_memoire`** : 4 items (dont une réponse à une question) dans 4 situations : sans voix, avec voix, voix tardive, sans voix et translittération coupée. Pendant l'écriture, ni le modèle ni ses lettres latines ne sont visibles. Après l'essai, le modèle et le corrigé s'affichent, et la réponse est autoévaluée, sans compétence créditée.

## 3. P1 · Dialogue B-005 : corrigé
- **Reproduit** (`avant.txt`, 6 écarts) :
  - « null » s'affiche quand toutes les répliques ont un son ;
  - si l'on passe de « Écouter tout » au rôle de Rachid pendant la pause, trois anciennes répliques sont lues pendant l'écriture ;
  - « Réplique suivante » cliquée pendant le départ différé lit la réplique précédente ;
  - un changement rapide de rôle lit la réplique de l'autre rôle.
- **Correction** (`blocPratique`) : un seul point d'affichage, `montrer`. Il coupe la lecture et les départs en attente (`lecteur.arreter()`), puis retire les éléments vides avant l'affichage. Il sert aux trois modes, aux deux rôles, à chaque réplique et à la fin.
- **Test `DIALOGUE_changement`** :
  - avec voix, la lecture intégrale non interrompue lit les 6 répliques dans l'ordre ;
  - un changement vers chaque rôle ou vers « Réplique par réplique » pendant la pause ne lit que ce que la nouvelle étape lit elle-même ;
  - un changement de réplique ou de rôle pendant le départ différé ne lit pas l'ancienne réplique ;
  - sans voix, l'avis s'affiche dans les trois modes, sans « null ».
- `G2dialogue` et `C_sequence` réussissent toujours.

## 4. P2 · Avis périmé dans Mes erreurs : corrigé
- **Reproduit** (`avant.txt`) : avec B-006.e9.3 seule, puis avec A-004.e5.1 en plus, l'avis « 1 écoute en attente » restait affiché après l'arrivée de la voix.
- **Correction** : l'avis est recalculé à chaque arrivée de son. Il suit le premier texte encore muet et disparaît quand tous répondent. Les écoutes et leur motif historique sont gardés jusqu'à une vraie réponse.
- **Test `B_avis`** : dans les deux configurations, l'avis disparaît, le motif reste affiché, et la reprise s'ouvre sur « 1 / 1 » puis « 1 / 2 » avec une écoute attendue.

## Tests adaptés
« Je l'ai écouté » devient « Masquer le modèle » dans `B_modele`, `MAD010silence`, `repondre` (`tests/recette.js`) et dans les branches `oral` et R de `tests/e2e.js`. Aucun test n'a été retiré ni affaibli.

## Résultats sur la version finale
| Contrôle | Avant correction | Version finale (`apres_*`) |
|---|---|---|
| `MAJ` (mise à jour depuis 9de4849) | aucune mise à jour vue ; avec `VERSION` seule, ancien `app.js` en cache | réussi |
| `ORAL_memoire` | 22 écarts | réussi (16 essais) |
| `DIALOGUE_changement` | 6 écarts | réussi |
| `B_avis` | avis resté | réussi |
| Contenu ; défauts provoqués V4 ; profils | — | aucun problème, 26 séances ; 0 échec ; 0 échec |
| Unitaires ; recette T01-T20 | — | 76 sur 76 ; 20 sur 20 (dont T19) |
| Cas nommés | — | 53 sur 53 (les 49 précédents, dont `F1corrigeTardif`, `MAD002calendrier`, `MAD009son`, `MAD010silence`, `G2dialogue`, plus les 4 nouveaux) |
| Sons ; affichage | — | 29 décodables, 0 approuvé ; 0 défaut (et albums A-004, B-001) |
| Essais complets ordinateur et iPhone SE simulé | — | 26 séances chacun, 0 appel au micro, aucune invitation à parler, 0 erreur console |

## Limites
- Chromium seulement : ni Safari, ni téléphone physique, ni lecteur d'écran, ni voix système réelle.
- La mise à jour est éprouvée sur un serveur local avec cache HTTP d'une heure, pas sur un vrai hébergeur.
- Les 7 consignes reformulées n'ont pas été relues par un humain.
- Les 29 voix A-004 restent provisoires (MAD-004). Rien n'est publié.
