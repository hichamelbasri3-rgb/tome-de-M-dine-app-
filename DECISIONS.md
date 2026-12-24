# DECISIONS : décisions du propriétaire

Statuts :
- **validé** : décidé par le propriétaire ; fait foi ;
- **proposé** : suggéré, non décidé ;
- **en attente** : à trancher par le propriétaire.

Journal détaillé des écarts V4 (J1 à J25) : `docs/v4/journal_decisions.md`. Paramètres validés le 2 décembre 2026 : `docs/proposition_parametres.md`.

## En attente
- Points laissés « à arbitrer » (décisions antérieures gardées) : délais du cahier en essai seulement, onglets gardés, durées d'étapes non affichées, profil avant l'essai.

## Proposé
- Suggestions de l'essai par 100 débutants, non tranchées : `CHANGELOG.md` (6 décembre 2026, « Restent proposés »).

## Validé

### 24 décembre 2026 — MAD-016 (propriétaire)
- « Change tout et améliore tout dans main directement », « t'as toute les autorisations », « garde tout ce qu'est bien » : travail dans `main`, `muse` fusionnée ; la publication et la vente restent à décider par le propriétaire.
- Une leçon sur une lettre s'appuie sur des mots qui contiennent cette lettre (exceptions : comparaisons de sons, nombres).

### 24 décembre 2026 — MAD-015 (branche `muse`, propriétaire)
- Charge B (P-08) : « fais le mieux selon toi ». Retenu : 8 mots nouveaux en carte au plus par séance B ; les 4 autres restent dans la séance, en découverte (`"carte": false`) ; contrôle bloquant au build.
- Licence du contenu : « aucune pour l'instant ».
- Intercalage (P-03, lot 4.3) : « la meilleure règle, choisis-la ». Retenu : l'appli mêle à « S'entraîner » des exercices des séances du même module déjà faites, jusqu'à 1 item sur 5, jamais pour la validation de la séance ; rappel d'ouverture et ancien item au quiz non faits.
- Émojis, plafond, fusion de `muse` dans `main` : à décider après essai de la page `muse`.

### 14 décembre 2026 — MAD-011 : audio intégré
- Décision du propriétaire : toutes les lettres (nom ou syllabe), tous les mots et les autres éléments pédagogiques destinés à l'écoute doivent avoir un petit bouton haut-parleur adjacent et lire un fichier audio préparé à l'avance par Claude. Une seule voix masculine, neutre, claire, en arabe standard ; même voix sur tous les appareils, sans synthèse vocale du téléphone, même en secours. Hors ligne après installation. Le parcours sans micro ni parole (MAD-010) reste la règle.
- Priorité absolue aux lettres et au vocabulaire des premières séances, puis couverture de toutes les 26 séances déjà construites et écrans communs écoutables. Pas de nouvelle séance avant audit de l'audio. Les MP3 peuvent être produits avec le moteur local déjà autorisé ; le timbre doit être vérifié et les prononciations restent provisoires jusqu'à validation humaine (MAD-004). Aucune autorisation de dépense, service externe, publication ou mise à jour de la page d'essai n'est donnée ici.

### 14 décembre 2026 — MAD-010
- L'élève peut suivre tout le parcours en silence. Retirer les demandes de prononcer, répéter ou lire à voix haute, y compris les invitations facultatives et l'enregistrement au micro. L'application conserve les modèles de prononciation, la réécoute et les exercices d'écoute. Cette décision remplace les anciennes consignes de production orale.

