# MAD-009 — Comprendre, entendre et produire avant d'étendre MADINA

Astra, 13 décembre 2026. Main 0510b99. Le diff depuis 3e5b655 porte sur la documentation. Analyse et plan de travail, aucune modification de l'application.

## Décision proposée

Conserver le volet Exemples corrigés et les 26 séances. Suspendre les nouvelles leçons. Traiter les deux corrections déjà ouvertes, puis mettre au point un parcours très court sur A-004 et B-001. N'étendre que ce qui aide un débutant sur un exemple nouveau, sans recopier la réponse. Distinguer la disponibilité technique du lecteur, la justesse de la prononciation et le progrès de l'élève.

## Diagnostic technique

Aucun signe de sabotage relevé dans les chemins examinés. Les tests de non-régression et la conservation des données vont dans le sens d'un travail de correction. Les causes observables sont des choix de conception et une couverture incomplète. Aucun avis sur une intention individuelle, les dépendances hors dépôt ou l'intégrité de la page privée. Le message du commit 0510b99 évoque une poussée sans validation préalable, tandis que DECISIONS.md et TASKS.md indiquent une autorisation de la page privée. Ne pas en déduire une publication publique.

- app/app.js regroupe 2 824 lignes de navigation, état, audio, évaluation et rendu. La taille seule ne démontre aucun ralentissement. Le problème concret est que parler, les répétitions ×3 et le dialogue complet ne gèrent pas tous les mêmes événements. Conserver logic.js et ses fonctions testables. Extraire d'abord un lecteur commun et un état de lecture par tentative. Éviter la réécriture générale.
- DECISIONS.md retient la voix de l'appareil. Les 696 entrées sont des consignes textuelles, aucune validation humaine de son. Le lecteur ne prend pas de fichier modèle dans le cache de app/sw.js. L'artefact Claude décrit dans ARCHITECTURE.md n'embarque pas le service worker. Tester séparément l'application et l'aperçu. Une voix système peut être distante. Ne promettre le hors ligne qu'après essai sans réseau.
- Dans chercherVoix, une voix ar-SA distante peut passer avant une autre voix arabe locale. Respecter le choix explicite, afficher si une connexion est nécessaire, préférer une source utilisable hors ligne quand le réseau manque. Vérifier la diction standard. Aucun envoi de contenu utilisateur à un prestataire dans le cadre de cet audit.
- Le diagnostic de la voix passe par Réglages, Voix, Essayer la voix. Ce bouton appelle parler sans retour d'échec. Aujourd'hui un bouton silencieux ne permet pas de trancher entre voix absente, muette, erreur du moteur et problème de sortie sonore.

### Reproductions indépendantes

Playwright, Chromium 131, 390 × 844, profil fictif et synthèse simulée. Contrôle du texte envoyé, des événements et de l'interface, aucune écoute acoustique ni accès au téléphone ou à l'artefact du propriétaire.

| Cas | Observation | Attendu |
|---|---|---|
| Ouvrir #/alphabet/4 sans voix arabe | 0 bouton dans .pistes-lettre. La classe sans-voix masque les boutons .son (style.css 183) | Conserver une commande visible avec action de dépannage |
| Ajouter ensuite une voix ar-SA et émettre voiceschanged | La classe disparaît mais 0 bouton et le message d'absence restent dans la fiche. Le gestionnaire de démarrage ne reconstruit que les réglages | Actualiser la zone audio sur place sans perdre position, réponse ni tentative |
| Voix annoncée, speak sans événement pendant 5,4 s, puis essai séparé avec onerror | Dans les deux cas, 48 commandes pour 16 cibles, sans message d'échec dans le bloc. Même présentation pour le témoin qui émet start et end | Un état compréhensible et un autre moyen d'écouter. Vérifier aussi ×3, lent, dialogue et Réglages |
| A-004, Leçon, blocs des lettres | Sans voix, 0 bouton sur les trois blocs, mais le texte promet encore de toucher pour entendre. Avec une voix simulée, les trois boutons envoient ج, ح, خ isolés. Aucun panneau pistesLettre dans le volet | Distinguer le nom, le son avec sa voyelle et le mot. Proposer le contraste directement dans la leçon |
| Réponse avant détection d'une voix muette | Voir [contre-audit](MAD-001_contre_audit.md), défaut F1 toujours applicable au code de cette version | Lecture en attente, terminée, interrompue, impossible. Ne jamais valider sur la simple présence d'une voix. Ignorer les événements tardifs d'une autre question |

### Mesurer le bon apprentissage

