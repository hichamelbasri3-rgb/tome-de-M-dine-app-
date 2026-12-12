"""G3, lot 3 (12 décembre 2026) : format V4 pour A-012, A-013, A-014, A-015 (fin de l'alphabet). Contenu original ;
chaque mot arabe vient du relevé (contrôlé par scripts/build_contenu.py). Questions notées : mots entièrement lisibles
avec les lettres déjà apprises. Rejouable.
usage : python3 -I work/v4/g3_lot3.py && python3 -I scripts/build_contenu.py"""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from g3_outils import aide, appliquer, ex, qcm  # noqa: E402

L = {}

# ------------------------------------------------------------------ A-012 : ك ل, lettres lunaires et solaires
L["A-012"] = {
    "exemples_corriges": [
        {"notion": "ك et ل : deux grandes lettres montantes", "comp": "A012.lettres", "items": [
            ex("A-012", 1, "direct", "Quelle lettre commence كِتَابٌ « un livre » ?", "كِتَابٌ", "un livre", [
                "La première lettre est grande et montante, avec un petit signe à l'intérieur.",
                "C'est ك (kāf), un k ordinaire, plus en avant que ق.",
                "On lit kitābun : ك, ت, ا, ب."]),
            ex("A-012", 2, "variation", "Où est ل dans بَلَدٌ « un pays » ?", "بَلَدٌ", "un pays", [
                "De droite à gauche : ب, ل, د.",
                "ل est au milieu : une haute barre droite, attachée des deux côtés.",
                "On lit baladun."]),
            ex("A-012", 3, "contraste", "Comparez la fin de عَسَلٌ « du miel » et celle de دِيكٌ « un coq ».", "عَسَلٌ", "du miel", [
                "عَسَلٌ finit par ل : la barre descend sous la ligne en une courbe.",
                "دِيكٌ finit par ك : la grande lettre garde son petit signe intérieur.",
                "Piège fréquent : confondre ل avec ا au début d'un mot. ل s'attache à la lettre suivante ; ا jamais."],
               contraste=("دِيكٌ", "un coq")),
        ]},
        {"notion": "Lettres lunaires et solaires", "comp": "A012.signe", "items": [
            ex("A-012", 4, "direct", "Comment se lit الْكِتَابُ « le livre » ?", "الْكِتَابُ", "le livre", [
                "Après l'article vient ك, une lettre lunaire.",
                "Le lām porte un soukoun et se prononce : al-.",
                "On lit al-kitābu, sans chadda sur ك."]),
            ex("A-012", 5, "variation", "Comment se lit الدَّرْسُ « la leçon » ?", "الدَّرْسُ", "la leçon", [
                "Après l'article vient د, une lettre solaire.",
                "Le lām n'a pas de soukoun et ne se prononce pas ; د porte une chadda.",
                "On lit ad-darsu, le d doublé."]),
            ex("A-012", 6, "contraste", "Comparez الْبَابُ « la porte » et الدَّرْسُ « la leçon ».", "الْبَابُ", "la porte", [
                "الْبَابُ : soukoun sur le lām, pas de chadda après : al-bābu.",
                "الدَّرْسُ : pas de soukoun, une chadda sur د : ad-darsu.",
                "Piège fréquent : prononcer le lām partout. Regardez la lettre qui suit l'article : une chadda signale une lettre solaire."],
               contraste=("الدَّرْسُ", "la leçon")),
        ]},
    ],
    "a_toi": {"id": "A-012.t1", "forme": "qcm", "consigne": "À vous : comment se lit الْعَسَلُ « le miel » ?",
              "ar": "الْعَسَلُ", "choix": ["al-ʿasalu", "aʿ-ʿasalu", "a-ʿasalu"], "rep": 0, "comp": "A012.signe",
              "indice": "Regardez la lettre juste après l'article : porte-t-elle une chadda ?",
              "rappel": "Lettre lunaire : le lām se prononce (soukoun). Lettre solaire : le lām est muet, la lettre suivante porte une chadda.",
              "correction": "ع est lunaire : pas de chadda après l'article, le lām porte un soukoun. On lit al-ʿasalu.",
              "inedite": {"id": "A-012.t2", "forme": "ecrire", "consigne": "Nouveau mot, sans modèle : écrivez « un coq » en touchant les lettres.",
                          "fr": "un coq", "rep": "دِيكٌ", "comp": "A012.lettres",
                          "correction": "دِيكٌ : د, ي, ك. د ne s'attache pas à ي ; ك garde son petit signe intérieur à la fin."}},
    "aides": [
        aide(1, "ك et ل", "ك et ل sont deux grandes lettres montantes. ك porte un petit signe à l'intérieur ; ل descend sous la ligne à la fin du mot.",
             ("بَلَدٌ", "un pays", "ل au milieu : une haute barre attachée des deux côtés."),
             "ق (séance 11) est un k profond ; ك est un k ordinaire, plus en avant.",
             "Confusion fréquente : ل au début et ا. ل s'attache à la lettre suivante ; ا ne s'attache jamais.",
             "ف et ق (séance 11).", "A-011"),
        aide(2, "Lunaires et solaires", "Après l'article, regardez la lettre suivante. Sans chadda : le lām se prononce. Avec une chadda : le lām est muet.",
             ("الدَّرْسُ", "la leçon", "Chadda sur د : ad-darsu, le lām est muet."),
             "الْبَابُ (al-bābu) : lām prononcé ; الدَّرْسُ (ad-darsu) : lām muet.",
             "Confusion fréquente : vouloir apprendre la liste par cœur avant de lire. La chadda écrite suffit à décider.",
             "L'article الْ (séance 11) et la chadda (séance 5).", "A-011"),
    ],
    "album": {"titre": "Le livre et la leçon", "dessin": "maison",
              "ar": "الْكِتَابُ\nالدَّرْسُ", "fr": "le livre\nla leçon",
              "regle": "ك : petit signe intérieur\nل : descend sous la ligne à la fin\nPas de chadda après الْ : lām prononcé\nChadda après الْ : lām muet",
              "schema": {"titre": "Le lām de l'article", "branches": [
                  {"titre": "Lunaire : lām prononcé", "items": ["الْكِتَابُ", "al-kitābu"]},
                  {"titre": "Solaire : lām muet", "items": ["الدَّرْسُ", "ad-darsu"]},
                  {"titre": "Lettres de la séance", "items": ["ك", "ل"]}],
                  "trous": [[0, 1], [1, 1], [2, 0]]},
              "questions": [
                  qcm("Question globale : de quoi parlent ces deux mots ?", ["de l'étude", "d'un repas", "d'un voyage"],
                      "الْكِتَابُ (le livre) et الدَّرْسُ (la leçon) : on parle d'étude."),
                  qcm("Détail : dans lequel de ces mots le lām est-il muet ?", ["الدَّرْسُ", "الْكِتَابُ"], "الدَّرْسُ : chadda sur د, le lām ne se prononce pas."),
                  qcm("Réemploi : comment se lit الْكِتَابُ ?", ["al-kitābu", "ak-kitābu", "a-kitābu"], "ك est lunaire : soukoun sur le lām, al-kitābu.")]},
    "conseils": {
        "A012.lettres": "ك : petit signe intérieur ; ل : haute barre qui descend sous la ligne à la fin.",
        "A012.ecoute": "ك se dit plus en avant que ق, comme le k français (approximation).",
        "A012.signe": "Regardez la lettre après الْ : une chadda = lām muet ; un soukoun sur le lām = lām prononcé."},
    "glossaire": [("سَمَكٌ", "du poisson"), ("الْقَمَرُ", "la lune"), ("الْجَمَلُ", "le chameau"), ("الشَّمْسُ", "le soleil"), ("النَّوْمُ", "le sommeil"),
                  ("النَّجْمُ", "l'étoile"), ("السَّمَكُ", "le poisson"), ("الزَّهْرَةُ", "la fleur"), ("لَبَنٌ", "du lait"), ("بَلَدٌ", "un pays"),
                  ("عَسَلٌ", "du miel"), ("الْعَسَلُ", "le miel"), ("دِيكٌ", "un coq"), ("الدَّرْسُ", "la leçon"), ("الْكِتَابُ", "le livre"),
                  ("الْبَابُ", "la porte"), ("كِتَابٌ", "un livre"), ("كَلْبٌ", "un chien"), ("قَلَمٌ", "un stylo")],
    "items": {
        "A-012.e3.2": {"mots": ["ب", "ل", "د"], "fr": "baladun : un pays", "corrige": "بَلَدٌ : ب, ل, د. ل au milieu, attaché des deux côtés ; د ne s'attache pas."},
        "A-012.e4.1": {"audio": "الدَّرْسُ", "modele": "الدَّرْسُ", "fr": "indice : la leçon (lettre solaire)"},
        "A-012.q4": {"consigne": "Comment se lit الدَّرْسُ ?", "choix": ["ad-darsu", "al-darsu", "ad-darsun"], "rep": 0},
        "A-012.q8": {"audio": "عَسَلٌ", "rep": "عَسَلٌ", "fr": "indice : du miel"}},
    "corriges": {
        "A-012.q4": "ad-darsu : د est solaire (chadda), le lām est muet ; après l'article, pas de tanwine.",
        "A-012.q8": "عَسَلٌ : ع, س, ل. ل finit le mot en descendant sous la ligne."},
}

