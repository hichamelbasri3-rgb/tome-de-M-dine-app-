# MADINA · ordres V2 : tableau de suivi V01 à V24

Profils fictifs seulement. Environnement : conteneur Linux, Chromium (Playwright), serveur local `python3 -m http.server 8765`.
Statuts : **vérifié**, **échec**, **non exécuté**, **à valider sur appareil ou par un humain**.
Un test ne vaut que pour ce qu'il vérifie : la colonne « Preuve » dit lequel.

## Lot 1 : une seule décision pour le bilan, la progression et les certificats

### Ce qui a été modifié
- `app/logic.js` : une seule fonction `decision()` calcule le verdict (`valide`, `partiel`, `a-consolider`, `a-evaluer`) :
  - le seuil est de 80 % ;
  - il faut au moins 3/4 de réponses vérifiables ;
  - la compétence centrale doit être réussie sans aide, ainsi que chaque modalité indispensable (une modalité indisponible n'est pas pénalisée).
- Le bilan, Progrès, Cartes, la migration et les certificats lisent le verdict **enregistré**, jamais un pourcentage. Fonctions concernées : `noterSeance`, `statutSeance`, `migrerSeance`, `certificatAlphabet`, `certificatTome`, `noterTest`.
- Certificat de l'alphabet : il demande les 15 séances validées **et** une épreuve distincte (`content/fr/epreuves/EPR-A.json`, 12 questions sur des mots absents des séances A), réussie un jour **après** la dernière validation.
- Certificat d'un tome :
  - un diagnostic passé avec un tome incomplet reste un diagnostic, même quand le tome est complété ensuite ;
  - seul un examen complet, passé plus tard, certifie.
- Reprise après rechargement :
  - la première réponse est gardée (`tentative.reponses`) ;
  - une question déjà jugée ne revient pas ;
  - rien n'est compté deux fois.
- Maîtrise différée (`revuLe`) :
  - elle demande une question de la compétence centrale, réussie seul, un autre jour, sur une question jamais vue corrigée ;
  - elle n'est jamais effacée quand on refait la séance.
- Voix arabe absente ou muette :
  - au bout de 5 s sans démarrage, l'écoute passe en « Écoute à vérifier », hors score ;
  - elle revient dans Mes erreurs à partir du lendemain (« Écoutes à vérifier », reprise jugée avec une voix qui répond).
- Délais de révision : un profil créé prend le modèle du cahier ; un ancien profil garde les délais validés.
- Écran du certificat : repère `data-certificat` (état du certificat).
  - Avant ce repère, les contrôles « pas de Certificat obtenu » de T13 et T14 ne prouvaient rien : le surtitre est en majuscules (« CERTIFICAT OBTENU »).
  - Ils lisent maintenant l'état lui-même.
- `app/sw.js` : version `mam-2026-12-07-v2-2` ; l'épreuve est mise en cache.

### Preuves
- **Avant la correction** : `docs/v2/preuve_lot1_avant.txt`. Les 12 tests de `app/v2.test.mjs`, joués sur l'ancienne logique, donnent 12 échecs. On y voit aussi les trois défauts :
  - sans voix, 5 réponses vérifiées sur 8 donnaient `seanceValidee = true` ;
  - le certificat de l'alphabet passait en « maîtrise » ;
  - un diagnostic devenait « obtenu » une fois les 55 séances construites.
- **Après la correction :**
  - `docs/v2/lot1_unitaires.txt` : 37 tests sur 37 réussis (dont les 12 de V2) ;
  - `docs/v2/lot1_recette_T.txt` : recette du cahier, 20 cas sur 20 ;
  - `docs/v2/lot1_recette_V_L.txt` : cas V01, V04, V06, V09 et démonstrations L3, L4, L4routes, L5album, 8 sur 8 (V18 joué à part : réussi) ;
  - `docs/v2/lot1_e2e.txt` : essai complet des 26 séances, aucune erreur de console.
- Captures : `docs/v2/captures_lot1/`.
- Changements de déroulé, sans changer les résultats attendus :
  - T11 : après rechargement, la question ratée ne revient plus (comportement demandé par V09) ; on joue donc la 3e question. L'attendu est inchangé : une seule erreur.
  - T14 (test unitaire du cahier) : l'ancien attendu « obtenu » pour 55/55 était justement le certificat rétroactif que V2 demande de supprimer. Le commentaire du test le dit.

## Lot 2 : corriger les réponses libres avec précision

### Ce qui a été modifié
- `app/logic.js`, `jugerLibre` :
  - les critères ne cherchent plus des fragments (`includes`) ;
  - chaque critère est une suite de **mots entiers, dans l'ordre**, découpés sur la ponctuation arabe ou française et sur les espaces multiples ;
  - un mot presque juste est repéré (« lettres en trop », « lettres manquantes », « une lettre à revoir ») → verdict `a-corriger`, jamais « Juste » ;
  - une phrase non demandée → `a-comparer`, sans plein crédit automatique ;
  - dans une phrase de plusieurs mots, l'espace manquant empêche « Juste », quel que soit le mode.
- `nettoyerSaisie` :
  - ramène les formes de présentation arabes (claviers anciens, copier-coller) aux lettres ordinaires ;
  - remplace ی et ک (claviers persans) par ي et ك.
- Écran de la réponse libre :
  - un essai à reprendre propose d'abord « Réessayer », sans montrer le modèle ;
  - le **premier essai reste celui qui compte** ;
  - le modèle est ensuite expliqué (`explication`) ;
  - l'autoévaluation est annoncée comme telle (« C'est vous qui jugez… »).
