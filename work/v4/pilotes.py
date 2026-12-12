"""V4, lots 5C, 5H, 5I : exemples corrigés, « À vous de jouer », aides « Je n'ai pas compris » et schéma d'album
des cinq leçons pilotes (A-001, A-002, A-004, B-001, B-006). Contenu original ; chaque mot arabe vient du relevé
(contrôlé par scripts/build_contenu.py). Rejouable : les champs sont remplacés à chaque passage.
usage : python3 -I work/v4/pilotes.py && python3 -I scripts/build_contenu.py
"""
import json
import os

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SEANCES = os.path.join(RACINE, "app", "content", "fr", "seances")


def ex(sid, n, sorte, consigne, ar, fr, raisonnement, **autres):
    return {"id": "%s.x%d" % (sid, n), "sorte": sorte, "consigne": consigne, "ar": ar, "fr": fr, "raisonnement": raisonnement, **autres}


P = {}

# ---------------------------------------------------------------- A-001 : entrer dans l'écriture arabe
P["A-001"] = {
    "exemples_corriges": [
        {"notion": "Une lettre change de forme selon sa place", "comp": "A001.formes", "items": [
            ex("A-001", 1, "direct", "Dans بَابٌ « une porte », trouvez les deux ب.", "بَابٌ", "une porte", [
                "On lit de droite à gauche : le premier ب est le plus à droite.",
                "Au début du mot, ب est court et s'attache à ا, à sa gauche.",
                "Le dernier ب vient après ا, qui ne s'attache jamais à la lettre suivante : ce ب est écrit seul, en entier.",
                "Les deux ب gardent un seul point dessous : la forme change, le point reste."]),
            ex("A-001", 2, "variation", "Dans كِتَابٌ « un livre », où est ب ?", "كِتَابٌ", "un livre", [
                "De droite à gauche : ك, puis ت, puis ا, puis ب.",
                "ب est à la fin, juste après ا : il est donc seul, en entier, comme à la fin de بَابٌ.",
                "ت a le même corps que ب, mais deux points dessus ; ب a un point dessous."]),
            ex("A-001", 3, "contraste", "Comparez le dernier ب de كَلْبٌ « un chien » et celui de بَابٌ.", "كَلْبٌ", "un chien", [
                "Dans كَلْبٌ, la lettre avant ب est ل, qui s'attache à la suivante : ب prend sa forme de fin, collée à ل.",
                "Dans بَابٌ, la lettre avant ب est ا, qui ne s'attache pas : ب est seul.",
                "Piège fréquent : croire qu'une lettre finale a toujours la même forme. Tout dépend de la lettre qui la précède."],
               contraste={"ar": "بَابٌ", "fr": "une porte"}),
        ]},
        {"notion": "Six lettres ne s'attachent pas à la suivante", "comp": "A001.liaison.apres_alif", "items": [
            ex("A-001", 4, "direct", "Combien de groupes de lettres dans دَرْسٌ « une leçon » ?", "دَرْسٌ", "une leçon", [
                "د ne s'attache pas à la lettre suivante : le premier groupe s'arrête après د.",
                "ر non plus : un deuxième groupe s'arrête après ر.",
                "س est seul à la fin : trois groupes, د · ر · سٌ."]),
            ex("A-001", 5, "variation", "Regardez وَرْدٌ « des roses » : quelles lettres se touchent ?", "وَرْدٌ", "des roses", [
                "و, ر et د sont trois des six lettres qui ne s'attachent pas à la suivante.",
                "Aucune lettre de ce mot ne touche donc sa voisine de gauche : chaque lettre est seule.",
                "Le mot reste un seul mot : l'espace entre deux mots est plus large que l'écart entre deux groupes."]),
            ex("A-001", 6, "contraste", "Dans دَارٌ « une maison », ا touche-t-il د ?", "دَارٌ", "une maison", [
                "د ne s'attache jamais à la lettre qui le suit : ا est donc séparé de د.",
                "ا ne s'attache pas non plus à ر.",
                "Contraste avec بَابٌ : là, ا touche le ب qui le précède, parce que ب s'attache à la suivante."],
               contraste={"ar": "بَابٌ", "fr": "une porte"}),
        ]},
    ],
    "a_toi": {"id": "A-001.t1", "forme": "ecrire", "consigne": "À vous : recomposez « une porte » de droite à gauche, en touchant les lettres.",
              "fr": "une porte", "rep": "بَابٌ", "comp": "A001.formes",
              "indice": "Trois lettres : la même lettre au début et à la fin, et ا au milieu.",
              "rappel": "On écrit de droite à gauche. ا ne s'attache pas à la lettre suivante.",
              "correction": "بَابٌ : ب au début, attaché à ا ; ا ne s'attache pas ; le dernier ب est donc seul.",
              "inedite": {"id": "A-001.t2", "forme": "ecrire", "consigne": "Nouveau mot, sans modèle : recomposez « le froid ». Il s'écrit avec bāʾ, rāʾ, puis dāl.",
                          "fr": "le froid", "rep": "بَرْدٌ", "comp": "A001.liaison.apres_alif",
                          "correction": "بَرْدٌ : ب s'attache à ر ; ر ne s'attache pas à د ; د est seul. Deux groupes : بَرْ · دٌ."}},
    "aides": [
        {"partie": 1, "notion": "Les formes d'une lettre",
         "simple": "Une lettre arabe se colle à ses voisines. Pour se coller, elle se raccourcit. Son point ne change pas.",
         "exemple": {"ar": "كِتَابٌ", "fr": "un livre", "explication": "Le ب de la fin est entier, car ا avant lui ne s'attache pas."},
         "compare": "En français manuscrit, les lettres se lient aussi, mais gardent la même forme. En arabe, la forme change selon la place : seule, début, milieu, fin.",
         "erreur": "Confusion fréquente : regarder la lettre elle-même au lieu de la lettre d'avant. Pour une lettre finale, regardez d'abord sa voisine de droite.",
         "prerequis": {"texte": "Aucune connaissance préalable : c'est la première séance. Retenez seulement que l'on lit de droite à gauche."}},
        {"partie": 1, "notion": "Les lettres qui ne s'attachent pas",
         "simple": "Six lettres ne s'attachent jamais à la lettre qui les suit : ا د ذ ر ز و. Après elles, on recommence un groupe.",
         "exemple": {"ar": "دَرْسٌ", "fr": "une leçon", "explication": "د et ر ne s'attachent pas : trois groupes, د · ر · سٌ."},
         "compare": "ب s'attache des deux côtés ; ا ne s'attache qu'à la lettre d'avant. بَابٌ : بَا (attachés) puis بٌ (seul).",
         "erreur": "Confusion fréquente : croire que la lettre après ا se colle à ا. C'est l'inverse : ا ne s'attache jamais à la suivante.",
         "prerequis": {"texte": "Savoir qu'une lettre change de forme selon sa place (partie 1 de cette séance)."}},
    ],
    "album": {"titre": "La porte de la maison", "dessin": "maison",
              "ar": "بَابٌ\nدَارٌ\n\nدَرْسٌ", "fr": "une porte\nune maison\n\nune leçon",
              "regle": "On lit de droite à gauche\nUne lettre change de forme selon sa place\nا د ذ ر ز و ne s'attachent pas à la suivante",
              "schema": {"titre": "Une lettre dans le mot", "branches": [
                  {"titre": "Sens", "items": ["de droite à gauche"]},
                  {"titre": "Quatre formes", "items": ["seule", "début", "milieu", "fin"]},
                  {"titre": "Ne s'attachent pas à la suivante", "items": ["ا د ذ", "ر ز و"]}],
                  "trous": [[0, 0], [1, 3], [2, 1]]},
              "questions": [
                  {"forme": "qcm", "consigne": "Question globale : qu'ont en commun بَابٌ et دَارٌ ?", "choix": ["une lettre qui ne s'attache pas à la suivante", "aucune lettre liée", "trois fois la même lettre"], "rep": 0,
                   "corrige": "Les deux ont ا, qui ne s'attache pas à la lettre suivante ; دَارٌ a aussi د et ر."},
                  {"forme": "qcm", "consigne": "Détail : combien de groupes de lettres dans دَرْسٌ ?", "choix": ["trois", "un", "deux"], "rep": 0,
                   "corrige": "Trois : د · ر · سٌ. د et ر ne s'attachent pas à la suivante."},
                  {"forme": "vf", "consigne": "Réemploi : dans ce mot, le dernier ب touche ا.", "ar": "بَابٌ", "rep": False,
                   "corrige": "Faux : ا ne s'attache jamais à la lettre suivante, le dernier ب est seul."}]},
}

