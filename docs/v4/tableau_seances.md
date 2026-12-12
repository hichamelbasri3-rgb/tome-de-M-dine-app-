# Tableau par séance

Généré par `python3 -I work/v4/livrables.py` depuis les fichiers des séances et `index.json` : rien n’est recopié à la main.

**Lecture des colonnes**

- *Notions* : celles des exemples corrigés (sinon les parties de la leçon). *Prérequis* : séances citées par les aides « Je n’ai pas compris », et le rappel de la séance d’avant.
- *Exemples* : exemples corrigés (direct, variation, contraste par notion).
- *Exercices* : **guidés** = choix, tri, lettres ou mots à toucher ; **autonomes** = réponse écrite sans liste, « À vous de jouer » et sa phrase inédite compris ; **oraux** = lecture à voix haute, jeu de rôle, lecture chronométrée (autoévalués, hors score). Exercices et quiz confondus.
- *Écoutes* : questions dont la réponse dépend du son (dictées, écoutes) ; elles passent par la voix de l’appareil, et sans voix arabe elles sont « à vérifier », hors score. *Pistes à enregistrer* : mots, exemples et phrases d’album de la séance dans `referentiel_audio.md` ; **aucune n’est validée** par une écoute humaine (enregistrement d’un arabophone nécessaire).
- *Durée estimée* : calcul de `build_contenu.py` (lecture, nombre de questions). La durée **mesurée** est enregistrée sur l’appareil de l’élève, volet par volet, et affichée séparément dans l’appli ; aucune mesure réelle n’existe encore ici.

