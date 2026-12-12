"""G3, lot 2 (12 décembre 2026) : format V4 pour A-008, A-009, A-010, A-011. Contenu original ; chaque mot arabe vient
du relevé (contrôlé par scripts/build_contenu.py). Questions notées : mots entièrement lisibles avec les lettres déjà
apprises (l'article الْ compte comme un signe dès A-011). Rejouable.
usage : python3 -I work/v4/g3_lot2.py && python3 -I scripts/build_contenu.py"""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from g3_outils import aide, appliquer, ex, qcm  # noqa: E402

L = {}

# ------------------------------------------------------------------ A-008 : ص ض
L["A-008"] = {
    "exemples_corriges": [
        {"notion": "ص et ض : une boucle, une dent, un point", "comp": "A008.lettres", "items": [
            ex("A-008", 1, "direct", "Quelle lettre commence صَوْتٌ « une voix » ?", "صَوْتٌ", "une voix, un son", [
                "La première lettre a une boucle allongée, suivie d'une petite dent.",
                "Elle n'a pas de point : c'est ص (ṣād), un s épais.",
                "و ne s'attache pas à ت : le mot fait deux groupes, صَوْ · تٌ."]),
            ex("A-008", 2, "variation", "Où est ض dans بَيْضٌ « des œufs » ?", "بَيْضٌ", "des œufs", [
                "De droite à gauche : ب, ي, ض.",
                "La dernière lettre a la boucle et la dent, avec un point dessus : ض (ḍād).",
                "ي porte un soukoun : on lit bayḍun."]),
            ex("A-008", 3, "contraste", "Comparez la dernière lettre de رَخِيصٌ « bon marché » et celle de بَيْضٌ.", "رَخِيصٌ", "bon marché", [
                "رَخِيصٌ finit par la boucle sans point : ص, un s épais.",
                "بَيْضٌ finit par la même boucle avec un point : ض, un d épais.",
                "Piège fréquent : chercher le point sous la lettre. Pour ض, il est toujours au-dessus de la boucle."],
               contraste=("بَيْضٌ", "des œufs")),
        ]},
        {"notion": "Léger ou épais : س / ص, د / ض", "comp": "A008.ecoute", "items": [
            ex("A-008", 4, "direct", "Quel s entend-on au début de صَبْرٌ « la patience » ?", "صَبْرٌ", "la patience", [
                "La première lettre est ص : un s épais.",
                "L'arrière de la langue se relève et recule ; le a qui suit sonne plus sombre.",
                "On lit ṣabrun, avec un s plein."]),
            ex("A-008", 5, "variation", "Quel d entend-on à la fin de بَيْضٌ ?", "بَيْضٌ", "des œufs", [
                "La dernière lettre est ض : un d épais.",
                "La langue touche derrière les dents, l'arrière de la langue relevé.",
                "On lit bayḍun, avec un d plein et grave."]),
            ex("A-008", 6, "contraste", "Comparez صَارَ « il est devenu » et سَارَ « il a marché ».", "صَارَ", "il est devenu", [
                "صَارَ commence par ص : s épais, le ā sonne grave.",
                "سَارَ commence par س : s léger, le ā sonne clair.",
                "Piège fréquent : croire la différence sans importance. Les deux mots n'ont pas le même sens (indication approchée, à relire par un arabophone)."],
               contraste=("سَارَ", "il a marché")),
        ]},
    ],
    "a_toi": {"id": "A-008.t1", "forme": "ecrire", "consigne": "À vous : écrivez « des images » en touchant les lettres, de droite à gauche.",
              "fr": "des images", "rep": "صُوَرٌ", "comp": "A008.lettres",
              "indice": "Trois lettres ; la première est un s épais.",
              "rappel": "ص : une boucle et une dent, sans point ; ض : le même corps, un point dessus.",
              "correction": "صُوَرٌ : ص, و, ر. ص n'a pas de point ; و et ر ne s'attachent pas à la lettre suivante.",
              "inedite": {"id": "A-008.t2", "forme": "qcm", "consigne": "Nouveau mot : quelle lettre commence صَيْدٌ « la chasse » ?",
                          "ar": "صَيْدٌ", "choix": ["ص", "ض", "س"], "rep": 0, "comp": "A008.lettres",
                          "correction": "La boucle et la dent, sans point : ص. On lit ṣaydun."}},
    "aides": [
        aide(1, "ص et ض", "ص et ض ont le même corps : une boucle allongée, puis une petite dent. ص n'a pas de point ; ض a un point dessus.",
             ("صَوْتٌ", "une voix", "Boucle sans point au début : ص."),
             "س a trois dents sans boucle ; ص a une boucle et une seule petite dent.",
             "Confusion fréquente : ص et س, qui se lisent tous deux s. Cherchez la boucle : elle signale ص.",
             "س et ش (séance 7).", "A-007"),
        aide(2, "Léger ou épais", "Une lettre emphatique se dit l'arrière de la langue relevé et reculé : le son devient plein et grave, et les voyelles voisines s'assombrissent.",
             ("صَبْرٌ", "la patience", "s épais au début : ṣabrun."),
             "س / ص : s léger, s épais. د / ض : d léger, d épais.",
             "Confusion fréquente : dire ص comme س. Gardez l'arrière de la langue relevé pendant toute la syllabe.",
             "د (séance 5) et س (séance 7).", "A-007"),
    ],
    "album": {"titre": "À l'étal", "dessin": "etal",
              "ar": "بَيْضٌ رَخِيصٌ\nثَوْبٌ رَخِيصٌ", "fr": "des œufs bon marché\nun vêtement bon marché",
              "regle": "ص : boucle et dent, pas de point\nض : même corps, un point dessus\nص et ض : son épais, voyelles plus graves",
              "schema": {"titre": "ص et ض", "branches": [
                  {"titre": "Sans point", "items": ["ص", "رَخِيصٌ"]},
                  {"titre": "Un point dessus", "items": ["ض", "بَيْضٌ"]},
                  {"titre": "Léger / épais", "items": ["س / ص", "د / ض"]}],
                  "trous": [[0, 0], [1, 0], [2, 1]]},
              "questions": [
                  qcm("Question globale : où peut-on lire ces phrases ?", ["au marché", "à l'école", "dans une chambre"],
                      "رَخِيصٌ = bon marché : on parle de prix, comme au marché."),
                  qcm("Détail : que dit-on des œufs ?", ["ils sont bon marché", "ils sont chers", "ils sont neufs"], "بَيْضٌ رَخِيصٌ : des œufs bon marché."),
                  qcm("Réemploi : quelle lettre finit بَيْضٌ ?", ["ض", "ص", "د"], "La boucle avec un point dessus : ض, un d épais.")]},
    "conseils": {
        "A008.lettres": "ص et ض : cherchez la boucle suivie d'une petite dent, puis le point (aucun : ص ; un dessus : ض).",
        "A008.ecoute": "Écoutez la voyelle voisine : après ص ou ض, elle sonne plus sombre qu'après س ou د (approximation)."},
    "glossaire": [("صَدِيقٌ", "un ami"), ("قَمِيصٌ", "une chemise"), ("مَرِيضٌ", "malade"), ("بَيْضَةٌ", "un œuf"), ("الْفَصْلُ", "la classe"),
                  ("الْفَضْلُ", "le mérite"), ("سُوقٌ", "un marché"), ("وَلَدٌ", "un garçon"), ("صَوْتٌ", "une voix, un son"), ("بَيْضٌ", "des œufs"),
                  ("رَخِيصٌ", "bon marché"), ("صَبْرٌ", "la patience"), ("صَارَ", "il est devenu"), ("سَارَ", "il a marché"), ("صُوَرٌ", "des images"),
                  ("صَيْدٌ", "la chasse"), ("ضِرْسٌ", "une molaire"), ("صَدْرٌ", "la poitrine"), ("ثَوْبٌ", "un vêtement")],
    "items": {
        "A-008.e3.1": {"mots": ["ص", "و", "ت"], "fr": "ṣawtun : une voix", "corrige": "صَوْتٌ : ص, و, ت. Le s épais au début ; و ne s'attache pas à ت."},
        "A-008.e3.2": {"mots": ["ض", "ر", "س"], "fr": "ḍirsun : une molaire", "corrige": "ضِرْسٌ : ض, ر, س. Le d épais au début, avec un point ; ر ne s'attache pas à س."},
        "A-008.e4.1": {"audio": "صَبْرٌ", "modele": "صَبْرٌ", "fr": "indice : la patience"},
        "A-008.e4.2": {"audio": "رَخِيصٌ", "modele": "رَخِيصٌ", "fr": "indice : bon marché"},
        "A-008.e5.1": {"fr": "Lisez la paire : « il est devenu » — « il a marché ».", "modele": "صَارَ — سَارَ"},
        "A-008.q5": {"consigne": "Que veut dire رَخِيصٌ ?", "choix": ["bon marché", "malade", "une voix"], "rep": 0},
        "A-008.q6": {"consigne": "Que veut dire صَبْرٌ ?", "choix": ["la patience", "la poitrine", "la chasse"], "rep": 0},
        "A-008.q7": {"audio": "صَدْرٌ", "rep": "صَدْرٌ", "fr": "indice : la poitrine"},
        "A-008.q8": {"audio": "بَيْضٌ", "rep": "بَيْضٌ", "fr": "indice : des œufs"}},
    "corriges": {
        "A-008.e0.1": "صَدِيقٌ commence par un s épais : ص. Le a qui suit sonne plus grave qu'après س.",
        "A-008.e0.2": "سُوقٌ commence par un s léger : س. La voyelle reste claire.",
        "A-008.e0.3": "مَرِيضٌ finit par un d épais : ض, l'arrière de la langue relevé.",
        "A-008.e0.4": "وَلَدٌ finit par un d léger : د, la voyelle d'avant reste claire.",
        "A-008.e1.1": "الْفَصْلُ (la classe) a un s épais, ص ; الْفَضْلُ (le mérite) a un d épais, ض.",
        "A-008.e2.1": "ض porte un point au-dessus de la boucle ; ص n'en a pas.",
        "A-008.e2.2": "قَمِيصٌ finit par la boucle et la dent, sans point : ص.",
        "A-008.q1": "ص est le s épais ; س est le s léger ; ض est un d épais.",
        "A-008.q2": "ض est le d épais ; د est le d léger ; ذ se dit la langue entre les dents.",
        "A-008.q5": "رَخِيصٌ = bon marché ; « malade » se dit مَرِيضٌ, « une voix » صَوْتٌ.",
        "A-008.q6": "صَبْرٌ = la patience ; « la poitrine » se dit صَدْرٌ, « la chasse » صَيْدٌ.",
        "A-008.q7": "صَدْرٌ : ص, د, ر. Le s épais au début, puis د et ر, qui ne s'attachent pas.",
        "A-008.q8": "بَيْضٌ : ب, ي, ض. Le d épais à la fin, avec un point au-dessus de la boucle."},
}