# ---------------------------------------------------------------- A-002 : voyelles brèves et longues
P["A-002"] = {
    "exemples_corriges": [
        {"notion": "Les voyelles brèves : un petit signe", "comp": "A002.breves", "items": [
            ex("A-002", 1, "direct", "Comment se lit بَ ?", "بَ", "ba", [
                "Le petit trait est au-dessus de la lettre : c'est la fatha.",
                "La fatha donne le son a, court.",
                "ب suivi du son a se lit ba : une syllabe courte."]),
            ex("A-002", 2, "variation", "Comment se lit بِ ?", "بِ", "bi", [
                "Le petit trait est cette fois sous la lettre : c'est la kasra.",
                "La kasra donne le son i, court.",
                "ب + i = bi. Seule la place du trait a changé."]),
            ex("A-002", 3, "contraste", "Comparez بُ et بَ.", "بُ", "bu", [
                "Sur بُ, le signe est un petit و posé au-dessus : c'est la damma, son u (« ou »).",
                "Sur بَ, c'est un trait droit : fatha, son a.",
                "Piège fréquent : confondre la damma avec une virgule ou un point. Regardez sa petite boucle."],
               contraste={"ar": "بَ", "fr": "ba"}),
        ]},
        {"notion": "Les voyelles longues : une lettre en plus", "comp": "A002.longues", "items": [
            ex("A-002", 4, "direct", "Comment se lit بَا ?", "بَا", "bā", [
                "ب porte une fatha : son a.",
                "ا vient après la fatha : il allonge le son, a devient ā.",
                "On tient le son deux fois plus longtemps : bā."]),
            ex("A-002", 5, "variation", "Dans سُوقٌ « un marché », quel son est long ?", "سُوقٌ", "un marché", [
                "س porte une damma : son u.",
                "و vient après la damma, sans signe : il allonge le u en ū.",
                "On lit sūqun : le son long est ū."]),
            ex("A-002", 6, "contraste", "Comparez بِي et بَيْ.", "بِي", "bī", [
                "Dans بِي, ي suit une kasra et ne porte rien : il allonge le i, bī.",
                "Dans بَيْ, ي porte un soukoun et suit une fatha : il n'allonge pas, on lit bay.",
                "Piège fréquent : lire toujours ī quand on voit ي. Regardez la voyelle d'avant et le soukoun."],
               contraste={"ar": "بَيْ", "fr": "bay"}),
        ]},
    ],
    "a_toi": {"id": "A-002.t1", "forme": "qcm", "consigne": "À vous : comment se lit بُو ?", "ar": "بُو", "choix": ["bū", "bu", "baw"], "rep": 0, "comp": "A002.longues",
              "indice": "Regardez le signe sur ب, puis la lettre qui suit.",
              "rappel": "و après la damma, sans soukoun, allonge le u.",
              "correction": "بُو : damma sur ب (u), puis و sans signe : le u devient long, bū.",
              "inedite": {"id": "A-002.t2", "forme": "qcm", "consigne": "Nouveau mot : dans نُورٌ « la lumière », quel son est long ?", "ar": "نُورٌ",
                          "choix": ["ū", "ī", "ā"], "rep": 0, "comp": "A002.longues",
                          "correction": "نُو : damma puis و sans signe : ū long. On lit nūrun."}},
    "aides": [
        {"partie": 1, "notion": "Les voyelles brèves",
         "simple": "Une voyelle brève est un petit signe. Au-dessus en trait : a. Au-dessous en trait : i. Au-dessus en petit و : u.",
         "exemple": {"ar": "بِ", "fr": "bi", "explication": "Le trait est sous la lettre : kasra, son i."},
         "compare": "En français, on écrit les voyelles comme des lettres. En arabe, les voyelles brèves sont des signes ajoutés à la consonne.",
         "erreur": "Confusion fréquente : fatha et kasra se ressemblent. Seule la place change : dessus = a, dessous = i.",
         "prerequis": {"texte": "Savoir que l'arabe se lit de droite à gauche et que chaque lettre a plusieurs formes (séance 1).", "seance": "A-001"}},
        {"partie": 2, "notion": "Les voyelles longues",
         "simple": "Pour un son long, on ajoute une lettre : ا après a, و après u, ي après i. On tient le son plus longtemps.",
         "exemple": {"ar": "تِينٌ", "fr": "des figues", "explication": "Kasra sur ت, puis ي sans signe : ī long, tīnun."},
         "compare": "بَ (ba) et بَا (bā) : même son, mais le second dure deux fois plus. La différence change le sens des mots.",
         "erreur": "Confusion fréquente : lire bī dans بَيْ. Avec un soukoun, ي n'allonge pas : on lit bay.",
         "prerequis": {"texte": "Les trois voyelles brèves (partie 1 de cette séance)."}},
        {"partie": 3, "notion": "Les voyelles longues dans un mot",
         "simple": "Dans un mot, cherchez une voyelle suivie de ا, و ou ي sans signe : ce son-là est long.",
         "exemple": {"ar": "سُوقٌ", "fr": "un marché", "explication": "Damma sur س, puis و sans signe : ū long, sūqun."},
         "compare": "Brève : بُ (bu). Longue : بُو (bū). Le mot سُوقٌ contient la même longue ū, après س.",
         "erreur": "Confusion fréquente : prendre و ou ي avec soukoun pour un son long. بَيْ se lit bay, pas bī.",
         "prerequis": {"texte": "Les voyelles longues seules (partie 2 de cette séance)."}},
    ],
}