# ------------------------------------------------------------------ A-013 : م ن, le ā final ا ou ى
L["A-013"] = {
    "exemples_corriges": [
        {"notion": "م et ن", "comp": "A013.lettres", "items": [
            ex("A-013", 1, "direct", "Quelle lettre termine قَلَمٌ « un stylo » ?", "قَلَمٌ", "un stylo", [
                "La dernière lettre est une petite boucle avec une queue qui descend.",
                "C'est م (mīm), le son m.",
                "On lit qalamun : ق, ل, م."]),
            ex("A-013", 2, "variation", "Où est ن dans جُبْنٌ « du fromage » ?", "جُبْنٌ", "du fromage", [
                "De droite à gauche : ج, ب, ن.",
                "ن est à la fin : un corps arrondi, plus profond que ب, avec un point dessus.",
                "On lit donc jubnun, avec ن à la fin."]),
            ex("A-013", 3, "contraste", "Comparez le début de نَعَمْ « oui » et celui de بَلَدٌ « un pays ».", "نَعَمْ", "oui", [
                "Au début, ن et ب ont presque le même petit corps.",
                "ن a un point dessus ; ب a un point dessous.",
                "Piège fréquent : confondre ن et ب au début d'un mot. Regardez la place du point, pas la forme."],
               contraste=("بَلَدٌ", "un pays")),
        ]},
        {"notion": "Le son ā final : ا ou ى", "comp": "A013.signe", "items": [
            ex("A-013", 4, "direct", "Comment se lit la fin de عَلَى « sur » ?", "عَلَى", "sur", [
                "La dernière lettre ressemble à ي, mais sans ses deux points : c'est ى.",
                "Elle ne se lit pas y : elle allonge la fatha d'avant.",
                "On lit ʿalā, avec un a long."]),
            ex("A-013", 5, "variation", "Comment se lit la fin de مَتَى « quand ? » ?", "مَتَى", "quand ?", [
                "مَتَى finit par ى sans points.",
                "La fatha sur ت, allongée par ى, donne tā.",
                "On lit matā, avec un a long."]),
            ex("A-013", 6, "contraste", "Comparez la fin de مَتَى et celle de مَعِي « avec moi ».", "مَتَى", "quand ?", [
                "مَتَى finit par ى, sans points : ā long, matā.",
                "مَعِي finit par ي, avec deux points : ī long, maʿī.",
                "Piège fréquent : lire ى comme ي. Sans points, c'est un ā ; avec deux points, un ī ou un y."],
               contraste=("مَعِي", "avec moi")),
        ]},
    ],
    "a_toi": {"id": "A-013.t1", "forme": "ecrire", "consigne": "À vous : écrivez « du sel » en touchant les lettres, de droite à gauche.",
              "fr": "du sel", "rep": "مِلْحٌ", "comp": "A013.lettres",
              "indice": "Trois lettres ; la première est une petite boucle avec une queue.",
              "rappel": "م : petite boucle et queue ; ن : corps arrondi, un point dessus.",
              "correction": "مِلْحٌ : م, ل, ح. م au début, en petite boucle ; ح sans point à la fin.",
              "inedite": {"id": "A-013.t2", "forme": "qcm", "consigne": "Nouveau mot : comment se lit la fin de بَنَى « il a construit » ?",
                          "ar": "بَنَى", "choix": ["-nā", "-nī", "-n"], "rep": 0, "comp": "A013.signe",
                          "correction": "ى sans points allonge la fatha : banā."}},
    "aides": [
        aide(1, "م et ن", "م est une petite boucle ; à la fin, sa queue descend. ن a un corps arrondi avec un point dessus : au début, il ressemble à ب ; à la fin, il est plus profond.",
             ("جُبْنٌ", "du fromage", "ن à la fin : corps profond, un point dessus."),
             "ب : un point dessous ; ن : un point dessus. Au début du mot, seul le point les distingue.",
             "Confusion fréquente : ن et ت au milieu, qui ont tous deux des points dessus. Comptez : un pour ن, deux pour ت.",
             "ب ت ث : lire une lettre à ses points (séance 3).", "A-003"),
        aide(2, "Le ā final", "À la fin d'un mot, le son ā s'écrit ا ou ى. ى ressemble à ي sans ses deux points. Les deux se lisent ā.",
             ("عَلَى", "sur", "ى final, sans points : ʿalā."),
             "لَا finit par ا ; عَلَى finit par ى : même son ā.",
             "Confusion fréquente : ajouter les deux points à ى en écrivant. Sans points, c'est ā ; avec points, c'est ī.",
             "Les voyelles longues ا و ي (séance 2).", "A-002"),
    ],
    "album": {"titre": "La nuit", "dessin": "nuit",
              "ar": "النَّجْمُ\nالْقَمَرُ", "fr": "l'étoile\nla lune",
              "regle": "م : petite boucle, queue qui descend\nن : corps arrondi, un point dessus\nā final : ا ou ى",
              "schema": {"titre": "م, ن et le ā final", "branches": [
                  {"titre": "Petite boucle", "items": ["م", "قَلَمٌ"]},
                  {"titre": "Un point dessus", "items": ["ن", "النَّجْمُ"]},
                  {"titre": "ā final", "items": ["لَا", "عَلَى"]}],
                  "trous": [[0, 0], [1, 0], [2, 1]]},
              "questions": [
                  qcm("Question globale : quand voit-on ce qui est dessiné ?", ["la nuit", "le matin", "à midi"],
                      "النَّجْمُ (l'étoile) et الْقَمَرُ (la lune) : on les voit la nuit."),
                  qcm("Détail : que veut dire الْقَمَرُ ?", ["la lune", "l'étoile", "le soleil"], "الْقَمَرُ = la lune ; l'étoile se dit النَّجْمُ."),
                  qcm("Réemploi : par quelle lettre finit النَّجْمُ ?", ["م", "ن", "ج"], "Une petite boucle avec une queue : م, an-najmu.")]},
    "conseils": {
        "A013.lettres": "م : petite boucle ; ن : corps arrondi avec un point dessus (ب a le sien dessous).",
        "A013.ecoute": "m et n : pour m, les lèvres se ferment ; pour n, elles restent ouvertes.",
        "A013.signe": "Un ى final sans points se lit ā, comme ا ; avec deux points (ي), c'est ī."},
    "glossaire": [("إِلَى", "vers"), ("مَدِينَةٌ", "une ville"), ("يَوْمٌ", "un jour"), ("نَعَمْ", "oui"), ("نَجْمٌ", "une étoile"), ("قَلَمٌ", "un stylo"),
                  ("عَلَى", "sur"), ("مَتَى", "quand ?"), ("مِنْ", "de"), ("مَا", "quoi ?"), ("لَا", "non"), ("أَنَا", "moi"), ("جُبْنٌ", "du fromage"),
                  ("مِلْحٌ", "du sel"), ("مَعِي", "avec moi"), ("بَنَى", "il a construit"), ("بَلَدٌ", "un pays"), ("النَّجْمُ", "l'étoile"), ("الْقَمَرُ", "la lune")],
    "items": {
        "A-013.e1.1": {"choix": ["نَعَمْ", "مِنْ", "عَلَى"], "corrige": "نَعَمْ (oui) : n au début, m à la fin. مِنْ commence par m ; عَلَى par ʿ."},
        "A-013.e4.1": {"audio": "يَوْمٌ", "modele": "يَوْمٌ", "fr": "indice : un jour"},
        "A-013.q6": {"choix": ["عَلَى", "مَتَى", "نَعَمْ"], "corrige": "عَلَى (sur) commence par ʿ et finit par ā (ى). مَتَى commence par m ; نَعَمْ par n."}},
    "corriges": {},
}