- Défaut ancien trouvé par V12 : toute réponse libre était enregistrée comme « autoévaluée », même jugée par l'application. Une réponse jugée par les règles compte désormais comme vérifiée ; seuls les choix de l'élève (« Ma réponse convient », « Ma réponse est juste aussi », réponse vide) restent autoévalués.
- B-005, « Saluez votre voisin » (`work/cahier/lot2_b005.py`, rejouable) :
  - مَرْحَبًا est admis comme salutation (mot déjà vu en B-004) ;
  - une explication du modèle est ajoutée.
- `app/sw.js` : version `mam-2026-12-07-v2-3`.

### Preuves
- Avant : `docs/v2/preuve_lot2_avant.txt`. Les tests de `app/lot2.test.mjs` donnent 3 échecs sur 4 avec l'ancien moteur.
- Verdicts entrée par entrée avec le nouveau moteur : `docs/v2/lot2_verdicts_b005.md`.
- Après :
  - `docs/v2/lot2_unitaires.txt` : 42 sur 42 ;
  - `docs/v2/lot2_recette_T.txt` : 20 sur 20 ;
  - `docs/v2/lot2_recette_V_L.txt` : 10 sur 10 ;
  - `docs/v2/lot2_e2e.txt` : aucune erreur.
- Captures : `docs/v2/captures_lot2/`.
- Attendus anciens : aucun n'a été changé.
  - Le cahier (T04) admettait les deux phrases dans l'autre ordre (question puis salut) : c'est gardé.
  - Les mots mélangés à l'intérieur d'une phrase restent refusés.
- Changements de déroulé des tests, sans changer ce qui est prouvé :
  - V04 compte maintenant comme vérifiée la réponse libre donnée exactement (conséquence du défaut corrigé) ; l'écoute reste hors du compte ;
  - l'aide de la recette passe par « Voir le modèle » pour une mauvaise réponse.

## Tableau V01 à V24

