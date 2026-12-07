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

## Lot 3 : les 21 leçons et les 5 révisions contrôlées par type de séance

### Ce qui a été modifié
- `scripts/build_contenu.py` : l'exemption par numéro (`PREMIERE_NOUVELLE = 22`) est supprimée. Chaque séance passe par `controler_profil()` :
  - **socle commun** :
    - objectif, devinette, « L'essentiel » ;
    - 5 questions fréquentes, 1 à 3 vérifications ;
    - une compétence centrale déclarée, deux objectifs secondaires au plus (les autres compétences sont des étiquettes de diagnostic) ;
    - une compétence sur chaque item évalué ;
    - quiz de 8 questions, dont 2 productions, avec la compétence centrale mesurée ;
  - **profil du type** :
    - écriture : copie ou dictée ;
    - grammaire : tri, erreur, écrire ;
    - lecture : lecture d'une traite, dictée, oral ;
    - expression : oral, rédaction ;
    - séances B : rappel de 2 ou 3 questions, une réponse sans liste, une tâche de transfert ;
    - révisions : une source, pas de contenu propre.
  - Règles désactivées, chacune avec sa justification et son contrôle de remplacement (liste dans `docs/v2/lot3_profils.txt`) :
    - le rappel est facultatif en module A ;
    - A-015 garde un bilan de 12 questions.
  - Une `variante` est contrôlée comme une question : même forme, même compétence, et elle doit changer autre chose que le corrigé.
- **Contenu** (scripts rejouables `work/cahier/lot3_A.py`, `lot3_B.py`, `lot3_prononciation.py`) :
  - A-002 (priorité) :
    - compétences distinctes : brève / longue (centrale), voyelles brèves, ay-aw ;
    - objectif, devinette, « L'essentiel » ;
    - 3 vérifications, dont une sur بَوْ et une sur un mot nouveau ;
  - A-001 :
    - deux productions au quiz (écrire بَابٌ et دَرْسٌ à partir des noms des lettres) ;
    - les QCM de بَابٌ / كَلْبٌ sont gardés ;
  - A-003 à A-015 : objectif, devinette, « L'essentiel », adaptés à chaque séance ;
  - prononciation (V3 § 8) : plus aucune comparaison avec l'anglais, l'espagnol ou l'allemand. On décrit le geste : place de la langue, gorge qui vibre ou non (34 textes, dont `alphabet.json`) ;
  - B-001 : démonstratif proche, question مَا et réponse nominale distingués ; écriture guidée ; transfert sur نَجْمٌ ;
  - B-002 :
    - question fermée, rectification et choix مَنْ / مَا distingués ;
    - rappel, écriture ;
    - une **variante** pour chaque question مَنْ / مَا ;
  - B-003 : rappel ; tri proche / éloigné dans six situations ; réponse libre avec un autre objet (transfert) ;
  - B-004 : idée générale, détail (compétence centrale : retrouver une information avant la traduction), interlocuteurs et vocabulaire séparés ; rappel ;
  - B-005 :
    - 3 vérifications (القاهرة / مصر et باكستان, pris dans le relevé) ;
    - échange oral guidé avec amorces, placé avant l'écrit, avec une voie sur papier sans micro ;
    - deux objectifs secondaires ;
  - B-006 : deux objectifs secondaires ; étiquette « notions déjà vues » ; transfert.
- **Application** :
  - nouvel essai d'une question ratée : la variante prévue par la séance (« Nouvel essai : même point, autre question »), sinon la même question. Le premier essai reste celui qui compte ;
  - la translittération sous l'énoncé est masquée quand elle donnerait la réponse (`translitTrahit`, défaut trouvé par V16 sur B-006.e5.1 : وَالْبَيْتُ → « wa-l-baytu ») ;
  - oral : amorces affichées, voie sur papier annoncée.
- Défauts de contenu trouvés par le contrôle des réponses visibles, et corrigés :
  - A-001 : l'objectif disait « quatre formes », réponse de la devinette ;
  - A-007 : la consigne de la devinette contenait « trois ».
- `app/sw.js` : version `mam-2026-12-07-v2-4`.