# ---------------------------------------------------------------- A-004 : ج ح خ et le tanwine
P["A-004"] = {
    "exemples_corriges": [
        {"notion": "Trois lettres au même corps : ج ح خ", "comp": "A004.lettres", "items": [
            ex("A-004", 1, "direct", "Quelle lettre commence جَمَلٌ « un chameau » ?", "جَمَلٌ", "un chameau", [
                "Le premier groupe, à droite, a le corps commun : un trait en haut, une courbe.",
                "Le point est dans la courbe : c'est ج (jīm).",
                "On lit ja-ma-lun."]),
            ex("A-004", 2, "variation", "Quelle lettre termine مِفْتَاحٌ « une clé » ?", "مِفْتَاحٌ", "une clé", [
                "La dernière lettre est seule, après ا qui ne s'attache pas.",
                "Elle a le même corps, sans aucun point : c'est ح (ḥāʾ).",
                "On lit miftāḥun : un souffle serré dans la gorge à la fin."]),
            ex("A-004", 3, "contraste", "Comparez خُبْزٌ « du pain » et حَقِيبَةٌ « un sac » : quelle est la première lettre de chacun ?", "خُبْزٌ", "du pain", [
                "خُبْزٌ commence par le corps commun avec un point au-dessus : خ (khāʾ), son rauque.",
                "حَقِيبَةٌ commence par le même corps sans point : ح (ḥāʾ), souffle sans frottement rauque.",
                "Piège fréquent pour un francophone : prononcer ح comme un h français. ح se souffle du fond de la gorge, sans frottement ; خ frotte au fond de la bouche (indication approchée, à relire par un arabophone)."],
               contraste={"ar": "حَقِيبَةٌ", "fr": "un sac"}),
        ]},
        {"notion": "Le tanwine : la voyelle doublée", "comp": "A004.signe", "items": [
            ex("A-004", 4, "direct", "Comment se lit la fin de جَمَلٌ ?", "جَمَلٌ", "un chameau", [
                "Le signe final est une damma doublée : ـٌ.",
                "Doublée, la voyelle ajoute un n : -un.",
                "On lit jamalun."]),
            ex("A-004", 5, "variation", "Comment se lit la fin de بِخَيْرٍ « bien » ?", "بِخَيْرٍ", "bien, en bonne santé", [
                "Le signe final est sous la lettre, doublé : kasra doublée ـٍ.",
                "Elle se lit -in.",
                "On lit bi-khayrin."]),
            ex("A-004", 6, "contraste", "Comparez la fin de شُكْرًا « merci » et celle de خُبْزٌ.", "شُكْرًا", "merci", [
                "شُكْرًا finit par une fatha doublée ـً, suivie d'un alif écrit mais non prononcé : -an.",
                "خُبْزٌ finit par une damma doublée : -un.",
                "Piège fréquent : prononcer l'alif final de شُكْرًا. Il porte seulement le tanwine -an."],
               contraste={"ar": "خُبْزٌ", "fr": "du pain"}),
        ]},
    ],
    "a_toi": {"id": "A-004.t1", "forme": "qcm", "consigne": "À vous : quelle lettre commence خَيْرٌ « un bien » ?", "ar": "خَيْرٌ", "choix": ["خ", "ح", "ج"], "rep": 0, "comp": "A004.lettres",
              "indice": "Regardez où est le point : dedans, dessus, ou nulle part ?",
              "rappel": "ج : point dedans ; ح : pas de point ; خ : point dessus.",
              "correction": "Le point est au-dessus du corps : خ (khāʾ). On lit khayrun.",
              "inedite": {"id": "A-004.t2", "forme": "qcm", "consigne": "Nouveau mot : comment se lit la fin de حَجَرٌ « une pierre » ?", "ar": "حَجَرٌ",
                          "choix": ["-un", "-in", "-an"], "rep": 0, "comp": "A004.signe",
                          "correction": "Damma doublée ـٌ : -un. On lit ḥajarun."}},
    "aides": [
        {"partie": 1, "notion": "ج ح خ",
         "simple": "Les trois lettres ont le même corps. Seul le point change : dedans pour ج, aucun pour ح, dessus pour خ.",
         "exemple": {"ar": "حَجَرٌ", "fr": "une pierre", "explication": "Première lettre sans point : ح ; deuxième avec un point dedans : ج."},
         "compare": "Comme ب, ت, ث (séance 3) : un même corps, et les points font la différence.",
         "erreur": "Confusion fréquente : ح et خ. Regardez d'abord s'il y a un point au-dessus. À l'oreille, خ frotte, ح souffle.",
         "prerequis": {"texte": "Lire une lettre selon ses points (ب ت ث, séance 3).", "seance": "A-003"}},
        {"partie": 2, "notion": "Le tanwine",
         "simple": "À la fin d'un nom, une voyelle écrite deux fois ajoute un n : -un, -in, -an.",
         "exemple": {"ar": "حَقِيبَةٌ", "fr": "un sac", "explication": "Damma doublée à la fin : -un, ḥaqībatun."},
         "compare": "بُ se lit bu ; avec la damma doublée, la fin d'un nom se lit -un. Même voyelle, plus un n.",
         "erreur": "Confusion fréquente : lire deux voyelles (u-u). Le signe doublé se lit une voyelle suivie de n.",
         "prerequis": {"texte": "Les trois voyelles brèves : fatha a, kasra i, damma u (séance 2).", "seance": "A-002"}},
    ],
    "album": {"titre": "Un corps, trois lettres", "dessin": "piece",
              "ar": "خُبْزٌ\nجَمَلٌ\n\nمِفْتَاحٌ", "fr": "du pain\nun chameau\n\nune clé",
              "regle": "ج : un point dedans\nح : pas de point\nخ : un point dessus\nـٌ à la fin d'un nom : -un",
              "schema": {"titre": "Un corps, trois lettres", "branches": [
                  {"titre": "Point dedans", "items": ["ج", "جَمَلٌ"]},
                  {"titre": "Sans point", "items": ["ح", "مِفْتَاحٌ"]},
                  {"titre": "Point dessus", "items": ["خ", "خُبْزٌ"]},
                  {"titre": "Tanwine", "items": ["ـٌ -un", "ـٍ -in", "ـً -an"]}],
                  "trous": [[0, 0], [1, 0], [2, 0], [3, 1]]},
              "questions": [
                  {"forme": "qcm", "consigne": "Question globale : qu'ont en commun les trois mots ?", "choix": ["ils finissent par -un", "ils commencent par la même lettre", "ils n'ont pas de point"], "rep": 0,
                   "corrige": "Les trois finissent par la damma doublée ـٌ : -un."},
                  {"forme": "qcm", "consigne": "Détail : quelle lettre finit مِفْتَاحٌ ?", "choix": ["ح", "خ", "ج"], "rep": 0,
                   "corrige": "ح : le corps commun sans aucun point."},
                  {"forme": "qcm", "consigne": "Réemploi : comment se lit la fin de جَمَلٌ ?", "choix": ["-un", "-an", "-in"], "rep": 0,
                   "corrige": "ـٌ : -un, jamalun."}]},
}