- Simulation directe de logic.js decision sur les quiz livrés. Tous les items avec audio sont non jugés, les autres vérifiables sont justes. A-004 à A-011 et A-013 à A-014 restent en bilan partiel, 5 sur 8 vérifiables, en dessous de 75 %. Cela ne bloque pas la navigation. Conserver l'exigence auditive. Afficher « Lecture et écriture 5/5 · 3 écoutes à faire » lorsque ces cinq questions visuelles sont justes. Permettre une reprise dès le retour du son, sans répéter la séance. Actuellement ecranErreurs filtre les écoutes antérieures à aujourd'hui. Vérifier la mise à jour du bilan sans double comptage après reprise.
- [Inventaire détaillé](MAD-009_ecoutes.md). Construire le futur catalogue à partir des activités vraiment appelées. Tester les fichiers décodables, non vides et disponibles après cache. Un événement de fin ne suffit pas pour garantir qu'un humain a entendu ni que le son était juste.
- 21 leçons A/B, 43 groupes de notions, 129 exemples corrigés. 84 QCM et 23 vrai/faux parmi 172 questions de quiz. Conserver les choix pour discriminer des sons, puis vérifier par une production. Les dix transferts encore en QCM sont listés dans MAD-008. Les 28 dictées à tuiles des quiz A ne contrôlent pas les signes (lettresDe). Convient à un objectif consonantique. Si la voyelle est la cible, la faire réellement poser et juger, ou préciser la limite du score.
- A-001.q3 et q5 dictent l'ordre des lettres alors que l'apprenant doit montrer où se coupe la liaison. Conserver cet étayage en exercice guidé. Au quiz, faire placer la rupture dans un mot déjà vu sans l'indiquer. Vérifier le transfert à une autre position. L'amélioration précédente de t2 ne couvre pas ce quiz.
- ecranEssai recommande toujours la séance de la catégorie choisie. Dans le parcours « Je sais déjà lire », 0/3 et 3/3 conduisent tous deux à A-015. Proposer une vérification complémentaire de la difficulté observée et permettre de changer de point de départ. Ne pas attribuer un niveau sur trois questions.

## Prototype pédagogique à réaliser dans les écrans existants

### A-004 — entendre la différence avant de lire l'indice

Une seule paire à la fois. Ne pas imposer les 48 commandes de la fiche dans la leçon. Un gros bouton pour écouter, un pour répéter, variantes accessibles à la demande. Les trois exemples ont la solution visible en mode étude.

1. **Modèle**. Écouter حَ puis خَ. Même voyelle. Montrer que ح n'a pas de point et que خ a un point au-dessus. Expliquer le geste avec le modèle sonore, sans réduire la différence au graphisme.
2. **Variation**. Écouter حِ puis خِ. Expliquer ce qui reste identique et ce qui change. Faire répéter, proposer de se réécouter localement. Un enregistrement personnel ne vaut pas une validation de prononciation.
3. **Contraste en contexte**. حَالٌ et خَالٌ existent déjà en A-004.e1.2 et e1.1. Même terminaison. Faire écouter séparément, puis comparer. Expliquer le premier son. Les mots complets restent aidés si des lettres sont inconnues.

Puis retirer l'aide. Diffuser un son sans graphie, transcription ni indice de sens avant réponse. Demander la lettre puis, sur un autre essai avec voyelle déjà apprise, faire construire la syllabe. En cas d'erreur, rejouer cible et confusion côte à côte, expliquer la différence, puis changer de syllabe. Sans modèle sonore, entraîner uniquement la forme et marquer le son en attente. Reprendre à la prochaine séance avec une combinaison non répétée immédiatement.

Premier lot sonore proposé pour ce prototype : noms de ج ح خ, neuf syllabes brèves, neuf longues et les huit cibles des exercices et du quiz A-004. Soit 29 cibles avant variantes de débit. Demander un modèle arabe standard, voix masculine claire selon préférence, enregistré ou synthétisé avec droits d'utilisation. Vérifier sur haut-parleur de téléphone par un arabophone et documenter débit, pauses et confusions. Pas de nouveau service payant ou de transfert externe sans accord. Tant qu'aucune piste n'est validée, indiquer son statut provisoire.

### B-001 — utiliser la règle pour communiquer

Présenter un objet sans texte, faire écouter la question et la réponse, puis ouvrir le pourquoi en français. Exemple direct هَٰذَا قَلَمٌ. Avec un autre objet, هَٰذَا كِتَابٌ. Enfin inverser les rôles et faire demander مَا هَٰذَا؟. L'apprenant qui désigne et celui qui interroge n'ont pas la même intention. Faire produire la réponse pour un troisième objet connu, sans modèle. Corriger séparément le choix du démonstratif, le nom et la terminaison si elle est demandée. Tolérer la pause orale selon la consigne.

### Conditions proposées avant généralisation

1. Rejouer MAD-001 et MAD-002, ajouter aux tests les scénarios audio tardif, muet, erreur, interruption et changement de question. Vérifier l'absence de faux crédit et la reprise.
2. Faire tester à un débutant l'accès direct au son dans A-004, puis contrôler la compréhension du contraste et le transfert autonome dans B-001. Tester sur un appareil réel avec et sans voix système. Mesurer les demandes d'aide et le temps par volet.
3. Préparer MAD-005 avec dix personnes et des exercices différents mais comparables en fin de séance et lors du retour. Distinguer les réponses autonomes, accompagnées, autoévaluées et impossibles à juger. Noter les erreurs récurrentes et revoir les écrans correspondants. Ce pilote identifie des difficultés, il ne démontre pas à lui seul l'efficacité générale.
4. Contre-audit et décision du propriétaire avant B-007. Ces critères sont des propositions de travail. Ne pas ouvrir de nouvelle leçon sur le seul résultat des tests logiciels.

Repères de conception : [IES, exemples résolus, pratique et rappel](https://ies.ed.gov/ncee/WWC/PracticeGuide/1/Published) et [Lee, Jang et Plonsky, méta-analyse sur l'enseignement de la prononciation](https://doi.org/10.1093/applin/amu040). Ces travaux ne fixent ni le nombre de trois exemples ni le calendrier exact de MADINA.