### Preuves
- Avant : `docs/v2/preuve_lot3_avant.txt`.
  - L'ancien contrôle disait « problemes: aucun » sur l'ancien contenu ; le contrôle par profil y trouve 211 problèmes (dont 40 questions de quiz sans compétence dans A-002 et B-001 à B-004).
  - V16 (navigateur) échoue sans le masquage de la translittération ; V14 échoue avec l'ancien nouvel essai.
  - Les tests `app/lot3.test.mjs` donnent 3 échecs sur 3 sur l'ancien contenu.
- Après :
  - `docs/v2/lot3_build.txt` : « problemes: aucun » ;
  - `docs/v2/lot3_profils.txt` : 6 séances témoins conformes, 20 atteintes volontaires refusées, 0 échec ;
  - `docs/v2/lot3_unitaires.txt` : 45 tests sur 45 ;
  - `docs/v2/lot3_recette_T.txt` : 20 sur 20 ;
  - `docs/v2/lot3_recette_V_L.txt` : 13 sur 13 ;
  - `docs/v2/lot3_e2e.txt` : essai complet des 26 séances, aucune erreur de console.
- Degrés d'autonomie : `docs/v2/lot3_autonomie.md`.
- Captures : `docs/v2/captures_lot3/`.
- Attendus anciens : aucun n'a été changé. Les cas déjà écrits passent sans modification de leurs attendus.

## Lot 4 : révisions et autonomie

### Ce qui a été modifié
- **Choix des délais** (section 1 des ordres) :
  - un profil créé maintenant reçoit le nouveau modèle (« Essai du cahier »), comme depuis le lot 1 ;
  - un ancien profil garde ses délais. L'Accueil lui propose une fois le nouveau modèle, avec deux boutons : « Essayer le nouveau modèle » et « Garder mes délais » ;
  - le choix est enregistré (`etat.choixDelais`). Les échéances, les cartes et les autres réglages ne bougent pas : le modèle choisi s'applique à la prochaine révision de chaque carte ;
  - réversible dans Réglages, rubrique Cartes. Un changement fait là compte comme un choix : la proposition ne revient pas.
- **Délai écrit sous chaque bouton = délai appliqué** :
  - une seule fonction décide de l'effet d'une note (`L.effetNote`) ; le texte sous le bouton en vient (`L.delaiAffiche`) ;
  - défaut corrigé : quand une carte ratée revenait dans la même révision, le bouton annonçait « 3 jours » alors que rien ne changeait. Il dit maintenant « inchangée : demain » ;
  - une carte pas encore due (Mes erreurs) dit « inchangée : 5 jours » au lieu de « échéance inchangée » sans date ;
  - le bouton « Continuer » (mot écrit faux) affiche aussi son délai.
- **Plafond du jour, toutes ouvertures comprises** :
  - les révisions faites dans la journée sont comptées (`etat.revues`) ; l'Accueil, l'onglet Cartes et le Rappel ne proposent que ce qui reste ;
  - avant, le plafond (60) valait pour chaque liste : chaque nouvelle ouverture proposait 60 cartes de plus ;
  - l'onglet Cartes dit combien de cartes attendent les jours suivants (rien n'est perdu).
- **Mots nouveaux** : le calcul est déplacé dans `L.nouveauxDuJour` (même règle, testée sur plusieurs ouvertures et au changement de jour).
- **Quatre modalités** : reconnaissance, écriture, écoute, réemploi (`L.MODALITES`).
  - Chaque erreur (révision ou exercice) et chaque « Difficile » enregistre sa raison : modalité, date, origine (`etat.raisons`) ;
  - une réussite dans la même modalité retire la raison.
