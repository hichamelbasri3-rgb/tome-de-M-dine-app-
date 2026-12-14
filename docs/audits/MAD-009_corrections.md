# MAD-009 : corrections du contre-audit (A à E), 14 décembre 2026

Claude Code · `main` · base `f711b4b` · contre-audit : [`MAD-009_contre_audit.md`](MAD-009_contre_audit.md).
Preuves avant/après : `docs/audits/preuves_MAD-009/corrections/`. MAD-002 (calendrier validé) n'est pas touché.

## A — P0 · Score qui changeait pendant la lecture du corrigé (F1) : corrigé
- **Reproduit avant correction** (`A_avant_correction.txt`) : 8 cas sur 9 échouent quand le son finit entre la réponse et « Continuer » (clavier juste et faux, papier, choix, tuiles, B-006 voix tardive) ; même défaut sur une carte d'écoute de Mes erreurs (note prise, carte renvoyée en boîte 1), visible quand la lecture automatique des cartes est coupée.
- **Cause** : `suiteItems` (`app/app.js`) décidait au rappel de `fini`, donc au clic sur « Continuer » ; la révision de carte décidait au clic sur la note.
- **Correction** : la décision (et sa raison : pas de son, voix en panne, lecture inachevée) est **figée au premier envoi**, au moment où le retour s'affiche ; sur papier, à l'ouverture du modèle ; pour une carte, à « Voir la réponse ». Texte, historique, score, compétences, cartes et liste à reprendre lisent cette même décision. Fin tardive, nouvel essai ou réécoute du corrigé ne la changent plus.
- **Test ajouté** `F1corrigeTardif` : clavier, choix, tuiles, papier ; juste et faux ; corrigé lu 300 ms puis 3,7 s ; A-004 avec le vrai MP3 retardé de 2 050 ms (`sons:true`, service worker bloqué), B-006 avec voix tardive ; carte d'écoute. Témoins : lecture finie avant la réponse → un seul crédit. Rejoués : `F1avantDelai`, `F1dictee`, `V25`.

## B — P1 · Modèle absent dans B-001 et reprise sans son : corrigé
- **Reproduit** (`B_avant_correction.txt`) : B-001.e10.1 et e10.2 sans voix → aucune indication, corrigé (`corrige`) jamais affiché ; Mes erreurs avec une seule écoute B-006 et le catalogue A-004 → bouton « Reprendre les écoutes » proposé sans son.
- **Correction, B-001** : sans son pour le modèle, l'écran le dit (« Pas de son »), donne les lettres latines et demande de lire des yeux puis d'écrire sur papier ; la mention disparaît si une voix arrive. Le corrigé expliqué est rendu ; la consigne de jugement devient « Comparez votre réponse écrite avec le modèle ». Aucun fichier son ajouté (le mandat des 29 MP3 ne couvre que A-004).
- **Correction, Mes erreurs** : chaque écoute à reprendre garde son texte et la raison (pas de son, panne, lecture inachevée). Seules les écoutes dont le texte a un son ici sont reprises ; les autres restent « en attente », avec « Tester le son ». Ancienne entrée sans texte : reprise seulement avec une voix de l'appareil. Une voix arrivée après l'ouverture pose le bouton.
- **Tests ajoutés** `B_modele` (sans son, puis avec voix : question et réponse lues) et `B_reprise` (une entrée sans son, liste mixte reprise à 1 / 1, raisons distinguées, voix tardive).