| Séance | Type | Notions | Prérequis | Exemples | Guidés | Autonomes | Oraux | Écoutes | Pistes à enregistrer | Album | Synthèse | Durée estimée | Exceptions |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A-001 | ecriture | 2 : Une lettre change de forme selon sa place ; Six lettres ne s'attachent pas à la suivante | — | 6 | 18 | 4 | 0 | 0 | 9 (aucune validée) | oui : schéma, 3 questions | 3 points | 26.8 min | — |
| A-002 | ecriture | 2 : Les voyelles brèves : un petit signe ; Les voyelles longues : une lettre en plus | A-001 | 6 | 20 | 3 | 0 | 5 | 12 (aucune validée) | oui : schéma, 3 questions | 3 points | 21.5 min | — |
| A-003 | ecriture | 2 : ب ت ث : un corps, trois jeux de points ; Le soukoun : une lettre sans voyelle | A-001, A-002 | 6 | 20 | 4 | 0 | 6 | 18 (aucune validée) | oui : schéma, 3 questions | 2 points | 25.0 min | — |
| A-004 | ecriture | 2 : Trois lettres au même corps : ج ح خ ; Le tanwine : la voyelle doublée | A-002, A-003 | 6 | 23 | 4 | 0 | 8 | 12 (aucune validée) | oui : schéma, 3 questions | 2 points | 23.2 min | — |
| A-005 | ecriture | 2 : د et ذ : un point fait la différence ; La chadda : une consonne doublée | A-001, A-003 | 6 | 20 | 5 | 0 | 10 | 10 (aucune validée) | oui : schéma, 3 questions | 3 points | 24.6 min | — |
| A-006 | ecriture | 2 : ر et ز : un point fait la différence ; ز, ذ, ج : trois sons à ne pas confondre | A-005 | 6 | 19 | 4 | 0 | 8 | 10 (aucune validée) | oui : schéma, 3 questions | 2 points | 22.5 min | — |
| A-007 | ecriture | 2 : س et ش : trois dents, avec ou sans points ; س et ث : deux sons, deux formes | A-003 | 6 | 19 | 4 | 0 | 10 | 14 (aucune validée) | oui : schéma, 3 questions | 2 points | 23.8 min | — |
| A-008 | ecriture | 2 : ص et ض : une boucle, une dent, un point ; Léger ou épais : س / ص, د / ض | A-007 | 6 | 18 | 4 | 1 | 10 | 10 (aucune validée) | oui : schéma, 3 questions | 3 points | 23.7 min | — |
| A-009 | ecriture | 2 : ط et ظ : une haute barre droite ; Léger ou épais : ت / ط, ذ / ظ | A-008 | 6 | 19 | 4 | 0 | 9 | 10 (aucune validée) | oui : schéma, 3 questions | 3 points | 23.1 min | — |
| A-010 | ecriture | 2 : ع et غ : ouverts au début, fermés au milieu ; خ et غ : le même geste, sans voix ou avec la voix | A-001, A-004 | 6 | 19 | 4 | 0 | 9 | 10 (aucune validée) | oui : schéma, 3 questions | 2 points | 22.3 min | — |
| A-011 | ecriture | 2 : ف et ق : la fin du mot les distingue ; L'article الْ : le nom perd son tanwine | A-003, A-004 | 6 | 18 | 4 | 0 | 7 | 10 (aucune validée) | oui : schéma, 3 questions | 2 points | 22.0 min | — |
| A-012 | ecriture | 2 : ك et ل : deux grandes lettres montantes ; Lettres lunaires et solaires | A-011 | 6 | 21 | 4 | 0 | 6 | 10 (aucune validée) | oui : schéma, 3 questions | 2 points | 24.2 min | — |
| A-013 | ecriture | 2 : م et ن ; Le son ā final : ا ou ى | A-002, A-003 | 6 | 18 | 5 | 0 | 8 | 11 (aucune validée) | oui : schéma, 3 questions | 2 points | 23.8 min | — |
| A-014 | ecriture | 2 : ه : un souffle léger ; La hamza : un arrêt de la voix | A-004, A-010, A-011 | 6 | 21 | 5 | 0 | 10 | 10 (aucune validée) | oui : schéma, 3 questions | 3 points | 24.8 min | — |
| A-015 | ecriture | 2 : و et ي : voyelles longues ou consonnes ; ة : le tāʾ noué | A-003, A-014 | 6 | 26 | 5 | 0 | 10 | 10 (aucune validée) | oui : schéma, 3 questions | 3 points | 31.3 min | Bilan de l'alphabet : 12 questions pour couvrir les 29 lettres et les signes (ordres V2, lot 3) |
| B-001 | grammaire | 2 : هَٰذَا + nom : « c'est un… » ; مَا هَٰذَا؟ : demander, puis répondre | A-004, rappel | 6 | 27 | 4 | 0 | 3 | 24 (aucune validée) | oui : schéma, 3 questions | 3 points | 33.3 min | — |
| B-002 | grammaire | 2 : Question fermée avec أَ, réponse نَعَمْ ou لَا ; مَنْ pour une personne, مَا pour un animal ou une chose | B-001, rappel | 6 | 27 | 4 | 0 | 3 | 24 (aucune validée) | oui : schéma, 3 questions | 3 points | 33.0 min | — |
| B-003 | grammaire | 2 : هَٰذَا (proche) ou ذَٰلِكَ (éloigné) ; Les questions مَا, مَنْ et أَ avec ذَٰلِكَ | B-001, B-002, rappel | 6 | 23 | 5 | 0 | 2 | 17 (aucune validée) | oui : schéma, 3 questions | 3 points | 30.6 min | — |
| B-004 | lecture | 2 : Retrouver un détail dans le texte ; Qui parle, et de qui parle-t-on ? | A-015, rappel | 6 | 22 | 5 | 3 | 2 | 25 (aucune validée) | oui : schéma, 3 questions | 3 points | 34.7 min | — |
| B-005 | expression | 3 : Saluer et demander des nouvelles ; Dire la capitale d'un pays ; Dire sa nationalité avec ـِيٌّ | B-001, B-004, rappel | 9 | 25 | 5 | 5 | 2 | 27 (aucune validée) | oui : schéma, 3 questions | 3 points | 53.0 min | durée au-delà de 40 min : deux jours avec les points d’arrêt, ou contenu à alléger (à trancher) |
| B-006 | grammaire | 2 : La phrase nominale : الْمُبْتَدَأُ puis الْخَبَرُ ; L'article الْـ : « le, la » | B-001, rappel | 6 | 27 | 6 | 0 | 2 | 21 (aucune validée) | oui : schéma, 3 questions | 3 points | 36.7 min | — |
| R-001 | révision | séances reprises (B : grammaire, leçons 1 à 12) | séances sources | pièges des sources (repliés) | 12 tirés des sources | jusqu’à 1 écrit (hors score) | jusqu’à 1 (hors score) | celles des sources | celles des sources | — | « L’essentiel » de chaque source | selon les sources | composée à l’ouverture |
| R-002 | révision | séances reprises (B : grammaire, leçons 13 à 23) | séances sources | pièges des sources (repliés) | 12 tirés des sources | jusqu’à 1 écrit (hors score) | jusqu’à 1 (hors score) | celles des sources | celles des sources | — | « L’essentiel » de chaque source | selon les sources | vide : aucune séance source construite (sautée à l’Accueil) |
| R-003 | révision | séances reprises (A, B : lecture, ecriture) | séances sources | pièges des sources (repliés) | 12 tirés des sources | jusqu’à 1 écrit (hors score) | jusqu’à 1 (hors score) | celles des sources | celles des sources | — | « L’essentiel » de chaque source | selon les sources | composée à l’ouverture |
| R-004 | révision | séances reprises (B : expression) | séances sources | pièges des sources (repliés) | 12 tirés des sources | jusqu’à 1 écrit (hors score) | jusqu’à 1 (hors score) | celles des sources | celles des sources | — | « L’essentiel » de chaque source | selon les sources | composée à l’ouverture |
| R-005 | test | séances reprises (A, B) | séances sources | — (sans aide) | — | — | — | celles des sources | celles des sources | — | « L’essentiel » de chaque source | selon les sources | 30 questions vérifiables, réparties par type de cours ; 80 % = château bâti |