# ------------------------------------------------------------------ A-014 : ه, la hamza
L["A-014"] = {
    "exemples_corriges": [
        {"notion": "ه : un souffle léger", "comp": "A014.lettres", "items": [
            ex("A-014", 1, "direct", "Quelle lettre commence هُنَا « ici » ?", "هُنَا", "ici", [
                "La première lettre a deux petites boucles l'une sur l'autre, attachée à la suivante.",
                "C'est ه (hāʾ) au début du mot : un souffle léger.",
                "On lit hunā, avec un a long à la fin."]),
            ex("A-014", 2, "variation", "Où est ه dans شَهْرٌ « un mois » ?", "شَهْرٌ", "un mois", [
                "De droite à gauche : ش, ه, ر.",
                "Au milieu, ه prend une autre forme, attachée des deux côtés.",
                "On lit shahrun : ه porte un soukoun."]),
            ex("A-014", 3, "contraste", "Comparez هُوَ « il » et حَالٌ « un état ».", "هُوَ", "il, lui", [
                "هُوَ commence par ه : un souffle léger, comme un h que l'on entend.",
                "حَالٌ commence par ح : un souffle forcé du fond de la gorge.",
                "Piège fréquent : ne pas faire entendre ه. C'est une vraie consonne, même à la fin d'un mot (wajhun)."],
               contraste=("حَالٌ", "un état")),
        ]},
        {"notion": "La hamza : un arrêt de la voix", "comp": "A014.signe", "items": [
            ex("A-014", 4, "direct", "Comment se lit أَنَا « moi » ?", "أَنَا", "moi", [
                "La première lettre est un alif qui porte une hamza ( أ ) et une fatha.",
                "La hamza est un petit arrêt de la voix avant le a.",
                "On lit ʾanā (ana dans une phrase)."]),
            ex("A-014", 5, "variation", "Comment se lit la fin de مَاءٌ « de l'eau » ?", "مَاءٌ", "de l'eau", [
                "Après le ā long vient une hamza seule, sur la ligne : ء.",
                "Elle porte le tanwine -un : un arrêt, puis -un.",
                "On lit donc māʾun : ā long, arrêt, -un."]),
            ex("A-014", 6, "contraste", "Comparez أَخٌ « un frère » et ابْنٌ « un fils ».", "أَخٌ", "un frère", [
                "أَخٌ : l'alif porte une hamza ; elle se prononce toujours : ʾakhun.",
                "ابْنٌ : l'alif n'a pas de hamza ; c'est une hamza de liaison, dite seulement en début de phrase.",
                "Piège fréquent : prononcer l'alif de liaison au milieu d'une phrase. La voix passe par-dessus."],
               contraste=("ابْنٌ", "un fils")),
        ]},
    ],
    "a_toi": {"id": "A-014.t1", "forme": "ecrire", "consigne": "À vous : écrivez « eux deux » en touchant les lettres, de droite à gauche.",
              "fr": "eux deux", "rep": "هُمَا", "comp": "A014.lettres",
              "indice": "Trois lettres ; la première est un souffle léger.",
              "rappel": "ه : souffle léger ; ح : souffle forcé du fond de la gorge.",
              "correction": "هُمَا : ه, م, ا. ه au début, en deux petites boucles ; le ā final s'écrit avec ا.",
              "inedite": {"id": "A-014.t2", "forme": "qcm", "consigne": "Nouveau mot : dans جَاءَ « il est venu », comment la hamza est-elle écrite ?",
                          "ar": "جَاءَ", "choix": ["seule, sur la ligne", "sur un alif", "sur un wāw"], "rep": 0, "comp": "A014.signe",
                          "correction": "Après le ā long, la hamza est seule, sur la ligne : jāʾa."}},
    "aides": [
        aide(1, "ه", "ه est un souffle léger que l'on entend. Sa forme change beaucoup : deux petites boucles au début, une autre forme au milieu, une boucle à la fin.",
             ("شَهْرٌ", "un mois", "ه au milieu, avec un soukoun : shah-run."),
             "ح (séance 4) : souffle forcé du fond de la gorge ; ه : souffle léger, comme pour embuer une vitre.",
             "Confusion fréquente : ne pas prononcer ه en fin de mot. Faites entendre le souffle : wajhun.",
             "La lettre ح (séance 4).", "A-004"),
        aide(2, "La hamza", "La hamza ( ء ) est un petit arrêt de la voix. Elle s'écrit seule ou sur un support : أ, إ, ؤ, ئ.",
             ("مَاءٌ", "de l'eau", "Hamza seule après le ā long : māʾun."),
             "ع (séance 10) serre la gorge ; ء ne fait qu'arrêter la voix un instant.",
             "Confusion fréquente : prendre le support pour la lettre. Dans أ, on lit la hamza ; l'alif ne fait que la porter.",
             "La lettre ع (séance 10).", "A-010"),
        aide(3, "La hamza de liaison", "Au début de quelques mots (اسْمٌ, ابْنٌ) et de l'article, l'alif n'a pas de hamza. On ne le prononce qu'en début de phrase.",
             ("ابْنٌ", "un fils", "Pas de hamza sur l'alif : ibnun en début de phrase."),
             "أَخٌ : hamza écrite, toujours prononcée. ابْنٌ : pas de hamza, prononcée seulement en début de phrase.",
             "Confusion fréquente : écrire une hamza sur l'alif de liaison. اسْمٌ s'écrit sans hamza.",
             "L'article الْ (séance 11).", "A-011"),
    ],
    "album": {"titre": "Ici, de l'eau", "dessin": "the",
              "ar": "هُنَا مَاءٌ\nهُنَا شَايٌ", "fr": "ici, de l'eau\nici, du thé",
              "regle": "ه : souffle léger\nء : arrêt de la voix, seule ou sur أ إ ؤ ئ\nاسْمٌ, ابْنٌ : hamza de liaison",
              "schema": {"titre": "ه et ء", "branches": [
                  {"titre": "Souffle léger", "items": ["ه", "هُنَا"]},
                  {"titre": "Hamza seule", "items": ["ء", "مَاءٌ"]},
                  {"titre": "Hamza sur un support", "items": ["أ", "إ", "ؤ", "ئ"]}],
                  "trous": [[0, 0], [1, 0], [2, 0]]},
              "questions": [
                  qcm("Question globale : qu'y a-t-il ici ?", ["deux boissons", "deux livres", "deux portes"],
                      "مَاءٌ (de l'eau) et شَايٌ (du thé) : deux boissons."),
                  qcm("Détail : que veut dire هُنَا ?", ["ici", "moi", "il"], "هُنَا = ici, hunā."),
                  qcm("Réemploi : comment la hamza de مَاءٌ est-elle écrite ?", ["seule, sur la ligne", "sur un alif", "sur un yāʾ"],
                      "Après le ā long, la hamza est seule : māʾun.")]},
    "conseils": {
        "A014.lettres": "ه : reconnaissez ses formes (deux boucles au début, une boucle à la fin) ; ne la confondez pas avec ح.",
        "A014.ecoute": "ه est un souffle léger ; ح un souffle serré du fond de la gorge (approximation).",
        "A014.signe": "Une hamza écrite se prononce toujours ; un alif sans hamza au début (اسْمٌ, ابْنٌ, الْ) ne se dit qu'en début de phrase."},
    "glossaire": [("قَهْوَةٌ", "du café"), ("طَائِرَةٌ", "un avion"), ("هُوَ", "il, lui"), ("وَجْهٌ", "un visage"), ("أَخٌ", "un frère"), ("إِمَامٌ", "un imam"),
                  ("مُؤَذِّنٌ", "un muezzin"), ("مَاءٌ", "de l'eau"), ("اسْمٌ", "un nom"), ("ابْنٌ", "un fils"), ("أُخْتٌ", "une sœur"), ("شَهْرٌ", "un mois"),
                  ("هُنَا", "ici"), ("جَاءَ", "il est venu"), ("أَنَا", "moi"), ("حَالٌ", "un état"), ("هُمَا", "eux deux"), ("شَايٌ", "du thé")],
    "items": {
        "A-014.e4.1": {"audio": "هُنَا", "modele": "هُنَا", "fr": "indice : ici"},
        "A-014.q6": {"consigne": "Que veut dire هُوَ ?", "choix": ["il, lui", "ici", "moi"], "rep": 0}},
    "corriges": {"A-014.q6": "هُوَ = il, lui ; « ici » se dit هُنَا, « moi » أَنَا."},
}