# ---------------------------------------------------------------- B-001 : objet → question → réponse (méthode de Médine)
P["B-001"] = {
    "exemples_corriges": [
        {"notion": "هَٰذَا + nom : « c'est un… »", "comp": "B001.reponse", "items": [
            ex("B-001", 1, "direct", "Un stylo est posé devant vous. Comment dire « C'est un stylo » ?", "هَٰذَا قَلَمٌ.", "C'est un stylo.", [
                "On montre une chose proche : هَٰذَا « ceci ».",
                "On ajoute le nom de la chose : قَلَمٌ, avec sa fin -un (un stylo).",
                "Pas de verbe « être » : هَٰذَا قَلَمٌ. est une phrase complète."], img="🖊️"),
            ex("B-001", 2, "variation", "Le stylo laisse la place à un livre. Qu'est-ce qui change dans la phrase ?", "هَٰذَا كِتَابٌ.", "C'est un livre.", [
                "هَٰذَا reste le même : on montre toujours une chose proche.",
                "Seul le nom change : قَلَمٌ devient كِتَابٌ.",
                "La fin -un reste : كِتَابٌ = kitābun, « un livre »."], img="📖"),
            ex("B-001", 3, "contraste", "« C'est une porte » : faut-il un mot pour « une » et un autre pour « est » ?", "هَٰذَا بَابٌ.", "C'est une porte.", [
                "« Une » est déjà dans la fin -un de بَابٌ : pas de mot à part.",
                "« Est » ne s'écrit pas : هَٰذَا + nom suffit.",
                "Porte est féminin en français, mais بَابٌ est masculin en arabe : on garde هَٰذَا.",
                "Piège fréquent : chercher à traduire mot à mot « c'est une ». En arabe, deux mots suffisent."],
               contraste={"ar": "هَٰذَا قَلَمٌ.", "fr": "C'est un stylo. (masculin en français : même هَٰذَا)"}, img="🚪"),
        ]},
        {"notion": "مَا هَٰذَا؟ : demander, puis répondre", "comp": "B001.question", "items": [
            ex("B-001", 4, "direct", "Une clé apparaît. Posez la question, puis répondez.", "مَا هَٰذَا؟ — هَٰذَا مِفْتَاحٌ.", "Qu'est-ce que c'est ? — C'est une clé.", [
                "Pour demander ce qu'est une chose : مَا « qu'est-ce que » + هَٰذَا.",
                "Le point d'interrogation arabe est retourné : ؟",
                "On répond en reprenant هَٰذَا et en donnant le nom : هَٰذَا مِفْتَاحٌ."], img="🔑"),
            ex("B-001", 5, "variation", "Même question devant une maison.", "مَا هَٰذَا؟ — هَٰذَا بَيْتٌ.", "Qu'est-ce que c'est ? — C'est une maison.", [
                "La question ne change pas : مَا هَٰذَا؟",
                "La réponse garde هَٰذَا ; seul le nom change : بَيْتٌ.",
                "Substitution : la structure reste, un seul mot change."], img="🏠"),
            ex("B-001", 6, "contraste", "Comparez la question et la réponse : quel mot disparaît dans la réponse ?", "هَٰذَا مَسْجِدٌ.", "C'est une mosquée.", [
                "Question : مَا هَٰذَا؟ — trois éléments : مَا, هَٰذَا, ؟",
                "Réponse : هَٰذَا مَسْجِدٌ. — مَا disparaît, le nom prend sa place.",
                "Piège fréquent : répondre مَا هَٰذَا مَسْجِدٌ. مَا sert seulement à demander."],
               contraste={"ar": "مَا هَٰذَا؟", "fr": "Qu'est-ce que c'est ?"}, img="🕌"),
        ]},
    ],
    "a_toi": {"id": "B-001.t1", "forme": "libre", "consigne": "À vous : on vous montre un lit et l'on demande مَا هَٰذَا؟. Répondez en arabe.", "fr": "C'est un lit.",
              "modele": "هَٰذَا سَرِيرٌ.", "comp": "B001.reponse", "mode": "lettres", "img": "🛏️",
              "indice": "Gardez هَٰذَا, puis le nom de l'objet : il commence par س.",
              "rappel": "Réponse = هَٰذَا + nom avec la fin -un, sans verbe « être ».",
              "correction": "هَٰذَا سَرِيرٌ. : هَٰذَا montre l'objet, سَرِيرٌ le nomme, la fin -un dit « un ».",
              "inedite": {"id": "B-001.t2", "forme": "libre", "consigne": "À votre tour de demander : posez la question sur un objet proche, en arabe.",
                          "fr": "Qu'est-ce que c'est ?", "modele": "مَا هَٰذَا؟", "comp": "B001.question", "mode": "lettres",
                          "correction": "مَا هَٰذَا؟ : مَا pour demander, هَٰذَا pour l'objet proche, et le point d'interrogation retourné."}},
    "aides": [
        {"partie": 1, "notion": "هَٰذَا + nom",
         "simple": "هَٰذَا veut dire « ceci ». On le fait suivre du nom de la chose. C'est tout : pas de verbe.",
         "exemple": {"ar": "هَٰذَا مَكْتَبٌ.", "fr": "C'est un bureau.", "explication": "هَٰذَا, puis le nom : une phrase complète."},
         "compare": "En français : « C'est un bureau » (4 mots). En arabe : هَٰذَا مَكْتَبٌ (2 mots) : « c'est » et « un » sont déjà compris.",
         "erreur": "Confusion fréquente : ajouter un mot pour « est ». La phrase arabe n'en a pas besoin au présent.",
         "prerequis": {"texte": "Lire la fin -un (tanwine) d'un nom.", "seance": "A-004"}},
        {"partie": 2, "notion": "La fin -un",
         "simple": "Le signe doublé à la fin d'un nom se lit -un. Il veut souvent dire « un » ou « une ».",
         "exemple": {"ar": "قَمِيصٌ", "fr": "une chemise", "explication": "قَمِيصٌ = qamīṣun : la fin -un dit « une »."},
         "compare": "Le français met « un » devant le nom ; l'arabe met -un à la fin du nom.",
         "erreur": "Confusion fréquente : oublier le n final. Lisez la voyelle u, puis n.",
         "prerequis": {"texte": "Le tanwine : ـٌ -un, ـٍ -in, ـً -an.", "seance": "A-004"}},
        {"partie": 3, "notion": "مَا هَٰذَا؟",
         "simple": "Pour demander ce qu'est une chose : مَا هَٰذَا؟. Pour répondre : هَٰذَا + le nom.",
         "exemple": {"ar": "مَا هَٰذَا؟ — هَٰذَا كُرْسِيٌّ.", "fr": "Qu'est-ce que c'est ? — C'est une chaise.", "explication": "La réponse reprend هَٰذَا et nomme l'objet."},
         "compare": "Question et réponse ont le même ordre : مَا prend la place du nom que l'on cherche.",
         "erreur": "Confusion fréquente : garder مَا dans la réponse. مَا ne sert qu'à demander.",
         "prerequis": {"texte": "هَٰذَا + nom (partie 1 de cette séance)."}},
    ],
}