## C — P1 · Séquence interrompue qui repartait : corrigé
- **Reproduit** : unitaires (`C_avant_correction.txt`, 3 échecs) et navigateur (`C_avant_correction_navigateur.txt` : la paire حِ / خِ réécoutée après une erreur est lue sur la question suivante).
- **Cause** : la pause de 300 ms entre deux répliques (`lecteur.suite`) et les départs différés (lecture automatique, paire de contraste) n'étaient rattachés à rien.
- **Correction** (`app/lecteur.js`) : `plusTard` enregistre tout départ en attente ; `arreter()` (donc aussi toute nouvelle lecture) les annule. Tous les départs différés de `app/app.js` passent par lui ; un nouvel écran (question suivante comprise) arrête le son ; « Paire suivante » coupe la paire précédente.
- **Tests ajoutés** : 3 unitaires (sortie pendant la pause, nouveau son pendant la pause, suite intacte et départ différé annulé) et `C_sequence` (sortie pendant le délai de départ, pendant la pause, paire laissée à elle-même lue en entier).

## D — P1 · Essai pédagogique à froid : protocole corrigé
- [`MAD-005_protocole_pilotes.md`](MAD-005_protocole_pilotes.md) réécrit : vérification du son avant l'essai (B-001 n'a pas de fichier intégré), deux listes (rappel, transfert), score de l'observateur et statut de l'application dans deux colonnes, aucune prise de parole (MAD-010).
- Expositions vérifiées par un script rejouable, `work/v4/mad005_expositions.py` : tous les anciens exemples « jamais vus » (خَا, حُو, حِ, خِي, هَٰذَا قَمِيصٌ…) ont déjà été montrés ou entendus → rappel. Transfert retenu pour B-001 : هَٰذَا جَيْبٌ (mot d'A-004, phrase jamais montrée). **Écoute ح/خ inédite impossible sans nouvelles pistes** : décision du propriétaire et MAD-004 d'abord. Aucun résultat inventé.

## E — P2 · Provenance : harmonisée
- `MAD-009_sons_A-004.md` disait « une locutrice ». Le résumé de l'article ClArTTS (arXiv 2303.00069) indique **un seul locuteur, un homme** (environ 12 h d'un livre audio LibriVox), comme `scripts/sons.py` et `sons.json`. Document rectifié. Le site www.clartts.com n'a pas pu être ouvert depuis l'environnement de Claude Code. Statut inchangé : synthèse provisoire, 0 approuvé par un humain.

## Résultats des tests (version finale des corrections, `mam-2026-12-14-mad009-4`)
Commandes d'`ARCHITECTURE.md`, avant (`avant_*`) puis après (`apres_*`) :

| Contrôle | Avant | Après |
|---|---|---|
| Contenu (`build_contenu.py`) | aucun problème, 26 séances | aucun problème, 26 séances |
| Défauts provoqués V4, profils | 0 échec, 0 échec | 0 échec, 0 échec |
| Unitaires | 73 / 73 | 76 / 76 (3 nouveaux du lecteur) |
| Sons (`sons.py test`, `verifier`) | 21 cas justes ; 29 prévus, 29 décodables, 0 approuvé | identique |
| Recette T01-T20 | 20 / 20 | 20 / 20 |
| Cas nommés (liste de MAD-009) | 43 / 43 | 47 / 47 (43 + `F1corrigeTardif`, `C_sequence`, `B_modele`, `B_reprise`) |
| Nouveaux scénarios sur l'ancien code | — | `F1corrigeTardif` 0 / 1 (8 + 1 échecs), `C_sequence` échec, `B_modele` et `B_reprise` échecs : défauts reproduits |
| Affichage (et albums A-004, B-001) | — | 0 défaut, 0 défaut |
| Essai complet, ordinateur | — | 26 séances, FIN sans erreur console |
| Essai complet, iPhone SE simulé | — | 26 séances, FIN sans erreur console |

MAD-002 : `MAD002calendrier` et `MAD002` réussis après correction. Aucun ancien scénario n'a été modifié.

## Limites
- Non testé : Safari, vrais téléphones, lecteur d'écran, voix arabes réelles ; page d'essai Claude (non autorisée).
- La lecture d'un son ne prouve ni son audibilité sur un téléphone ni sa justesse : 0 modèle approuvé par un arabophone (MAD-004).
- Écoute ح/خ inédite pour MAD-005 : impossible sans nouvelles pistes (décision du propriétaire).