# ------------------------------------------------------------------ A-015 : و ي consonnes, ة, bilan
L["A-015"] = {
    "exemples_corriges": [
        {"notion": "و et ي : voyelles longues ou consonnes", "comp": "A015.signe", "items": [
            ex("A-015", 1, "direct", "Comment se lit يَوْمٌ « un jour » ?", "يَوْمٌ", "un jour", [
                "ي porte une fatha : c'est une consonne, ya.",
                "و porte un soukoun après une fatha : diphtongue aw.",
                "On lit donc yawmun, en deux syllabes."]),
            ex("A-015", 2, "variation", "Comment se lit وَلَدٌ « un garçon » ?", "وَلَدٌ", "un garçon", [
                "و porte une fatha : consonne w, wa.",
                "Puis لَ (la) et دٌ (dun).",
                "On lit waladun, trois syllabes."]),
            ex("A-015", 3, "contraste", "Comparez نُورٌ « une lumière » et يَوْمٌ.", "نُورٌ", "une lumière", [
                "Dans نُورٌ, و n'a aucun signe et suit une damma : voyelle longue ū, nūrun.",
                "Dans يَوْمٌ, و porte un soukoun après une fatha : diphtongue aw, yawmun.",
                "Piège fréquent : lire toujours ū quand on voit و. Regardez le signe sur و et la voyelle d'avant."],
               contraste=("يَوْمٌ", "un jour")),
        ]},
        {"notion": "ة : le tāʾ noué", "comp": "A015.lettres", "items": [
            ex("A-015", 4, "direct", "Quelle lettre termine سَاعَةٌ « une heure » ?", "سَاعَةٌ", "une heure, une montre", [
                "La dernière lettre a la forme d'un ه final, avec deux points dessus.",
                "C'est ة, le tāʾ marbūṭa.",
                "Il se lit t : sāʿatun ; à la pause, on entend un léger h."]),
            ex("A-015", 5, "variation", "Où est le tāʾ marbūṭa dans مَدِينَةٌ « une ville » ?", "مَدِينَةٌ", "une ville", [
                "De droite à gauche : م, د, ي, ن, ة.",
                "ة est à la fin, attaché à ن, avec deux points dessus.",
                "On lit madīnatun."]),
            ex("A-015", 6, "contraste", "Comparez la fin de بِنْتٌ « une fille » et celle de مَدِينَةٌ.", "بِنْتٌ", "une fille", [
                "بِنْتٌ finit par ت ouvert, le corps horizontal de ب ت ث.",
                "مَدِينَةٌ finit par ة noué, le corps arrondi de ه avec deux points.",
                "Piège fréquent : écrire ه au lieu de ة. Sans les deux points, ce n'est plus le même mot."],
               contraste=("مَدِينَةٌ", "une ville")),
        ]},
    ],
    "a_toi": {"id": "A-015.t1", "forme": "ecrire", "consigne": "À vous : écrivez « une année » en touchant les lettres, de droite à gauche.",
              "fr": "une année", "rep": "سَنَةٌ", "comp": "A015.lettres",
              "indice": "Trois lettres ; la dernière est le t noué.",
              "rappel": "ة : la forme finale de ه, avec deux points ; il se lit t.",
              "correction": "سَنَةٌ : س, ن, ة. Le mot finit par ة, avec deux points : sanatun.",
              "inedite": {"id": "A-015.t2", "forme": "qcm", "consigne": "Nouveau mot : comment se lit زَوْجٌ « un époux » ?",
                          "ar": "زَوْجٌ", "choix": ["zawjun", "zūjun", "zajun"], "rep": 0, "comp": "A015.signe",
                          "correction": "و porte un soukoun après une fatha : diphtongue aw, zawjun."}},
    "aides": [
        aide(1, "و et ي consonnes", "Avec une voyelle sur elles, و et ي sont des consonnes : w et y. Avec un soukoun après une fatha, elles donnent aw et ay.",
             ("يَوْمٌ", "un jour", "ي consonne au début, aw au milieu : yawmun."),
             "نُورٌ : و sans signe après une damma = ū. يَوْمٌ : و avec soukoun après une fatha = aw.",
             "Confusion fréquente : lire يَوْمٌ « yūmun ». Le soukoun sur و après une fatha donne aw.",
             "Les voyelles longues (séance 2) et le soukoun (séance 3).", "A-003"),
        aide(2, "Le tāʾ marbūṭa", "ة est un ه final avec deux points. Il se lit t, et un léger h à la pause.",
             ("سَاعَةٌ", "une heure", "ة final : sāʿatun."),
             "ه : sans points ; ة : deux points ; ت : corps horizontal, deux points.",
             "Confusion fréquente : ة et ه. Comptez les points : deux pour ة, aucun pour ه.",
             "La lettre ه (séance 14).", "A-014"),
        aide(3, "Bilan de l'alphabet", "Regroupez les lettres qui ont le même corps : seuls les points les distinguent.",
             ("ثَوْبٌ", "un vêtement", "Corps horizontal, trois points dessus : ث ; un point dessous : ب."),
             "ب ت ث, ج ح خ, د ذ, ر ز, س ش, ص ض, ط ظ, ع غ : huit familles, un même corps pour chacune.",
             "Confusion fréquente : regarder la forme sans compter les points. Comptez-les, et regardez s'ils sont dessus ou dessous.",
             "Toutes les séances de l'alphabet (1 à 14).", "A-014"),
    ],
    "album": {"titre": "Une ville", "dessin": "ville",
              "ar": "مَدِينَةٌ\nسَاعَةٌ\n\nيَوْمٌ جَدِيدٌ", "fr": "une ville\nune horloge\n\nun jour nouveau",
              "regle": "و, ي + voyelle : consonnes w, y\nو, ي + soukoun après fatha : aw, ay\nة : ه final avec deux points, se lit t",
              "schema": {"titre": "Fin de l'alphabet", "branches": [
                  {"titre": "Diphtongue aw", "items": ["يَوْمٌ", "yawmun"]},
                  {"titre": "t noué", "items": ["ة", "سَاعَةٌ"]},
                  {"titre": "Même corps", "items": ["ب ت ث", "ج ح خ", "ص ض"]}],
                  "trous": [[0, 0], [1, 0], [2, 0]]},
              "questions": [
                  qcm("Question globale : que voit-on ?", ["une ville", "une chambre", "un marché"], "مَدِينَةٌ = une ville, avec son horloge."),
                  qcm("Détail : par quelle lettre finit سَاعَةٌ ?", ["ة", "ه", "ت"], "ة : la forme finale de ه, avec deux points."),
                  qcm("Réemploi : dans يَوْمٌ, la lettre ي est…", ["une consonne : y", "une voyelle longue : ī"], "ي porte une fatha : c'est la consonne y.")]},
    "conseils": {
        "A015.lettres": "ة : la forme finale de ه, avec deux points ; ne la confondez ni avec ه (sans points) ni avec ت (corps horizontal).",
        "A015.ecoute": "Pour les sons proches (ط / ت, غ / خ, ص / س, ح / ه), écoutez la voyelle voisine et le fond de la gorge (approximations).",
        "A015.signe": "Sur و ou ي : une voyelle = consonne ; un soukoun après une fatha = aw, ay ; aucun signe après la voyelle de même son = voyelle longue."},
    "glossaire": [("سَاعَةٌ", "une montre, une horloge, une heure"), ("مَدِينَةٌ", "une ville"), ("يَوْمٌ", "un jour"), ("جَدِيدٌ", "neuf, nouveau"),
                  ("سَنَةٌ", "une année"), ("زَوْجٌ", "un époux"), ("نُورٌ", "une lumière"), ("بِنْتٌ", "une fille"), ("وَلَدٌ", "un garçon"),
                  ("ثَوْبٌ", "un vêtement")],
    "items": {},
    "corriges": {},
}