### Décisions de fond (2 au 5 décembre 2026)
- Voyelles brèves toujours **écrites dans les fichiers**, avec **harakat complets sur chaque lettre** (à l'affichage, elles sont retirées peu à peu à partir du Tome 2 : voir « Décisions du 6 décembre 2026 ») (fatha devant l'alif de prolongation comprise ; seules les lettres de prolongation et le lam solaire de l'article en sont dispensés). Le contrôle `scripts/build_contenu.py` refuse tout mot incomplet. La forme imprimée du relevé est gardée dans le champ `releve` ; une fatha ajoutée devant un alif ne reçoit pas la marque ✎.
- Police arabe : **Noto Naskh Arabic**, intégrée à l'application (`app/fonts/`, licence SIL OFL), pour tout texte arabe.
- Translittération réglable.
- ~~Voix de synthèse (celle de l'appareil).~~ Décision historique remplacée par MAD-011 le 14 décembre 2026 : fichiers préproduits exclusivement.
- Langue de l'interface choisie dans l'application.
- Motivation sobre : progression et série de jours, sans points ni classements.
- Unité pilote : grammaire T1, leçon 1 « Ceci » (هذا), fiche `T1-GRAM-L1` dans `inventaire/echantillon.json`.
- Nom de l'application : **« MADINA »** (مَدِينَة) en grand, avec « Mon arabe de Médine » dessous (choix de l'utilisateur, 6 décembre 2026 ; nom court sur l'écran d'accueil du téléphone : MADINA). Logo à venir : le tampon des certificats et l'icône gardent un dessin d'attente (arc et ع).
- Page de crédits : tout mettre. Université islamique de Médine (doyennat de la recherche scientifique, 1422 H / 2002) ; introductions : Dr V. 'Abdur-Raheem (ف. عبد الرحيم, 1414 H), 'Ali ibn Muhammad Ibrahim Mujahid et Muhammad ibn 'Abd al-Majid Namankani, Nizar al-Mubayyid (1408 H) ; grammaire T3 : Dr V. 'Abdur-Raheem via Fatwa-Online ; mise en page des PDF : Abou Soulayman Muhammad 'Abd al-'Azim ibn Bikr al-Amriki ; expliquer que le « Tome 4 » se dit « troisième partie » / « niveau 4 ». Avertissement : « Application indépendante, non affiliée à l'Université islamique de Médine. Les textes et exercices sont originaux. »
- Ordre d'affichage : arabe d'abord par défaut (puis translittération, puis traduction), inversable dans les réglages.
- Langues : français seul pour l'interface et les traductions (d'autres langues possibles plus tard, sans tout refaire).
- Rythme choisi par l'utilisateur ; l'application calcule le calendrier. Un jour manqué décale la suite, rien n'est perdu.
- **Décision du 5 décembre 2026 : l'application n'enseigne que l'arabe** (grammaire, vocabulaire, lecture, expression, écriture, écoute). Les cours de religion (fiqh, hadith, prophètes, tawhid) n'y entrent pas, même en option. Si un cours de langue touche à la religion, on n'en garde que l'aspect linguistique (mots, tournures, règles).
- Plan modulaire, **langue seule : 300 séances de 30 min**. Le programme d'origine en comptait 395 avec les cours de religion, retirés ; puis 270, avant l'ajout du module F le 6 décembre 2026 :

  | Module | Séances |
  |---|---|
  | A | 15 |
  | B | 55 |
  | C | 80 |
  | D | 60 |
  | E | 40 |
  | F | 30 (vers le B2, séances 271-300) |
  | R | 20 |

  Le détail, semaine par semaine, et la durée selon le rythme (60 semaines à 5 j × 30 min ; 54 sans le module F) sont dans `docs/programme_54_semaines.md`, réorganisé le 6 décembre 2026 (source : document Claude « Programme annuel d'arabe — 54 semaines ») ; ses séances de fiqh, hadith, prophètes et tawhid sont hors de l'application. Les fiches de ces cours restent dans `inventaire/` comme relevé, sans usage dans l'appli. La piste facultative « Écoute » (audio du Tome 2, 10 séances) reste possible.
- Paramètres de l'application : `docs/proposition_parametres.md`, **validés par l'utilisateur le 2 décembre 2026**. Ils font foi.
- Décisions ouvertes au 2 décembre 2026 : aucune ; les quatre ont été tranchées ce jour-là.

### Décisions du 6 décembre 2026 (bilan des trois professeurs, `docs/bilan_pedagogique.md`)
L'utilisateur a approuvé toutes les suggestions et demandé la correction des erreurs. Trois décisions :
1. **Viser le B2.** Ajout du module F « Vers le B2 » : 30 séances (12 de grammaire, 10 de lecture, 8 d'expression), en prolongement après l'examen final du Tome 4 (le certificat du château E reste celui des quatre tomes ; F finit par un bilan), décrit dans `docs/programme_54_semaines.md`. Il s'appuie sur `app/content/fr/hors_livre.json` (97 mots courants absents des quatre tomes, vérifié par le contrôle, champs `ar`, `fr`, `cat`, `theme`, voyelles complètes). Pour aller au C1 : `docs/lectures_conseillees.md`, à lire hors de l'appli.
2. **Voyelles retirées peu à peu, à l'affichage seulement.** Les fichiers restent entièrement voyellés. `L.PALIERS` = A 0, B 0, C 1, D 2, E 3, F 3 :
   - palier 1 : sans soukoun, et sans la voyelle placée devant une lettre de prolongation ;
   - palier 2 : seules les marques de la dernière lettre ;
   - palier 3 : aucune marque.
   Toucher un mot fait réapparaître ses voyelles (et le lit). Réglage « Voyelles » : `paliers` (par défaut) ou `toujours`.
3. **Corriger les séances existantes et ajouter les nouveaux exercices avant B-006.** C'est fait : A-001 à B-005 sont corrigées, et B-004 et B-005 sont réécrites.
- Longueur des séances du module B (essai par 100 débutants, estimée de 33 à 50 min) : tranchée le 12 décembre 2026 (ci-dessous).

### Arbitrage du 12 décembre 2026 (généralisation V4, G1 à G6)
- **Durée** : tout le contenu V4 est gardé, séances de 35 à 40 min acceptées ; parcours 15 / 30 / 45 min et libre ; points d'arrêt après la Leçon et après les Exemples corrigés ; durées estimée et mesurée affichées séparément ; ne jamais couper une explication.
- **Albums de l'alphabet** : trois niveaux de vocabulaire (acquis, en apprentissage, découverte) ; un mot de découverte = son, sens sur demande, lettre étudiée en couleur, jamais déchiffré, ni noté ni mis en carte ; préférer les mots entièrement lisibles. P13 adapté (contrôle G1b dans `build_contenu.py`, `docs/v4/decouverte_alphabet.md`).
- **Généralisation, dans l'ordre** : pilotes (G1) → dialogues de B-005 (G2) → alphabet A-003, A-005 à A-015 (G3) → tome 1 B-002 à B-005 (G4) → révisions R (G5 : pièges des exemples corrigés, conseil de la séance d'origine) → audit (G6). Liste `GENERALISEES` dans `build_contenu.py` : mêmes exigences que les pilotes. Contenu écrit par `work/v4/g3_lot1.py` à `g3_lot3.py` et `g4_lot1.py` (outils `g3_outils.py`, aides `g3_aide.py`, `g4_aide.py`).
- Les trois arbitrages que le protocole du 13 décembre 2026 dit « en attente » sont donc **déjà tranchés** :
  - durée de B-001 et B-006 : 35 à 40 min acceptées ;
  - mots de découverte des albums de l'alphabet, et P13 ;
  - généralisation V4 et dialogues de B-005.

  La durée de B-005 a été tranchée le 13 décembre 2026 (ci-dessous).

### Décisions du 13 décembre 2026
- Fusion de la branche `ccr-ceb0d18e-now3g9` (V4, G1 à G6) dans `main` : **autorisée** par le propriétaire. Elle a été faite en avance rapide (`8d7ba8f`), sans force push. Rien n'est publié.
- **Tout le travail se fait désormais directement dans `main`** (« Maintenant toute avancée que tu fais fais la directement dans main ») : plus de branche de travail ni de demande de fusion ; publication toujours soumise à autorisation.
- **Claude Code enregistre et pousse dans `main` sans demander de validation préalable** (« je veux que tout soit dans main, pas besoin de ma validation »). La publication (mise en ligne) reste soumise à autorisation.
- Page d'essai privée dans Claude : mise à jour **autorisée** et faite sur `3e5b655`.
- 14 décembre 2026 : nouvelle mise à jour de la page d'essai privée **demandée** par le propriétaire (« Envoi le lien de l'appli pour que je test ») et faite sur `22b6d9c` ; la page reste privée.
- Protocole permanent de collaboration inter-IA adopté (`AGENTS.md`). Rôles : propriétaire, Astra (ChatGPT), Claude Code.
- Attendre le retour de l'audit indépendant (MAD-001) avant de poursuivre la généralisation V4 (B-007 et la suite).
- **B-005 en deux jours** (MAD-002) : la séance est gardée entière (≈ 53 min), coupée après les exemples corrigés. Jour 1 : rappel, leçon, exemples (≈ 23 min) ; jour 2 : exercices, synthèse, quiz (≈ 30 min), sans refaire la leçon.
- Corriger MAD-001 selon le rapport d'Astra (F1 à F7, par priorité, avec reproduction et tests de non-régression), puis contre-audit par Astra. Ne pas commencer B-007.
- **Voix de synthèse ClArTTS (MAD-009, étape 2)** : le propriétaire accepte un seul téléchargement gratuit de la voix Piper `ar_JO-clartts-medium` (≈ 63 Mo, Hugging Face, licence CC BY 4.0 selon la fiche du modèle). La synthèse se fait sur la machine de travail ; aucun texte n'est envoyé à un service. La voix n'entre pas dans le dépôt, seuls les fichiers MP3 produits y entrent. Ces modèles restent « provisoires » jusqu'à l'écoute d'un arabophone (MAD-004).
- **15 décembre 2026 : utiliser ruflo (décision du propriétaire, 15 décembre 2026 : « Dorénavant tu vas utiliser ruflo ») : installé dans le dépôt par `npx ruflo@3.88.0 init` (`.claude/`, `.claude-flow/`, `.mcp.json`, extensions ruflo-mods, ruflo-swarm, ruflo-console, ruflo-protector) ; ses agents et essaims remplacent l'ancienne règle « pas de sous-agent ».**
- **15 décembre 2026 : voix Piper ClArTTS rejetée par le propriétaire** ; recherche d'une voix VoxCPM2 (MAD-012) ; une voix féminine (D) est aussi demandée à l'essai.
- **16 décembre 2026 : le propriétaire demande une voix plus professionnelle, un son « studio » et une voix beaucoup plus standardisée, en arabe parfait** ; essais E (homme) et F (femme) et traitement studio (niveau commun, sans étirement) dans MAD-012 ; choix toujours attendu.
- **17 décembre 2026 : voix F (VoxCPM2, présentatrice studio, seed 6606) retenue par le propriétaire** (« c'est parfait »). Elle remplace la voix Piper pour **toutes les lettres et tous les mots** de l'appli. Les réponses du propriétaire aux 10 questions de cadrage :
  - **Phrases et textes (plus d'un mot) : plus aucun son.** Ils restent écrits, sans bouton son.
  - **Fiche de lettre : toujours les 7 positions**, dans l'ordre َ ُ ِ : 3 brèves (بَ بُ بِ), 3 longues (بَا بُو بِي), soukoun (أَبْ). Viennent ensuite le tanwīn et la chadda, en bloc à part.
  - Cas adaptés pour ا (prolongations بَا تَا سَا) et ء (أَ أُ إِ ; آ أُو إِي ; بَأْ).
  - **Débit plus posé**, sans jamais étirer artificiellement une voyelle.
  - Contrôles automatiques avec reprises (5 seeds au plus), puis une liste d'écoute des sons douteux pour un arabophone (MAD-004).
  - Production par lots poussés au fil : lettres, puis mots.
  - **Carte blanche** sur l'organisation : navigation plus simple, fiches de lettres claires, code et fichiers rangés.
  - Pas de validation intermédiaire du propriétaire. Travail réparti entre agents (ruflo), tout dans `main`.
- **18 décembre 2026 (propriétaire, après écoute)** : le son produit avec la référence « liste » est jugé mauvais ; la fiche ب refaite avec la méthode de l'essai F est « mieux ». **Fiche de lettre : juste les 7 sons demandés** (tanwīn et chadda retirés). Production : méthode de l'essai F, simple et rapide (« simple, efficace »), sans reprises en boucle.
- **18 décembre 2026, plus tard (propriétaire)** : « laisse tomber pour l'audio […] je vais les faire moi tout seul ». Le propriétaire enregistre lui-même les 822 sons d'après `docs/audits/MAD-013_a_enregistrer.html` (ordre de `MAD-013_a_enregistrer.csv`) ; Claude Code découpe l'audio, améliore la qualité et intègre (`sons.py importer`). La synthèse est arrêtée.
- **24 décembre 2026 (propriétaire, « Ok »)** : accompagner petit à petit (MAD-017). Plus de question avant la leçon (devinettes retirées) ; exercices du plus guidé au plus autonome ; 3 questions de rappel par séance dès A-002 ; après une erreur, un essai aidé puis un essai sans aide, « pas trop dur […] le juste milieu » ; deux jours au-delà de 30 min. L'élève n'est jamais bloqué.
- **24 décembre 2026 (propriétaire, « fais juste ce que tu penses être réellement pertinent »)** : le document « hors audio » est trié par Claude Code (MAD-018, `docs/audits/MAD-018_tri.md`) ; 30 cartes par jour par défaut pour les nouveaux profils.