# ---------------------------------------------------------------- B-006 : la phrase nominale (modèle des ordres V4)
P["B-006"] = {
    "exemples_corriges": [
        {"notion": "La phrase nominale : الْمُبْتَدَأُ puis الْخَبَرُ", "comp": "B006.phrase.nominale", "items": [
            ex("B-006", 1, "direct", "Comment dire « Le livre est neuf » ?", "الْكِتَابُ جَدِيدٌ.", "Le livre est neuf.", [
                "Commencez par le sujet الْكِتَابُ « le livre », appelé الْمُبْتَدَأُ : l'article désigne un livre précis.",
                "Donnez ensuite l'information جَدِيدٌ « neuf », appelée الْخَبَرُ.",
                "Dans cette construction, l'attribut reste indéfini (-un) et le verbe « être » au présent est sous-entendu."], img="📖"),
            ex("B-006", 2, "variation", "Autre situation : comment dire « La porte est ouverte » ?", "الْبَابُ مَفْتُوحٌ.", "La porte est ouverte.", [
                "Sujet défini : الْبَابُ « la porte ».",
                "En français, « porte » est féminin ; en arabe, بَابٌ est masculin : on emploie donc le masculin مَفْتُوحٌ.",
                "Information indéfinie, sans verbe : الْبَابُ مَفْتُوحٌ."], img="🚪"),
            ex("B-006", 3, "contraste", "Phrase ou groupe de mots ? Comparez الْكِتَابُ جَدِيدٌ. et الْكِتَابُ الْجَدِيدُ", "الْكِتَابُ جَدِيدٌ.", "Le livre est neuf. (phrase complète)", [
                "Regardez l'article du deuxième mot : جَدِيدٌ n'en a pas, الْجَدِيدُ en a un.",
                "Sans article, le deuxième mot apprend quelque chose sur le livre : c'est une phrase complète.",
                "Avec l'article, l'adjectif précise de quel livre on parle : « le livre neuf », un groupe de mots, pas une phrase."],
               contraste={"ar": "الْكِتَابُ الْجَدِيدُ", "fr": "le livre neuf (groupe nominal)"}),
        ]},
        {"notion": "L'article الْـ : « le, la »", "comp": "B006.article.tanwine", "items": [
            ex("B-006", 4, "direct", "Comment dire « la maison » à partir de بَيْتٌ « une maison » ?", "الْبَيْتُ", "la maison", [
                "On attache الْـ au début du nom.",
                "Le tanwine disparaît : -un devient -u.",
                "بَيْتٌ (baytun) → الْبَيْتُ (al-baytu)."]),
            ex("B-006", 5, "variation", "Même règle avec قَلَمٌ « un stylo ».", "الْقَلَمُ", "le stylo", [
                "الْـ s'attache au nom.",
                "La fin -un devient -u : qalamun → al-qalamu.",
                "Un nom ne prend jamais à la fois l'article et le tanwine."]),
            ex("B-006", 6, "contraste", "Comparez السَّرِيرُ et الْقَمِيصُ : entend-on le l de l'article ?", "السَّرِيرُ", "le lit", [
                "Devant س (lettre solaire), le l ne se prononce pas : la lettre suivante est doublée, as-sarīru.",
                "Devant ق (lettre lunaire), on entend le l : al-qamīṣu.",
                "Le l s'écrit toujours ; seule la prononciation change (vu en détail à la séance suivante)."],
               contraste={"ar": "الْقَمِيصُ", "fr": "la chemise"}),
        ]},
    ],
    "a_toi": {"id": "B-006.t1", "forme": "libre", "consigne": "À vous : comment dire que la maison est grande ?", "fr": "La maison est grande.",
              "modele": "الْبَيْتُ كَبِيرٌ.", "comp": "B006.phrase.nominale", "mode": "lettres", "img": "🏠",
              "indice": "Deux mots : « la maison » avec l'article, puis « grand » sans article.",
              "rappel": "الْمُبْتَدَأُ défini (avec الْـ), puis الْخَبَرُ indéfini (-un), sans verbe « être ».",
              "correction": "الْبَيْتُ كَبِيرٌ. : الْبَيْتُ est le sujet défini ; كَبِيرٌ, sans article, est l'information. بَيْتٌ est masculin : كَبِيرٌ au masculin.",
              "inedite": {"id": "B-006.t2", "forme": "libre", "consigne": "Phrase nouvelle : dites que le stylo est cassé.", "fr": "Le stylo est cassé.",
                          "modele": "الْقَلَمُ مَكْسُورٌ.", "comp": "B006.phrase.nominale", "mode": "lettres", "transfert": True,
                          "correction": "الْقَلَمُ مَكْسُورٌ. : sujet défini, puis l'information sans article."}},
    "aides": [
        {"partie": 1, "notion": "L'article الْـ",
         "simple": "الْـ veut dire « le » ou « la ». On le colle au nom. Le nom perd alors son -un.",
         "exemple": {"ar": "الْمِفْتَاحُ", "fr": "la clé", "explication": "مِفْتَاحٌ → الْمِفْتَاحُ : l'article arrive, -un devient -u."},
         "compare": "Le français met « le » à part ; l'arabe colle الْـ au nom.",
         "erreur": "Confusion fréquente : garder le tanwine après l'article (الْكِتَابٌ). Un nom défini perd -un.",
         "prerequis": {"texte": "La fin -un d'un nom indéfini.", "seance": "B-001"}},
        {"partie": 2, "notion": "La phrase nominale",
         "simple": "Une phrase arabe peut n'avoir que deux mots : ce dont on parle (défini), puis ce qu'on en dit (indéfini).",
         "exemple": {"ar": "الْمَاءُ بَارِدٌ.", "fr": "L'eau est froide.", "explication": "الْمَاءُ défini, بَارِدٌ indéfini : une phrase, sans verbe."},
         "compare": "هَٰذَا كِتَابٌ. (séance 16) a la même construction : un mot défini, puis un nom indéfini.",
         "erreur": "Confusion fréquente : mettre l'article sur les deux mots. الْبَيْتُ الْكَبِيرُ = « la grande maison », pas une phrase.",
         "prerequis": {"texte": "هَٰذَا + nom : une phrase sans verbe « être ».", "seance": "B-001"}},
        {"partie": 3, "notion": "وَ « et »",
         "simple": "وَ veut dire « et ». Il se colle au mot qui suit.",
         "exemple": {"ar": "الْقَلَمُ جَدِيدٌ وَالْكِتَابُ قَدِيمٌ.", "fr": "Le stylo est neuf et le livre est ancien.", "explication": "وَ se colle à الْكِتَابُ : on lit wa-l-kitābu."},
         "compare": "En français, « et » est un mot séparé ; en arabe, وَ s'écrit attaché.",
         "erreur": "Confusion fréquente : lire wa-al-. Devant l'article, le a de الْـ ne se prononce pas : wa-l-.",
         "prerequis": {"texte": "L'article الْـ (partie 1 de cette séance)."}},
    ],
}