# Corrections : pourquoi c'est juste, et comment réussir une question semblable.
C = {
    "A-012.e1.2": "ك est lunaire : devant elle, le lām de l'article se prononce (al-k…). س et ر sont solaires : elles prennent la chadda. Pour trouver, dites al- devant la lettre.",
    "A-012.e1.4": "Au début, lām s'écrit لـ : la haste monte et le trait part vers la gauche pour s'attacher. ـل est la forme de la fin, qui descend sous la ligne.",
    "A-012.e2.1": "كِتَابٌ commence par ك, le k ordinaire, dit à l'avant de la bouche. ق se dit plus au fond. Écoutez où naît le son.",
    "A-012.e2.2": "قَلَمٌ commence par ق, un k dit très au fond de la bouche. ك se dit plus en avant. Comparez kalbun et qalamun.",
    "A-012.e3.1": "كَلْبٌ : ك, ل, ب, de droite à gauche. Suivez les sons k-l-b ; le soukoun sur ل montre qu'aucune voyelle ne suit.",
    "A-012.q1": "ك (kāf) est le k ordinaire. ق (qāf), le k profond, porte deux points dessus. Regardez les points : ك n'en a pas.",
    "A-012.q6": "كَلْبٌ veut dire un chien. Lisez chaque lettre, k-l-b : « un livre » commencerait par k-t, « du lait » par l.",
    "A-012.q7": "كَلْبٌ s'écrit ك, ل, ب. Touchez une lettre par son entendu : k, l, b ; la fin -un est le tanwine, pas une lettre.",
    "A-013.e0.1": "ن (nūn) a un point dessus. م (mīm) n'a aucun point : c'est une petite boucle. Cherchez d'abord le point.",
    "A-013.e0.2": "قَلَمٌ finit par م : la boucle de mīm, avec sa queue qui descend. Un ن final serait un corps arrondi avec un point.",
    "A-013.e1.2": "On entend matā : m, t, puis un ā long. مَا n'a pas de t ; مِنْ finit par n. Comptez les sons entendus.",
    "A-013.e3.1": "نَجْمٌ : ن, ج, م, de droite à gauche. Suivez les sons n-j-m ; le tanwine -un n'est pas une lettre à toucher.",
    "A-013.e3.2": "نَعَمْ : ن, ع, م. Suivez les sons n-ʿ-m ; le ʿ du milieu est ع, le son serré du fond de la gorge.",
    "A-013.q1": "م (mīm) se lit m : une petite boucle sans point. ن porte un point dessus (n) ; ق en porte deux (q).",
    "A-013.q3": "نَجْمٌ veut dire une étoile. Lisez les lettres n-j-m : « une ville » et « oui » s'écrivent avec d'autres lettres.",
    "A-013.q4": "Oui : مَتَى finit par ى, l'alif maqṣūra, la forme de ي sans ses deux points, qui se lit ā. Regardez la fin : aucun point dessous.",
    "A-013.q7": "نَجْمٌ s'écrit ن, ج, م. Un son, une lettre : n, j, m ; la fin -un est le tanwine, posé sur م.",
    "A-013.q8": "نَعَمْ s'écrit ن, ع, م. Le son serré du milieu est ع, pas un simple arrêt ء. Le soukoun sur م marque la fin sans voyelle.",
    "A-014.e0.1": "هُوَ commence par ه, un h léger, un simple souffle. ح est un h serré, dit au fond de la gorge. Écoutez si le son est doux ou frotté.",
    "A-014.e2.1": "À la fin, hā' attachée s'écrit ـه : une petite boucle au bout du trait. هـ est la forme du début, ـهـ celle du milieu.",
    "A-014.e3.1": "شَهْرٌ : ش, ه, ر. Suivez les sons sh-h-r ; ه porte le soukoun : on souffle h sans voyelle.",
    "A-014.e3.2": "وَجْهٌ : و, ج, ه. Suivez les sons w-j-h ; le h final est léger, c'est donc ه et non ح.",
    "A-014.q1": "ه (hā') est le h léger. ح est un h serré, sans point ; خ a un point dessus (kh). Regardez la forme : ه est une boucle.",
    "A-014.q5": "مَاءٌ veut dire de l'eau : m, ā long, puis une hamza. Lisez chaque lettre : « un visage » commence par w, « du café » par q.",
    "A-014.q7": "شَهْرٌ s'écrit ش, ه, ر. Le h du milieu est léger : c'est ه. Les trois points de ش donnent le son sh.",
    "A-014.q8": "وَجْهٌ s'écrit و, ج, ه. Le mot finit par un h léger, ه ; le tanwine -un est posé sur lui, ce n'est pas une lettre.",
    "A-015.e0.3": "Non : بِنْتٌ finit par ت, un t ouvert avec deux points. Le tā' marbūṭa ة est une boucle fermée. Regardez si la lettre est fermée.",
    "A-015.e1.3": "ط est emphatique : un t épais, dit avec la langue relevée. ت et ث ne le sont pas. Les emphatiques sont ص, ض, ط, ظ.",
    "A-015.e2.2": "ص, ض, ط, ظ ont un corps large : ce sont les sons épais. ق a deux points dessus ; ه est une boucle. Associez chaque forme à son son.",
    "A-015.e3.1": "طَبِيبٌ commence par ط, un t épais : la voyelle qui suit sonne plus grave. ت donne un t léger. Écoutez le timbre de la voyelle.",
    "A-015.e3.2": "غُرْفَةٌ commence par غ, un r grasseyé au fond de la gorge, avec la voix. خ est un souffle rauque sans voix. Écoutez si la gorge vibre.",
    "A-015.e3.3": "حَقِيبَةٌ commence par ح, un h serré. ه est un h léger, خ un souffle rauque (kh). Écoutez le frottement dans la gorge.",
    "A-015.e3.4": "صَدِيقٌ commence par ص, un s épais : la voyelle a sonne plus grave. س donne un s léger. Écoutez le timbre de la voyelle.",
    "A-015.e4.1": "يَوْمٌ : ي, و, م. Suivez les sons y-aw-m ; و avec soukoun après une fatha donne la diphtongue aw.",
    "A-015.e4.2": "شَجَرَةٌ : ش, ج, ر, ة. Suivez les sons sh-j-r ; le mot finit par ة, une boucle fermée, et non par un ت ouvert.",
    "A-015.q2": "ج (jīm) se lit dj : un point au milieu du corps. خ a son point dessus (kh) ; ح n'a pas de point. Repérez la place du point.",
    "A-015.q3": "ض (ḍād) est le d épais : corps large avec un point. د est un d léger, ذ un dh léger. Les sons épais ont un corps large.",
    "A-015.q4": "ق (qāf) est le k profond : deux points dessus, la fin descend sous la ligne. ك est le k ordinaire, sans point.",
    "A-015.q5": "عَيْنٌ commence par ع, un son serré du fond de la gorge. ء n'est qu'un arrêt bref de la voix. Écoutez s'il y a un frottement.",
    "A-015.q6": "Oui : سَاعَةٌ finit par ة, une boucle fermée avec deux points. Avec le tanwine, on lit sāʿatun ; à la pause, sāʿah.",
    "A-015.q9": "ـٌ (deux dammas) se lit -un. ـً se lit -an, ـٍ se lit -in. Regardez la forme : deux petits و au-dessus de la lettre.",
    "A-015.q10": "و allonge le son u (ū), après une damma. ي allonge i, ا allonge a. Associez chaque lettre longue à sa voyelle brève.",
    "A-015.q11": "يَوْمٌ s'écrit ي, و, م. On entend y, puis aw, puis m : le و du milieu porte un soukoun. Le tanwine -un n'est pas une lettre.",
    "A-015.q12": "شَجَرَةٌ s'écrit ش, ج, ر, ة. Le mot finit par ة (tā' marbūṭa), pas par ت : c'est la marque d'un nom féminin.",
}
for iid, txt in C.items():
    L[iid.split(".")[0]]["corriges"][iid] = txt

for sid, d in L.items():
    appliquer(sid, d)
print("G3 lot 3 :", ", ".join(L))