# ------------------------------------------------------------------ A-009 : ط ظ
L["A-009"] = {
    "exemples_corriges": [
        {"notion": "ط et ظ : une haute barre droite", "comp": "A009.lettres", "items": [
            ex("A-009", 1, "direct", "Quelle lettre commence طَبِيبٌ « un médecin » ?", "طَبِيبٌ", "un médecin", [
                "La première lettre a une boucle posée sur la ligne et une haute barre droite.",
                "Elle n'a pas de point : c'est ط (ṭāʾ), un t épais.",
                "On lit ṭabībun : le i long s'écrit avec ي."]),
            ex("A-009", 2, "variation", "Où est ط dans وَسَطٌ « le milieu » ?", "وَسَطٌ", "le milieu", [
                "De droite à gauche : و, س, ط.",
                "ط est à la fin, attaché à س : la boucle et la haute barre.",
                "On lit wasaṭun."]),
            ex("A-009", 3, "contraste", "Comparez la première lettre de طَبِيبٌ et celle de ظَبْيٌ « une gazelle ».", "طَبِيبٌ", "un médecin", [
                "طَبِيبٌ commence par la haute barre sans point : ط.",
                "ظَبْيٌ commence par la même barre avec un point : ظ.",
                "Piège fréquent : confondre ظ avec ض, qui a aussi un point. ض a une boucle sans barre ; ظ a une haute barre."],
               contraste=("ظَبْيٌ", "une gazelle")),
        ]},
        {"notion": "Léger ou épais : ت / ط, ذ / ظ", "comp": "A009.ecoute", "items": [
            ex("A-009", 4, "direct", "Quel t entend-on à la fin de وَسَطٌ ?", "وَسَطٌ", "le milieu", [
                "La dernière lettre est ط : un t épais.",
                "L'arrière de la langue se relève ; le a d'avant sonne plus grave.",
                "On lit wasaṭun, avec un t plein."]),
            ex("A-009", 5, "variation", "Quel son entend-on au début de ظَبْيٌ ?", "ظَبْيٌ", "une gazelle", [
                "ظ : la langue entre les dents, comme pour ذ.",
                "Mais l'arrière de la langue se relève : le son est épais.",
                "On lit ẓabyun, avec un dh plein."]),
            ex("A-009", 6, "contraste", "Comparez سَطَرَ « il a écrit en lignes » et سَتَرَ « il a couvert ».", "سَطَرَ", "il a écrit en lignes", [
                "سَطَرَ : au milieu ط, t épais, voyelles graves.",
                "سَتَرَ : au milieu ت, t léger, voyelles claires.",
                "Piège fréquent : entendre un seul mot. Seul le t change, et le sens change avec lui (indication approchée, à relire par un arabophone)."],
               contraste=("سَتَرَ", "il a couvert")),
        ]},
    ],
    "a_toi": {"id": "A-009.t1", "forme": "ecrire", "consigne": "À vous : écrivez « une lettre (un message écrit) » en touchant les lettres, de droite à gauche.",
              "fr": "une lettre (un message écrit)", "rep": "خِطَابٌ", "comp": "A009.lettres",
              "indice": "Quatre lettres ; la deuxième a une haute barre, sans point.",
              "rappel": "ط : haute barre, pas de point ; ظ : même corps, un point dessus.",
              "correction": "خِطَابٌ : خ, ط, ا, ب. ط n'a pas de point ; ا ne s'attache pas à ب.",
              "inedite": {"id": "A-009.t2", "forme": "qcm", "consigne": "Nouveau mot : quelle lettre porte la chadda dans حَظٌّ « la chance » ?",
                          "ar": "حَظٌّ", "choix": ["ظ", "ح", "ط"], "rep": 0, "comp": "A009.lettres",
                          "correction": "La haute barre avec un point, et la chadda : ظ. On lit ḥaẓẓun."}},
    "aides": [
        aide(1, "ط et ظ", "ط et ظ ont une boucle posée sur la ligne et une haute barre droite. ط n'a pas de point ; ظ a un point dessus.",
             ("طَبِيبٌ", "un médecin", "Haute barre sans point au début : ط."),
             "ص et ض (séance 8) ont une boucle sans barre ; ط et ظ ont la boucle et une haute barre.",
             "Confusion fréquente : ض et ظ, qui ont toutes deux un point. Cherchez la haute barre : elle signale ظ.",
             "ص et ض, les premières emphatiques (séance 8).", "A-008"),
        aide(2, "Léger ou épais", "ت / ط : t léger, t épais. ذ / ظ : dh léger, dh épais, la langue entre les dents dans les deux cas.",
             ("سَطَرَ", "il a écrit en lignes", "t épais au milieu : saṭara."),
             "ض est un d épais, la langue derrière les dents ; ظ est un dh épais, la langue entre les dents.",
             "Confusion fréquente : dire ط comme ت. Relevez l'arrière de la langue et laissez le a voisin sonner plus grave.",
             "ت (séance 3), ذ (séance 5) et l'emphase (séance 8).", "A-008"),
    ],
    "album": {"titre": "Une lettre", "dessin": "lettre",
              "ar": "خِطَابٌ\nخُطُوطٌ", "fr": "une lettre\ndes lignes",
              "regle": "ط : haute barre, pas de point\nظ : haute barre, un point dessus\nت / ط et ذ / ظ : léger / épais",
              "schema": {"titre": "ط et ظ", "branches": [
                  {"titre": "Sans point", "items": ["ط", "خِطَابٌ"]},
                  {"titre": "Un point dessus", "items": ["ظ", "ظَبْيٌ"]},
                  {"titre": "Léger / épais", "items": ["ت / ط", "ذ / ظ"]}],
                  "trous": [[0, 0], [1, 0], [2, 0]]},
              "questions": [
                  qcm("Question globale : de quoi parlent ces deux mots ?", ["d'une lettre écrite", "d'un repas", "d'un voyage"],
                      "خِطَابٌ (une lettre) et خُطُوطٌ (des lignes) : on parle d'écrit."),
                  qcm("Détail : que veut dire خُطُوطٌ ?", ["des lignes", "une lettre", "le milieu"], "خُطُوطٌ = des lignes, khuṭūṭun."),
                  qcm("Réemploi : quelle lettre revient deux fois dans خُطُوطٌ ?", ["ط", "خ", "و"], "ط revient deux fois : la haute barre sans point.")]},
    "conseils": {
        "A009.lettres": "ط et ظ : cherchez la haute barre, puis le point (aucun : ط ; un dessus : ظ).",
        "A009.ecoute": "t léger (ت) ou épais (ط), dh léger (ذ) ou épais (ظ) : écoutez si la voyelle voisine sonne grave (approximation)."},
    "glossaire": [("طَبِيبٌ", "un médecin"), ("طَائِرَةٌ", "un avion"), ("مَطْعَمٌ", "un restaurant"), ("ظَرْفٌ", "une enveloppe"), ("نَظِيفٌ", "propre"),
                  ("الظُّهْرُ", "midi"), ("الزَّهْرُ", "les fleurs"), ("طَالِبٌ", "un étudiant"), ("وَسَطٌ", "le milieu"), ("ظَبْيٌ", "une gazelle"),
                  ("سَطَرَ", "il a écrit en lignes"), ("سَتَرَ", "il a couvert"), ("خِطَابٌ", "une lettre (un message écrit)"), ("خُطُوطٌ", "des lignes"),
                  ("حَظٌّ", "la chance"), ("حُظُوظٌ", "des chances")],
    "items": {
        "A-009.e1.1": {"audio": "سَطَرَ", "choix": ["سَطَرَ", "سَتَرَ"], "rep": 0, "mot": "ط",
                       "corrige": "سَطَرَ (il a écrit en lignes) : au milieu, un t épais, ط. سَتَرَ (il a couvert) a un t léger, ت."},
        "A-009.e4.2": {"mots": ["ح", "ظ", "و", "ظ"], "fr": "ḥuẓūẓun : des chances", "corrige": "حُظُوظٌ : ح, ظ, و, ظ. ظ revient deux fois ; و allonge le u."},
        "A-009.e5.1": {"audio": "وَسَطٌ", "modele": "وَسَطٌ", "fr": "indice : le milieu"},
        "A-009.e5.2": {"audio": "خُطُوطٌ", "modele": "خُطُوطٌ", "fr": "indice : des lignes"},
        "A-009.q4": {"consigne": "Que veut dire وَسَطٌ ?", "choix": ["le milieu", "un médecin", "des lignes"], "rep": 0},
        "A-009.q6": {"consigne": "Que veut dire حَظٌّ ?", "choix": ["la chance", "la patience", "le milieu"], "rep": 0},
        "A-009.q8": {"audio": "ظَبْيٌ", "rep": "ظَبْيٌ", "fr": "indice : une gazelle"}},
    "corriges": {
        "A-009.e0.1": "طَالِبٌ commence par un t épais : ط. Le ā qui suit sonne grave.",
        "A-009.e0.2": "بَيْتٌ finit par un t léger : ت, la voyelle d'avant reste claire.",
        "A-009.e2.1": "ظ porte un point au-dessus ; ط n'en a pas.",
        "A-009.e2.2": "طَبِيبٌ commence par la haute barre sans point : ط.",
        "A-009.e4.1": "طَبِيبٌ : ط, ب, ي, ب. Haute barre sans point au début ; le i long s'écrit avec ي.",
        "A-009.q1": "ط est le t épais ; ت est le t léger ; ث se dit la langue entre les dents.",
        "A-009.q3": "ظ a une haute barre et un point ; ط a la barre sans point ; ض a un point sans barre.",
        "A-009.q7": "طَبِيبٌ : ط, ب, ي, ب. Le t épais au début, puis deux fois ب.",
        "A-009.q4": "وَسَطٌ = le milieu ; « un médecin » se dit طَبِيبٌ, « des lignes » خُطُوطٌ.",
        "A-009.q6": "حَظٌّ = la chance ; « la patience » se dit صَبْرٌ (séance 8).",
        "A-009.q8": "ظَبْيٌ : ظ, ب, ي. Le dh épais au début : haute barre avec un point."},
}