| Cas | Statut | Preuve | Reste |
|---|---|---|---|
| V01 | vérifié | Unitaire V01. Navigateur : les 10 séances à 3 écoutes sur 8 (A-004 à A-011, A-013, A-014) jouées justes sans voix → `5/5/8/partiel` pour chacune, rien de validé ; après réouverture, Progrès et Cartes affichent « bilan partiel » ; le certificat A n'est pas obtenu. | Accueil : vérifié seulement par l'absence de « validée » dans Progrès et Cartes. |
| V02 | vérifié (logique) | Unitaire V02 : bilan, progression, migration, refus du certificat. | Écran d'accueil non contrôlé à part. |
| V03 | vérifié | Unitaires V03 et V03 bis : 6/8, 7/8, seuil exact, zéro vérifiable, compétence centrale absente ou ratée, modalité indispensable. | |
| V04 | vérifié + à valider sur appareil | Navigateur, voix simulée muette : après 5 s, « La voix arabe de l'appareil ne répond pas », écoute hors score (`6/6/8`), aucune erreur notée ; le jour même, rien n'est proposé ; le lendemain, avec une voix qui répond, « Écoutes à vérifier » → reprise jugée 1/1, puis sortie de la liste. | Vraie voix défaillante sur téléphone. |
| V05 | vérifié | Unitaires V05 et V05 bis ; navigateur T14 (« Diagnostic partiel », rien à télécharger). | |
| V06 | vérifié | Unitaire V06 et navigateur V06 : A à zéro → participation (T13). Bilans partiels → pas de certificat (V01). 15 séances validées : sans épreuve, « participation » ; épreuve réussie le même jour, « participation » ; le lendemain, épreuve à 8/12, « participation » ; épreuve réussie à 12/12, « obtenu ». | |
| V07 | vérifié | T17 (fichier abîmé ou mémoire pleine : ancien état intact), T18 (import, réexport identique), unitaire de migration appliquée deux fois. | |
| V08 | vérifié | Unitaires V08 et V08 bis ; navigateur L3 (maîtrise au jour 2 seulement, par une autre question). | |
| V09 | vérifié | Unitaire V09. Navigateur V09 : la 2e question est ratée, la page rechargée, le reste répondu juste → bilan `7/8/8` (la première réponse est gardée). T11 : une seule erreur comptée. | |
| V10 | vérifié | Les six entrées de B-005 (`lot2_verdicts_b005.md`, unitaire V10) : <br>1. sans يَا أَخِي : juste ; <br>2. avec يَا أَخِي : juste, sans bonus ; <br>3. مَرْحَبًا : juste ; <br>4. salut seul : à compléter, « Ajoutez une question sur son état. » ; <br>5. حَالُكَككك : à corriger, « lettres en trop (attendu : حَالُكَ) » ; <br>6. phrase en plus : à comparer, « Une partie n'est pas demandée : هَذَا كِتَابٌ ». | |
| V11 | vérifié | Unitaires V11 : ponctuation française, espaces multiples et retour à la ligne, formes de présentation, mots inversés refusés, espace manquant (هذاباب) refusé, lettre en trop refusée, ة/ه, ى/ي, أ/ا en dictée, signe faux et signes absents distingués. Navigateur : T06 à T08. | |
| V12 | vérifié | Unitaire V12 : réussite aidée → à consolider ; compétence centrale seulement autoévaluée → partiel ; tout autoévalué → à évaluer ; ni aide ni autoévaluation ne donnent la maîtrise différée. Navigateur V12 : salut seul → second essai sans modèle ; second essai juste → « Juste au second essai », premier résultat gardé (faux, 1 erreur de compétence) ; phrase en plus → « À comparer », autoévaluation annoncée, notée « auto », aucune réussite vérifiée. T16 : micro refusé. | Variante de transfert après le modèle : lot 3, avec les tâches de transfert des séances B. |
| V13 à V17 | non exécuté | | Lot 3. |
| V18 | vérifié en partie | Unitaire V18 : 2 modèles × 6 boîtes × 4 boutons, boîte 6 « Difficile » = 30 j, retour en boîte 5. Navigateur V18 : nouveau profil sur « essai », ancien profil sur « valides ». | Offre explicite et réversible aux anciens profils : lot 4. |
| V19 | non exécuté | | Lot 4. |
| V20 à V22 | non exécuté | | Lot 5. |
| V23 | non exécuté (T19 couvre déjà caches voisins, hors ligne, mise à jour interrompue) | | Lot 6. |
| V24 | non exécuté | | Lot 6. |

Aucun pourcentage global n'est donné ici.

## Note de reprise (si la session s'interrompt)
1. Démarrer le serveur : `(cd app && python3 -m http.server 8765)`.
2. Prochain test à lancer : `node tests/recette.js V01 V04 V06 V09 V12 V18`, puis `node tests/recette.js`. Les deux doivent finir sans échec.
3. Ensuite : lot 3 (contrôle par type de séance appliqué à toutes les séances, contenu des 21 leçons et des 5 révisions : V13 à V17).