- **Mes erreurs** :
  - pour chaque mot ou règle : « Raison », « Reprise » (l'activité proposée) et « Prochaine échéance » ;
  - pour chaque compétence : questions ratées, reprise par 3 autres questions, échéance conseillée (lendemain de l'erreur) ;
  - une écoute ratée sans voix arabe est reprise en lecture, avec la mention que l'écoute reviendra avec une voix qui répond.
- **Pas de cartes en plus** : une difficulté reste une seule carte, qui revient sous une autre forme.
- **Après un échec** :
  - dans la même révision, la carte revient après deux autres (si possible), sous une autre forme (`L.sensVariante`) ;
  - cette reprise immédiate ne change ni l'échéance ni les compteurs : le rappel du lendemain reste ;
  - à distance, le jour où la carte revient, elle est posée sous la forme ratée (`L.sensReprise`), si cette forme est possible ici. Exemple : pas d'écoute sans voix.

### Preuves
- Avant : `docs/v2/preuve_lot4_avant.txt`. Les nouveaux essais joués sur la version précédente (servie à part) échouent :
  - V18delais : la carte ratée revient sans marque et la reprise annonce un délai ;
  - V18offre : aucune proposition ;
  - V19 : ni raison ni échéance dans Mes erreurs ;
  - `app/lot4.test.mjs` : 6 échecs sur 6.
- Après :
  - `docs/v2/lot4_build.txt` : « problemes: aucun » ;
  - `docs/v2/lot4_profils.txt` : 0 échec ;
  - `docs/v2/lot4_unitaires.txt` : 51 tests sur 51 (dont les 6 de `app/lot4.test.mjs`) ;
  - `docs/v2/lot4_recette_T.txt` : 20 sur 20 ;
  - `docs/v2/lot4_recette_V_L.txt` : 16 sur 16 (V01, V04, V06, V09, V12, V14, V16, V17, V18, V18delais, V18offre, V19, L3, L4, L4routes, L5album) ;
  - `docs/v2/lot4_e2e.txt` : essai complet des 26 séances, aucune erreur de console ;
- Défaut ancien trouvé par les captures et corrigé : Mes erreurs affichait « nullnullnullnull » sous les filtres quand une rubrique était vide (`replaceChildren` écrit `null` en texte). V19 vérifie désormais qu'aucun « null » ni « undefined » ne s'affiche.
- Incident pendant les essais : ma première version de ce correctif contenait une faute de syntaxe (une parenthèse au lieu d'un crochet). Mon contrôle de syntaxe ne lisait pas le fichier comme un module et ne l'a pas vue ; la recette T rejouée l'a révélée (10 échecs, écran « Chargement… »). Faute corrigée, contrôle refait en mode module (`node --input-type=module --check`), puis **tous** les essais ci-dessus rejoués après la correction : ce sont ces résultats qui sont donnés.
- Captures : `docs/v2/captures_lot4/` (`V18-offre`, `V18-delais`, `V19-mes-erreurs`, `V19-plafond`, et celles des cas rejoués).
- Attendus anciens : aucun n'a été changé.
- Une seule correction de mon nouveau test V19, avant toute validation : j'attendais une échéance à 1 jour pour « Bien » en boîte 1, or un ancien profil garde les délais validés (3 jours). L'application était juste ; l'attendu est corrigé. Message d'échec gardé pour mémoire : « absence : bandeau 1, accueil « 60 cartes à revoir », Rappel 20, revues {"2026-12-07":20}, Cartes « 40 cartes » » (tout juste, sauf l'échéance que j'attendais).

### Limites
- Une règle n'a qu'une forme : sa reprise immédiate reste la même carte.
- « Dire en arabe » (expression longue) compte comme réemploi ; il est jugé par l'élève.
- Le plafond compte toute révision qui change une échéance, y compris une erreur sur une carte pas encore due (Mes erreurs).
- L'échéance d'une compétence est « conseillée » : elle n'est pas planifiée dans le calendrier des cartes.
- Une erreur antérieure au lot 4 n'a pas de raison enregistrée : Mes erreurs le dit (« non enregistrée »).
- Le vrai changement de jour (minuit) et un téléphone réel ne sont pas essayés ici : la date est simulée dans le navigateur.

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
| V12 | vérifié | Unitaire V12 : réussite aidée → à consolider ; compétence centrale seulement autoévaluée → partiel ; tout autoévalué → à évaluer ; ni aide ni autoévaluation ne donnent la maîtrise différée. Navigateur V12 : salut seul → second essai sans modèle ; second essai juste → « Juste au second essai », premier résultat gardé (faux, 1 erreur de compétence) ; phrase en plus → « À comparer », autoévaluation annoncée, notée « auto », aucune réussite vérifiée. T16 : micro refusé. | |
| V13 | vérifié | `scripts/test_profils.py` (`lot3_profils.txt`) : les 21 leçons et les 5 révisions passent leur profil (`lot3_build.txt`) ; une séance témoin par profil (écriture, grammaire, lecture, expression, révision, exception A-015) est abîmée volontairement de 20 façons, et chaque atteinte est refusée avec son motif. Exceptions listées avec leur justification. | |
| V14 | vérifié | Les 40 questions de quiz autrefois sans compétence en ont une, propre (`lot3_build.txt`, aucun « sans compétence »). Unitaire V14 : chaque question مَنْ / مَا de B-002 a une variante de même compétence. Navigateur V14 : مَا choisi pour « un homme » → « Nouvel essai : même point, autre question » (un garçon) ; l'erreur reste comptée une fois. | |
| V15 | vérifié | `lot3_autonomie.md` : les quatre degrés comptés par séance ; pour chaque séance B, la réponse sans liste et la tâche de transfert sont nommées. | Le transfert de B-004 (« Accueillez un nouvel étudiant ») reste une phrase guidée. |
| V16 | vérifié | Unitaire V16 : aucune réponse visible dans les 21 leçons (consigne, énoncé, indice, sens, nom de l'image, translittération ; devinette contre titre et objectif) ; contre-exemples sur A-001, A-002, A-005, B-006 refusés. Navigateur V16 : 66 questions de A-001, A-002, A-005, B-006 contrôlées à l'écran avant réponse. Deux défauts trouvés et corrigés (devinettes de A-001 et A-007), un dans l'application (translittération de B-006.e5.1). | |
| V17 | vérifié | Navigateur V17 : R-001 = B-001, B-002, B-003, B-006 ; R-002 vide, puis alimentée par une copie fictive de leçon 13 (réseau simulé) ; R-003 : 6 exercices de lecture, 6 d'écriture ; R-004 : oral et rédaction « hors score », ratés exprès, quiz juste → validée à 100 % ; R-005 : diagnostic partiel (T14). | |
| V18 | vérifié | Unitaires V18 (lot 1 et lot 4) : 2 modèles × 6 boîtes × 4 boutons, délai écrit = délai appliqué, boîte 6 « Difficile » = 30 j et boîte 5. Navigateur V18 : nouveau profil sur « essai », ancien sur « valides ». V18delais : les 48 combinaisons jouées à l'écran, texte sous le bouton = échéance enregistrée = logique ; reprise immédiate « inchangée : demain ». V18offre : proposition une fois, « Garder » et « Essayer » sans changer cartes ni réglages, retour arrière dans Réglages, rien pour un profil neuf. | Essai sur téléphone réel. |
| V19 | vérifié | Navigateur V19 : carte due dans 5 jours revue juste → « inchangée : 5 jours », rien ne change ; entraînement libre → aucune échéance, erreur ni révision comptée, chaque carte ratée revient une fois sous une autre forme ; plafond 30, deux ouvertures → 30 puis 0 (10 en attente) ; absence de 12 jours, 80 cartes en retard → « Bon retour », 60 à l'Accueil, 20 au Rappel, 40 ensuite ; mot raté à l'écrit revient à écrire, juste → raison retirée. Unitaires V19 : mots nouveaux sur plusieurs ouvertures, plafond du jour, reprise immédiate. | Vrai changement de jour et téléphone réel. |
| V20 à V22 | non exécuté | | Lot 5. |
| V23 | non exécuté (T19 couvre déjà caches voisins, hors ligne, mise à jour interrompue) | | Lot 6. |
| V24 | non exécuté | | Lot 6. |

Aucun pourcentage global n'est donné ici.

## Note de reprise (si la session s'interrompt)
1. Démarrer le serveur : `(cd app && python3 -m http.server 8765)`.
2. Syntaxe : `node --input-type=module --check < app/app.js` (même chose pour `logic.js`). Contrôles : `python3 -I scripts/build_contenu.py` (« problemes: aucun ») et `python3 -I scripts/test_profils.py` (« 0 échec »).
3. Tests : `node --test app/*.test.mjs`, puis `node tests/recette.js V01 V04 V06 V09 V12 V14 V16 V17 V18 V18delais V18offre V19`, puis `node tests/recette.js`. Tous doivent finir sans échec.
4. Ajouter aux essais nommés : `V18delais V18offre V19` (lot 4).
5. Ensuite : lot 5 (première activité avant le profil, cinq onglets, leçon guidée, Album pour toutes les leçons, V20 à V22, A01 à A10).