# ------------------------------------------------------------------ A-010 : ع غ
L["A-010"] = {
    "exemples_corriges": [
        {"notion": "ع et غ : ouverts au début, fermés au milieu", "comp": "A010.lettres", "items": [
            ex("A-010", 1, "direct", "Quelle lettre commence عَصِيرٌ « du jus » ?", "عَصِيرٌ", "du jus", [
                "La première lettre est un petit crochet ouvert vers la gauche, posé sur la ligne.",
                "Elle n'a pas de point : c'est ع (ʿayn).",
                "Elle s'attache à ص : on lit ʿaṣīrun."]),
            ex("A-010", 2, "variation", "Où est ع dans بَعِيدٌ « loin » ?", "بَعِيدٌ", "loin", [
                "De droite à gauche : ب, ع, ي, د.",
                "Au milieu, ع est fermé en petite boucle, attaché des deux côtés.",
                "On lit baʿīdun."]),
            ex("A-010", 3, "contraste", "Comparez ع dans صَعْبٌ « difficile » et غ dans صَغِيرٌ « petit ».", "صَعْبٌ", "difficile", [
                "صَعْبٌ : au milieu, la boucle fermée sans point : ع.",
                "صَغِيرٌ : la même boucle avec un point dessus : غ.",
                "Piège fréquent : chercher la forme ouverte au milieu du mot. Au milieu, ع et غ sont fermés : seul le point les distingue."],
               contraste=("صَغِيرٌ", "petit")),
        ]},
        {"notion": "خ et غ : le même geste, sans voix ou avec la voix", "comp": "A010.ecoute", "items": [
            ex("A-010", 4, "direct", "Quel son entend-on au début de غَدًا « demain » ?", "غَدًا", "demain", [
                "La première lettre est غ : un son raclé au fond de la gorge, avec la voix.",
                "Le r grasseyé français en donne une idée approchée.",
                "On lit ghadan : gh, puis -an à la fin."]),
            ex("A-010", 5, "variation", "Quel son entend-on au début de خُبْزٌ « du pain » ?", "خُبْزٌ", "du pain", [
                "خ : le même endroit de la gorge, mais sans voix : un souffle raclé.",
                "La gorge ne vibre pas.",
                "On lit khubzun, sans vibration au début."]),
            ex("A-010", 6, "contraste", "Comparez غَابَ « il s'est absenté » et خَابَ « il a échoué ».", "غَابَ", "il s'est absenté", [
                "غَابَ : raclement avec la voix, la gorge vibre.",
                "خَابَ : raclement soufflé, la gorge ne vibre pas.",
                "Piège fréquent : prononcer غ comme ر, du bout de la langue. غ se fait au fond de la gorge (indication approchée, à relire par un arabophone)."],
               contraste=("خَابَ", "il a échoué")),
        ]},
    ],
    "a_toi": {"id": "A-010.t1", "forme": "ecrire", "consigne": "À vous : écrivez « petits » (au pluriel) en touchant les lettres, de droite à gauche.",
              "fr": "petits (pluriel)", "rep": "صِغَارٌ", "comp": "A010.lettres",
              "indice": "C'est le pluriel de صَغِيرٌ : la lettre à point du milieu reste, et ا remplace ي.",
              "rappel": "ع : pas de point ; غ : un point dessus. Au milieu du mot, les deux sont fermés en boucle.",
              "correction": "صِغَارٌ : ص, غ, ا, ر. غ porte un point ; ا ne s'attache pas à ر.",
              "inedite": {"id": "A-010.t2", "forme": "qcm", "consigne": "Nouveau mot : quelle lettre est au milieu de بَعْدَ « après » ?",
                          "ar": "بَعْدَ", "choix": ["ع", "غ", "ح"], "rep": 0, "comp": "A010.lettres",
                          "correction": "Une boucle fermée, sans point, au milieu : ع. On lit baʿda."}},
    "aides": [
        aide(1, "ع et غ", "ع et غ ont le même corps. ع n'a pas de point ; غ a un point dessus. Ouverts au début, ils sont fermés en boucle au milieu.",
             ("بَعِيدٌ", "loin", "Boucle fermée sans point au milieu : ع."),
             "ح et خ (séance 4) gardent presque la même forme partout ; ع et غ changent beaucoup selon leur place.",
             "Confusion fréquente : ne pas reconnaître ع au milieu, fermé en boucle. Regardez la petite boucle.",
             "Les formes d'une lettre selon sa place (séance 1).", "A-001"),
        aide(2, "خ et غ", "خ et غ se font au même endroit, au fond de la gorge. خ est soufflé, sans voix ; غ est dit avec la voix.",
             ("غَدًا", "demain", "Raclement avec la voix au début : ghadan."),
             "Posez deux doigts sur la gorge : elle vibre pour غ, pas pour خ.",
             "Confusion fréquente : dire غ comme un r roulé. Le bout de la langue ne bouge pas.",
             "La lettre خ (séance 4).", "A-004"),
    ],
    "album": {"titre": "Une petite rue", "dessin": "marche",
              "ar": "شَارِعٌ صَغِيرٌ\nعَصِيرٌ رَخِيصٌ", "fr": "une petite rue\ndu jus bon marché",
              "regle": "ع : pas de point\nغ : un point dessus\nAu milieu : fermés en boucle\nغ avec la voix, خ soufflé",
              "schema": {"titre": "ع et غ", "branches": [
                  {"titre": "Sans point", "items": ["ع", "عَصِيرٌ"]},
                  {"titre": "Un point dessus", "items": ["غ", "صَغِيرٌ"]},
                  {"titre": "Au fond de la gorge", "items": ["خ soufflé", "غ avec la voix"]}],
                  "trous": [[0, 0], [1, 0], [2, 1]]},
              "questions": [
                  qcm("Question globale : où se passe la scène ?", ["dans une petite rue", "dans une chambre", "à l'école"],
                      "شَارِعٌ صَغِيرٌ = une petite rue ; on y vend du jus bon marché."),
                  qcm("Détail : comment est le jus ?", ["bon marché", "froid", "cher"], "عَصِيرٌ رَخِيصٌ : du jus bon marché ; le texte ne dit rien de sa fraîcheur."),
                  qcm("Réemploi : quelle lettre est au milieu de صَغِيرٌ ?", ["غ", "ع", "خ"], "Une boucle fermée avec un point : غ, ṣaghīrun.")]},
    "conseils": {
        "A010.lettres": "ع et غ : au milieu du mot, cherchez la petite boucle fermée, puis le point (aucun : ع ; un dessus : غ).",
        "A010.ecoute": "خ et غ se font au même endroit de la gorge ; غ avec la voix, خ soufflé (approximation)."},
    "glossaire": [("عَيْنٌ", "un œil"), ("سَاعَةٌ", "une montre, une heure"), ("غُرْفَةٌ", "une chambre"), ("صَغِيرٌ", "petit"), ("خَالٌ", "un oncle maternel"),
                  ("غَالٍ", "cher"), ("مَطْعَمٌ", "un restaurant"), ("خُبْزٌ", "du pain"), ("عَصِيرٌ", "du jus"), ("بَعِيدٌ", "loin"), ("صَعْبٌ", "difficile"),
                  ("غَدًا", "demain"), ("غَابَ", "il s'est absenté"), ("خَابَ", "il a échoué"), ("صِغَارٌ", "petits (pluriel)"), ("بَعْدَ", "après"),
                  ("بَاعَ", "il a vendu"), ("شَارِعٌ", "une rue"), ("رَخِيصٌ", "bon marché")],
    "items": {
        "A-010.e1.1": {"audio": "غَابَ", "choix": ["غَابَ", "خَابَ"], "rep": 0, "mot": "غ",
                       "corrige": "غَابَ (il s'est absenté) commence par un raclement avec la voix : غ. خَابَ (il a échoué) commence par un souffle : خ."},
        "A-010.e4.1": {"mots": ["ب", "ا", "ع"], "fr": "bāʿa : il a vendu", "corrige": "بَاعَ : ب, ا, ع. Le a long s'écrit avec ا ; ع, seul après ا, finit le mot."},
        "A-010.e4.2": {"mots": ["ص", "ع", "ب"], "fr": "ṣaʿbun : difficile", "corrige": "صَعْبٌ : ص, ع, ب. Au milieu, ع est fermé en boucle, sans point."},
        "A-010.e5.1": {"audio": "غَدًا", "modele": "غَدًا", "fr": "indice : demain"},
        "A-010.q4": {"consigne": "Que veut dire صَعْبٌ ?", "choix": ["difficile", "loin", "petit"], "rep": 0},
        "A-010.q7": {"audio": "عَصِيرٌ", "rep": "عَصِيرٌ", "fr": "indice : du jus"},
        "A-010.q8": {"audio": "بَعِيدٌ", "rep": "بَعِيدٌ", "fr": "indice : loin"}},
    "corriges": {
        "A-010.e0.1": "غُرْفَةٌ commence par un raclement avec la voix : غ.",
        "A-010.e2.1": "غ porte un point au-dessus ; ع n'en a pas.",
        "A-010.e2.3": "عَيْنٌ commence par la forme ouverte, sans point : ع.",
        "A-010.q1": "غ s'approche du r grasseyé ; ر est un r roulé ; خ est un souffle raclé.",
        "A-010.q3": "ع n'a aucun point ; غ et خ ont un point dessus.",
        "A-010.q6": "صَغِيرٌ = petit ; « grand » et « propre » se disent autrement.",
        "A-010.q4": "صَعْبٌ = difficile ; « loin » se dit بَعِيدٌ, « petit » صَغِيرٌ.",
        "A-010.q7": "عَصِيرٌ : ع, ص, ي, ر. ع au début, ouvert, sans point ; le i long s'écrit avec ي.",
        "A-010.q8": "بَعِيدٌ : ب, ع, ي, د. ع au milieu, fermé en boucle ; le i long s'écrit avec ي."},
}