# Schéma incomplet à reconstruire avant la synthèse (5I), pour les fiches d'album déjà écrites.
SCHEMAS = {
    "A-002": {"titre": "Les voyelles", "branches": [
        {"titre": "Brèves (un signe)", "items": ["ـَ a", "ـُ u", "ـِ i"]},
        {"titre": "Longues (une lettre en plus)", "items": ["ـَا ā", "ـُو ū", "ـِي ī"]},
        {"titre": "Avec soukoun", "items": ["بَيْ bay", "بَوْ baw"]}],
        "trous": [[0, 1], [1, 2], [2, 0]]},
    "B-001": {"titre": "Montrer et demander", "branches": [
        {"titre": "Montrer", "items": ["هَٰذَا + nom", "هَٰذَا قَلَمٌ."]},
        {"titre": "Demander", "items": ["مَا هَٰذَا؟"]},
        {"titre": "Fin du nom", "items": ["ـٌ -un", "« un, une »"]}],
        "trous": [[0, 0], [1, 0], [2, 0]]},
    "B-006": {"titre": "La phrase nominale", "branches": [
        {"titre": "الْمُبْتَدَأُ", "items": ["défini : الْـ", "الْكِتَابُ"]},
        {"titre": "الْخَبَرُ", "items": ["indéfini : -un", "جَدِيدٌ"]},
        {"titre": "Pas une phrase", "items": ["الْكِتَابُ الْجَدِيدُ", "« le livre neuf »"]}],
        "trous": [[0, 0], [1, 0], [2, 0]]},
}

if __name__ == "__main__":
    for sid, champs in P.items():
        chemin = os.path.join(SEANCES, sid + ".json")
        s = json.load(open(chemin, encoding="utf-8"))
        album = champs.get("album")
        for k, v in champs.items():
            s[k] = v  # les fiches d'album de P (A-001, A-004) sont écrites par ce script : remplacées en entier
        if sid in SCHEMAS:
            s["album"]["schema"] = SCHEMAS[sid]
        with open(chemin, "w", encoding="utf-8") as f:
            json.dump(s, f, ensure_ascii=False, indent=2)
            f.write("\n")
        print(sid, ":", ", ".join(champs))
