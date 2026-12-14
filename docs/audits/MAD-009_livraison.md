# MAD-009 : compte rendu de livraison (Claude Code, 13 décembre 2026)

> **14 décembre 2026 :** corrections du contre-audit (A à E) dans [`MAD-009_corrections.md`](MAD-009_corrections.md).

Trois commits distincts dans `main` :
- étape 1 : `f671cd2` ;
- étape 2 : `fe8a7a1` ;
- étape 3 `289f6f9`.

Preuves : `docs/audits/preuves_MAD-009/` (sorties de tests par étape, `etapeN_*.txt`, captures). Fiche de reprise : `MAD-009_reprise.md`.

## Comptes, séparés
| Mesure | Nombre |
|---|---|
| Cibles sonores prévues (`MAD-009_cibles_A-004.csv`) | 29 |
| Fichiers présents, décodables, non muets, durée et rapport long/bref contrôlés (`sons.py verifier`) | 29 |
| Fichiers lus jusqu'au bout hors ligne, voix de l'appareil absente (Chromium, PWA en cache) | 29 |
| Modèles approuvés par un humain (arabophone) | **0** |
| Résultats sur la page d'essai privée dans Claude | **non testés** (mise à jour non autorisée) |

Tous les résultats ci-dessus viennent de la PWA servie en local (Chromium sans tête), pas de la page d'essai Claude.

## Par objectif
### Étape 1 : F1 et calendrier de B-005
- **Livré.**
  - Une écoute n'est jugée que si sa lecture a démarré puis est allée au bout.
  - Sinon : la réponse est hors score, avec « Écoute à reprendre ». Compétence, carte et difficulté ne bougent pas. Une écoute témoin qui marche est créditée une fois.
  - B-005 : 2, puis 1, puis 0 créneau ; la date de fin ne recule plus.
- **Testé.**
  - `F1avantDelai` : 3 dictées × 8 essais, plus une carte.
  - `MAD002calendrier`.
  - Avant correction : 19 et 2 échecs (`F1_avant_correction.txt`, `MAD002_avant_correction.txt`). Après : 0.
- **Manquant :** rien.
- **À vérifier sur appareil :** une vraie voix muette sur iPhone.

### Étape 2 : du son utilisable dans A-004
- **Livré.**
  - 29 modèles sonores provisoires. Provenance, droits, fichier, durée et statut de chacun : `MAD-009_sons_A-004.md`.
  - Les fichiers passent avant la voix ; ils sont mis en cache hors ligne.
  - Un lecteur commun (`app/lecteur.js`) sert pour l'écoute simple, lente, ×3, la dictée et le dialogue.
  - Sans fichier : la voix de l'appareil prend le relais. Sans aucun son : une activité visuelle, hors du score auditif.
  - Aucun bouton « Écouter » ne promet une écoute impossible.
  - Commandes ajoutées si une voix arrive après l'ouverture, sans effacer la réponse.
  - « Tester le son » est visible en cas d'échec, dans Mes erreurs et dans Réglages. « Essayer la voix » annonce un échec.
  - Jamais de consonne nue envoyée au moteur : la fiche de lettre fait entendre le nom.
  - Les écoutes à reprendre sont proposées le jour même si le son revient.
  - Le bilan sépare « Écoutes en attente » des réponses vérifiées ; le seuil ne change pas.
  - Leçon : séries Nom / Son / Mot (une seule visible, ×3, auto-écoute facultative) et comparaison ح/خ paire par paire.
- **Testé.**
  - `MAD009son` : réussite, retard de 2 s, piste trop lente (7 s), piste illisible, fichier absent avec voix de secours, silence (voix muette), hors ligne (29/29), voix tardive, diagnostic, séries de la leçon.
  - `lecteur.test.mjs` (12 tests) : absence, échec du moteur, silence, interruption, événements tardifs, ×3, lent, dialogue.
- **Manquant.**
  - Aucun modèle n'est validé par un arabophone (MAD-004).
  - Les autres séances n'ont pas de fichiers. Elles gardent la voix de l'appareil, sans généralisation, comme demandé.
- **À vérifier sur appareil.**
  - Lecture des MP3 sur Safari iOS (déclenchement après un geste) et sur Android.
  - Volume sur haut-parleur de téléphone.
  - Qualité perçue de la synthèse.