# ------------------------------------------------------------------ A-011 : ف ق, l'article الْ
L["A-011"] = {
    "exemples_corriges": [
        {"notion": "ف et ق : la fin du mot les distingue", "comp": "A011.lettres", "items": [
            ex("A-011", 1, "direct", "Quelle lettre termine فَوْقَ « au-dessus de » ?", "فَوْقَ", "au-dessus de", [
                "La dernière lettre a une boucle et descend sous la ligne en une courbe profonde.",
                "Elle porte deux points dessus : c'est ق (qāf), un k prononcé au fond de la gorge.",
                "La première lettre, avec un seul point, est ف : on lit fawqa."]),
            ex("A-011", 2, "variation", "Où est ف dans سَفَرٌ « un voyage » ?", "سَفَرٌ", "un voyage", [
                "De droite à gauche : س, ف, ر.",
                "ف est au milieu : une petite boucle, un seul point dessus.",
                "On lit safarun."]),
            ex("A-011", 3, "contraste", "Comparez la fin de حَرْفٌ « une lettre de l'alphabet » et celle de وَرَقٌ « du papier ».", "حَرْفٌ", "une lettre de l'alphabet", [
                "حَرْفٌ finit par ف : un point, la queue reste plate sur la ligne.",
                "وَرَقٌ finit par ق : deux points, la courbe descend sous la ligne.",
                "Piège fréquent : ne compter que les points. À la fin d'un mot, regardez aussi la queue : plate pour ف, profonde pour ق."],
               contraste=("وَرَقٌ", "du papier")),
        ]},
        {"notion": "L'article الْ : le nom perd son tanwine", "comp": "A011.signe", "items": [
            ex("A-011", 4, "direct", "Comment dit-on « le train » ? (قِطَارٌ = un train)", "الْقِطَارُ", "le train", [
                "On colle الْ devant le nom.",
                "Le nom perd son tanwine : -un devient -u.",
                "On lit al-qiṭāru."]),
            ex("A-011", 5, "variation", "Comment dit-on « la joie » ? (فَرَحٌ = une joie)", "الْفَرَحُ", "la joie", [
                "الْ se colle devant فَرَحٌ.",
                "Le tanwine ـٌ tombe : il ne reste qu'une damma, -u.",
                "On lit al-faraḥu."]),
            ex("A-011", 6, "contraste", "Comparez وَرَقٌ « du papier » et الْوَرَقُ « le papier ».", "الْوَرَقُ", "le papier", [
                "وَرَقٌ, sans article, finit par le tanwine : -un, waraqun.",
                "الْوَرَقُ, avec l'article, finit par une seule voyelle : -u, al-waraqu.",
                "Piège fréquent : garder le tanwine après الْ (الْوَرَقٌ). L'article et le tanwine ne vont jamais ensemble."],
               contraste=("وَرَقٌ", "du papier")),
        ]},
    ],
    "a_toi": {"id": "A-011.t1", "forme": "qcm", "consigne": "À vous : « une marmite » se dit قِدْرٌ. Comment dit-on « la marmite » ?",
              "choix": ["الْقِدْرُ", "الْقِدْرٌ", "قِدْرُ"], "rep": 0, "comp": "A011.signe",
              "indice": "Deux changements : on ajoute quelque chose devant, on enlève quelque chose à la fin.",
              "rappel": "Avec l'article الْ, le nom perd son tanwine : -un devient -u.",
              "correction": "الْقِدْرُ : l'article الْ devant, et une seule damma à la fin. الْقِدْرٌ garde à tort le tanwine ; قِدْرُ n'a pas l'article.",
              "inedite": {"id": "A-011.t2", "forme": "ecrire", "consigne": "Nouveau mot, sans modèle : écrivez « au-dessus de » en touchant les lettres.",
                          "fr": "au-dessus de", "rep": "فَوْقَ", "comp": "A011.lettres",
                          "correction": "فَوْقَ : ف (un point), و, ق (deux points, courbe profonde à la fin)."}},
    "aides": [
        aide(1, "ف et ق", "ف et ق ont une petite boucle. ف a un point dessus et une queue plate à la fin ; ق a deux points et une courbe profonde sous la ligne.",
             ("فَوْقَ", "au-dessus de", "ف au début, un point ; ق à la fin, deux points et une courbe profonde."),
             "Au début et au milieu, seuls les points les distinguent ; à la fin, la queue aussi.",
             "Confusion fréquente : ق et ك, deux sons k. ق se dit au fond de la gorge ; ك (séance 12) plus en avant.",
             "Lire une lettre à ses points (séance 3).", "A-003"),
        aide(2, "L'article", "Pour dire « le » ou « la », on colle الْ devant le nom. Le nom perd alors son tanwine.",
             ("الْقِطَارُ", "le train", "قِطَارٌ (un train) devient الْقِطَارُ : -un devient -u."),
             "Sans article : -un, -in, -an (séance 4). Avec l'article : une seule voyelle, -u, -i ou -a.",
             "Confusion fréquente : écrire الْ et le tanwine ensemble. C'est l'un ou l'autre.",
             "Le tanwine (séance 4).", "A-004"),
    ],
    "album": {"titre": "Pour écrire", "dessin": "lettre",
              "ar": "الْوَرَقُ\nالْحِبْرُ", "fr": "le papier\nl'encre",
              "regle": "ف : un point, queue plate à la fin\nق : deux points, courbe profonde à la fin\nالْ + nom : le tanwine tombe",
              "schema": {"titre": "ف, ق et l'article", "branches": [
                  {"titre": "Un point", "items": ["ف", "سَفَرٌ"]},
                  {"titre": "Deux points", "items": ["ق", "وَرَقٌ"]},
                  {"titre": "Article", "items": ["حِبْرٌ", "الْحِبْرُ"]}],
                  "trous": [[0, 0], [1, 0], [2, 1]]},
              "questions": [
                  qcm("Question globale : de quoi parlent ces deux mots ?", ["de ce qu'il faut pour écrire", "d'un voyage", "d'un repas"],
                      "الْوَرَقُ (le papier) et الْحِبْرُ (l'encre) : ce qu'il faut pour écrire."),
                  qcm("Détail : lequel de ces mots porte l'article ?", ["الْحِبْرُ", "حِبْرٌ", "وَرَقٌ"], "الْحِبْرُ commence par الْ et finit par une seule voyelle."),
                  qcm("Réemploi : quelle lettre finit الْوَرَقُ ?", ["ق", "ف", "ع"], "Deux points et une courbe profonde : ق, al-waraqu.")]},
    "conseils": {
        "A011.lettres": "ف et ق : comptez les points (un : ف ; deux : ق) ; à la fin du mot, regardez la queue (plate ou profonde).",
        "A011.ecoute": "ق se dit tout au fond de la gorge, plus loin que le k français (approximation).",
        "A011.signe": "Avec الْ devant le nom, enlevez le tanwine : une seule voyelle à la fin."},
    "glossaire": [("فِيلٌ", "un éléphant"), ("قَلَمٌ", "un stylo"), ("الْقَلَمُ", "le stylo"), ("الْقَمَرُ", "la lune"), ("الْفَجْرُ", "l'aube"),
                  ("قَمِيصٌ", "une chemise"), ("غُرْفَةٌ", "une chambre"), ("الْغُرْفَةُ", "la chambre"), ("قِطَارٌ", "un train"), ("الْقِطَارُ", "le train"),
                  ("وَرَقٌ", "du papier"), ("الْوَرَقُ", "le papier"), ("فَوْقَ", "au-dessus de"), ("سَفَرٌ", "un voyage"), ("حَرْفٌ", "une lettre de l'alphabet"),
                  ("فَرَحٌ", "la joie"), ("الْفَرَحُ", "la joie"), ("قِدْرٌ", "une marmite"), ("الْقِدْرُ", "la marmite"), ("حِبْرٌ", "de l'encre"), ("الْحِبْرُ", "l'encre"),
                  ("خُبْزٌ", "du pain"), ("الْخُبْزُ", "le pain"), ("الْبَابُ", "la porte"), ("فَقِيرٌ", "pauvre"), ("الْفَقِيرُ", "le pauvre"), ("سُوقٌ", "un marché")],
    "items": {
        "A-011.e1.2": {"consigne": "Comment dit-on « le train » ?", "choix": ["الْقِطَارُ", "قِطَارٌ", "الْقِطَارٌ"], "rep": 0,
                       "corrige": "الْقِطَارُ : l'article devant, une seule voyelle à la fin. قِطَارٌ n'a pas l'article ; الْقِطَارٌ garde à tort le tanwine."},
        "A-011.e1.4": {"consigne": "Que veut dire الْوَرَقُ ?", "choix": ["le papier", "le train", "la joie"], "rep": 0,
                       "corrige": "الْوَرَقُ = le papier : وَرَقٌ (du papier) avec l'article."},
        "A-011.e2.1": {"ar": "الْقِطَارُ"},
        "A-011.e2.2": {"ar": "الْقِطَارٌ"},
        "A-011.e3.1": {"mots": ["ف", "و", "ق"], "fr": "fawqa : au-dessus de", "corrige": "فَوْقَ : ف, و, ق. Un point au début, deux points et une courbe profonde à la fin."},
        "A-011.e3.2": {"mots": ["س", "ف", "ر"], "fr": "safarun : un voyage", "corrige": "سَفَرٌ : س, ف, ر. ف au milieu, un seul point dessus."},
        "A-011.e4.1": {"audio": "الْبَابُ", "modele": "الْبَابُ", "fr": "indice : la porte"},
        "A-011.q4": {"consigne": "Comment dit-on « le papier » ?", "choix": ["الْوَرَقُ", "الْوَرَقٌ", "وَرَقٌ"], "rep": 0,
                     "corrige": "الْوَرَقُ : l'article devant, une seule voyelle à la fin. الْوَرَقٌ garde à tort le tanwine ; وَرَقٌ n'a pas l'article."},
        "A-011.q7": {"audio": "قِدْرٌ", "rep": "قِدْرٌ", "fr": "indice : une marmite"},
        "A-011.q8": {"audio": "فَرَحٌ", "rep": "فَرَحٌ", "fr": "indice : la joie"},
        "A-011.v2": {"consigne": "Vérifiez : « du pain » se dit خُبْزٌ. Comment dit-on « le pain » ?", "choix": ["الْخُبْزُ", "الْخُبْزٌ", "خُبْزُ"], "rep": 0, "mot": None}},
    "corriges": {
        "A-011.e0.1": "قَلَمٌ commence par un k du fond de la gorge : ق, deux points dessus.",
        "A-011.e0.2": "غُرْفَةٌ contient un f, la lèvre contre les dents : ف, un point dessus.",
        "A-011.e1.1": "ق porte deux points ; ف n'en porte qu'un.",
        "A-011.q1": "ق est le k profond ; ك est un k plus en avant ; ف est un f.",
        "A-011.q2": "ف a un seul point dessus ; ق en a deux.",
        "A-011.v2": "الْخُبْزُ : l'article devant, une seule voyelle à la fin. الْخُبْزٌ garde à tort le tanwine ; خُبْزُ n'a pas l'article.",
        "A-011.e2.1": "الْقِطَارُ est bien écrit : l'article, puis une seule damma à la fin.",
        "A-011.e2.2": "الْقِطَارٌ est mal écrit : après l'article, le tanwine tombe. On écrit الْقِطَارُ.",
        "A-011.q7": "قِدْرٌ : ق, د, ر. Deux points au début : le k du fond de la gorge.",
        "A-011.q8": "فَرَحٌ : ف, ر, ح. Un point au début : f ; ح, sans point, à la fin."},
}

for sid, d in L.items():
    appliquer(sid, d)
print("G3 lot 2 :", ", ".join(L))