### Étape 3 : apprentissage autonome
- **Livré, A-004.**
  - Une 3e notion d'exemples corrigés, « Entendre ح et خ » : حَ/خَ, puis حِ/خِ, puis حَالٌ/خَالٌ. Les explications sont visibles à l'ouverture.
  - Une écoute guidée (avec indice), puis une syllabe nouvelle sans modèle (choix ح خ ج).
  - Une dictée de syllabe où les signes sont jugés.
  - Après une erreur : les deux sons sont rejoués, la différence est expliquée, puis un autre exemple est proposé (variante).
  - Les dictées q7 et q8 proposent toujours ح, خ et ج : les tuiles ne trahissent plus la réponse.
- **Livré, B-001.** Une suite d'objets, au clavier ou sur papier, chaque correction disant pourquoi :
  - 🖊️ écouter puis répéter ;
  - 📖 répondre à مَا هَٰذَا؟ ;
  - 🔑 rôles inversés : demander مَا هَٰذَا؟ ;
  - 🪑 une phrase sur un autre objet.
- **Livré, A-001.**
  - q3 recompose بَابٌ en deux morceaux (pièges بَ · ابٌ).
  - q5 compte les groupes de دَرْسٌ.
  - Plus aucune consigne ne dicte l'ordre des lettres.
  - q7 faisait doublon avec le nouveau q3. Il devient la 2e production exigée au quiz d'écriture : un transfert sur بَرْدٌ (pièges بَ · رْدٌ). Avec دَرْسٌ, دَارٌ ou وَرْدٌ, la bonne et la mauvaise coupe s'affichent pareil.
- **Livré, MAD-005 :** protocole `MAD-005_protocole_pilotes.md`.
  - Contenu : test à froid sur un exemple non vu, puis reprise différée.
  - Quatre catégories : seul, avec aide, autoévalué, non jugé.
  - Aucun résultat humain n'est inventé.
- **Testé :** `MAD009pedagogie` (paires, exemples, réécoute après erreur, variante, sans modèle sans translittération, dictée de syllabe, suite B-001, coupures A-001 juste 8/8 et fausse 6/8).
- **À vérifier avec des personnes :** l'essai MAD-005, sur de vrais débutants.

## Écarts et choix à arbitrer
- Le contrôle « morceaux de mots » des séances d'écriture couvre maintenant aussi le quiz. C'était nécessaire pour A-001 q3 et q7.
- Le bloc de leçon `contraste` est nouveau. Il est contrôlé par `build_contenu.py` et a un cas refusé dans `test_v4.py`.
- Deux anciens scénarios répondaient avant la fin du son (V04, V27) ; G2dialogue comptait des boutons cachés. Ils sont adaptés au nouveau comportement attendu, sans autre changement.
- V04 attend maintenant la reprise le jour même dès que le son répond (exigence MAD-009).
- T01 et un test unitaire V16 visaient les anciennes questions A-001 q3/q7 : T01 vérifie maintenant بَابٌ recomposé (بٌ seul), V16 place son contre-exemple sur la production écrite e3.1.
- Trouvé en relisant les captures et corrigé : une comparaison de sons affichait « null » sous la dernière paire (test ajouté) ; la fiche de ح disait « gorge ouverte » alors que la fiche de lettre et l'explication ح/خ disent « gorge serrée » (texte aligné).

## Résultats des tests (après la dernière correction)
- Contenu : aucun problème. Défauts provoqués : 0 échec. Profils : 0 échec. Sons : 29 décodables, 0 approuvé.
- Unitaires : 73 sur 73. Recette T01-T20 : 20 sur 20. Cas nommés : 43 sur 43 (`etape3_recette_cas.txt`), et les cas corrigés ensuite rejoués (`etape3_rejoues_apres_correction_tests.txt`).
- Affichage : 0 défaut. Essais complets ordinateur et iPhone SE : sans erreur console.
- Captures : `captures_pilotes/` (avant `5cd179d` / après), `captures_clair/`, `captures_sombre/`.

## Limites
- Non vérifié ici : Safari, vrais téléphones, vraies voix arabes, lecteur d'écran.
- La synthèse reste provisoire. Un enregistrement humain peut remplacer un fichier avec `scripts/sons.py importer`.
