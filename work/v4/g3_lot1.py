"""G3, lot 1 (12 décembre 2026) : format V4 pour A-003, A-005, A-006, A-007. Contenu original ; chaque mot arabe vient
du relevé (contrôlé par scripts/build_contenu.py). Les questions notées n'exigent que des mots entièrement lisibles
avec les lettres déjà apprises (mots de découverte : glossaire, jamais exigés). Rejouable.
usage : python3 -I work/v4/g3_lot1.py && python3 -I scripts/build_contenu.py"""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from g3_outils import aide, appliquer, ex, qcm  # noqa: E402

L = {}

# ------------------------------------------------------------------ A-003 : ب ت ث, le soukoun, les nombres de 1 à 6
L["A-003"] = {
    "exemples_corriges": [
        {"notion": "ب ت ث : un corps, trois jeux de points", "comp": "A003.lettres", "items": [
            ex("A-003", 1, "direct", "Quelle lettre commence بَيْتٌ « une maison » ?", "بَيْتٌ", "une maison", [
                "La première lettre, à droite, a le corps horizontal relevé aux deux bouts.",
                "Elle a un seul point, dessous : c'est ب (bāʾ), son b.",
                "Le même corps revient à la fin avec deux points dessus : ت. On lit baytun."]),
            ex("A-003", 2, "variation", "Quelle lettre commence ثَوْبٌ « un vêtement » ?", "ثَوْبٌ", "un vêtement", [
                "Le corps est le même, avec trois points au-dessus : c'est ث (thāʾ).",
                "On pose la pointe de la langue entre les dents, sans que la gorge vibre.",
                "Le mot finit par ب, écrit seul, car و avant lui ne s'attache pas."]),
            ex("A-003", 3, "contraste", "Comparez la dernière lettre de بَيْتٌ et celle de بَابٌ « une porte ».", "بَيْتٌ", "une maison", [
                "بَيْتٌ finit par deux points au-dessus du corps : ت, son t.",
                "بَابٌ finit par un point au-dessous : ب, son b.",
                "Piège fréquent : compter les points sans regarder leur place. Un dessous = ب ; deux dessus = ت ; trois dessus = ث."],
               contraste=("بَابٌ", "une porte")),
        ]},
        {"notion": "Le soukoun : une lettre sans voyelle", "comp": "A003.signe", "items": [
            ex("A-003", 4, "direct", "Comment se lit le début de بَيْتٌ ?", "بَيْتٌ", "une maison", [
                "ب porte une fatha : ba.",
                "ي porte le petit rond ( ـْ ) : aucune voyelle, il se colle à ba et donne bay.",
                "Puis vient ت avec la fin -un, expliquée à la séance 4 : bay-tun."]),
            ex("A-003", 5, "variation", "Comment se lit ثَوْبٌ ?", "ثَوْبٌ", "un vêtement", [
                "ث porte une fatha : tha.",
                "و porte le soukoun : il se colle à tha et donne thaw.",
                "Puis ب avec la fin -un : thaw-bun, deux syllabes seulement."]),
            ex("A-003", 6, "contraste", "Comparez بَيْتٌ et بُيُوتٌ « des maisons ».", "بُيُوتٌ", "des maisons", [
                "Dans بَيْتٌ, ي porte un soukoun : une seule syllabe, bay.",
                "Dans بُيُوتٌ, ي porte une damma : yu ; و, sans signe, allonge ce u : bu-yū-tun.",
                "Piège fréquent : donner une voyelle à la lettre qui porte le petit rond (baya-). Le soukoun dit : rien après cette lettre."],
               contraste=("بَيْتٌ", "une maison")),
        ]},
    ],
    "a_toi": {"id": "A-003.t1", "forme": "ecrire", "consigne": "À vous : écrivez « des maisons » en touchant les lettres, de droite à gauche.",
              "fr": "des maisons", "rep": "بُيُوتٌ", "comp": "A003.lettres",
              "indice": "C'est le pluriel de بَيْتٌ : même première lettre, même dernière lettre, et و avant la dernière.",
              "rappel": "ب : un point dessous ; ت : deux points dessus ; ث : trois points dessus.",
              "correction": "بُيُوتٌ : ب, ي, و, ت. و allonge le u (bu-yū-tun) ; le mot finit par ت, deux points dessus.",
              "inedite": {"id": "A-003.t2", "forme": "qcm", "consigne": "Nouvelle question : dans ثَوْبٌ, quelle lettre se prononce sans voyelle ?",
                          "ar": "ثَوْبٌ", "choix": ["و", "ث", "ب"], "rep": 0, "comp": "A003.signe",
                          "correction": "و porte le petit rond ( ـْ ) : il se colle à tha, thaw-bun."}},
    "aides": [
        aide(1, "ب ت ث", "Les trois lettres ont le même corps. Comptez les points et regardez leur place : un dessous pour ب, deux dessus pour ت, trois dessus pour ث.",
             ("ثَوْبٌ", "un vêtement", "Trois points au-dessus de la première lettre : ث."),
             "En français, i et j se distinguent aussi par un détail. Ici le corps ne change pas : seuls les points changent.",
             "Confusion fréquente : ب et ت. Regardez d'abord si les points sont au-dessous ou au-dessus.",
             "Les formes d'une lettre selon sa place (séance 1).", "A-001"),
        aide(2, "Le soukoun", "Le petit rond ( ـْ ) sur une lettre veut dire : pas de voyelle. La lettre se colle à la syllabe d'avant.",
             ("بَيْتٌ", "une maison", "ي porte le soukoun : bay, puis tun."),
             "Sans soukoun, chaque lettre a sa voyelle : بُيُوتٌ se lit bu-yū-tun. Avec soukoun, deux lettres font une seule syllabe : bay.",
             "Confusion fréquente : prendre le petit rond pour un o. Il n'ajoute aucun son.",
             "Les voyelles brèves a, i, u (séance 2).", "A-002"),
        aide(3, "Les nombres de 1 à 6", "Retenez d'abord le nom de chaque nombre à l'oreille, puis son chiffre. Un oubli ne change pas le résultat de lecture.",
             ("ثَلَاثَةٌ", "trois", "ث au début : tha-lā-tha-tun, ٣."),
             "Les chiffres arabes ١ ٢ ٣ se lisent dans le même ordre que nos chiffres : ١٢ = douze.",
             "Confusion fréquente : ٥ ressemble à un petit rond, mais c'est cinq ; le zéro arabe est un point (٠).",
             "Aucun : les nombres sont à part dans cette séance."),
    ],
    "album": {"titre": "Une maison, des maisons", "dessin": "maison",
              "ar": "بَيْتٌ\nبُيُوتٌ\n\nبَابٌ", "fr": "une maison\ndes maisons\n\nune porte",
              "regle": "ب : un point dessous\nت : deux points dessus\nث : trois points dessus\nـْ : pas de voyelle",
              "schema": {"titre": "Un corps, trois lettres", "branches": [
                  {"titre": "Un point dessous", "items": ["ب", "بَابٌ"]},
                  {"titre": "Deux points dessus", "items": ["ت", "بَيْتٌ"]},
                  {"titre": "Trois points dessus", "items": ["ث", "ثَوْبٌ"]},
                  {"titre": "Soukoun", "items": ["ـْ pas de voyelle", "bay-tun"]}],
                  "trous": [[0, 0], [1, 0], [2, 0], [3, 0]]},
              "questions": [
                  qcm("Question globale : de quoi parlent ces trois mots ?", ["de la maison", "des vêtements", "des nombres"],
                      "بَيْتٌ (une maison), بُيُوتٌ (des maisons), بَابٌ (une porte) : les trois mots parlent de la maison."),
                  qcm("Détail : quelle lettre finit بَيْتٌ ?", ["ت", "ب", "ث"], "ت : deux points au-dessus du corps."),
                  qcm("Réemploi : dans بَيْتٌ, quelle lettre porte le soukoun ?", ["ي", "ب", "ت"], "ي porte le petit rond : bay-tun, aucune voyelle après y.")]},
    "conseils": {
        "A003.lettres": "Même corps pour ب ت ث : comptez les points et regardez s'ils sont au-dessous ou au-dessus.",
        "A003.ecoute": "Écoutez le premier son : b se fait avec les lèvres, t avec la langue derrière les dents, th avec la langue entre les dents (approximations).",
        "A003.signe": "Un petit rond sur une lettre = aucune voyelle : collez cette lettre à la syllabe d'avant.",
        "A003.nombres": "Répétez chaque nom de nombre avec son chiffre à voix haute : un oubli ne change pas le résultat de lecture."},
    "glossaire": [("بَيْتٌ", "une maison"), ("بُيُوتٌ", "des maisons"), ("بَابٌ", "une porte"), ("ثَوْبٌ", "un vêtement, une robe"),
                  ("كِتَابٌ", "un livre"), ("مَكْتَبٌ", "un bureau")],
    "items": {"A-003.e5.2": {"audio": "بَابٌ", "modele": "بَابٌ", "fr": "indice : une porte"}},
    "corriges": {
        "A-003.e2.1": "بَيْتٌ : ب (un point dessous), ي, puis ت (deux points dessus). On entend b, puis y collé au a, puis t.",
        "A-003.e2.2": "ثَوْبٌ : ث (trois points dessus), و, puis ب (un point dessous). و porte le soukoun : thaw-bun.",
        "A-003.e3.1": "Chaque nom va avec son chiffre : وَاحِدٌ ١, اثْنَانِ ٢, ثَلَاثَةٌ ٣, أَرْبَعَةٌ ٤, خَمْسَةٌ ٥, سِتَّةٌ ٦.",
        "A-003.e4.1": "ثَلَاثَةٌ (thalāthatun) = 3 : le nom commence par th, comme la lettre ث.",
        "A-003.e4.2": "سِتَّةٌ (sittatun) = 6 : on entend s, puis un t appuyé.",
        "A-003.q2": "ث : la langue entre les dents, sans vibration. ت se dit la langue derrière les dents ; ب avec les lèvres.",
        "A-003.q4": "أَرْبَعَةٌ = quatre ; خَمْسَةٌ = cinq ; ثَلَاثَةٌ = trois.",
        "A-003.q5": "اثْنَانِ = deux (٢) ; six se dit سِتَّةٌ et un وَاحِدٌ.",
        "A-003.q7": "بَيْتٌ : ب, ي, ت. Un point dessous au début, deux points dessus à la fin.",
        "A-003.q8": "ثَوْبٌ : ث, و, ب. Trois points dessus au début (th), un point dessous à la fin (b).",
        "A-003.v3": "ثَلَاثَةٌ = trois (٣) ; deux se dit اثْنَانِ, six se dit سِتَّةٌ."},
}

# ------------------------------------------------------------------ A-005 : د ذ, la chadda
L["A-005"] = {
    "exemples_corriges": [
        {"notion": "د et ذ : un point fait la différence", "comp": "A005.lettres", "items": [
            ex("A-005", 1, "direct", "Quelle lettre commence دَجَاجٌ « du poulet » ?", "دَجَاجٌ", "du poulet", [
                "La première lettre, à droite, est faite de deux traits qui se rejoignent, posée sur la ligne.",
                "Elle n'a pas de point : c'est د (dāl), son d.",
                "د ne s'attache pas à la lettre suivante : ج commence un nouveau groupe."]),
            ex("A-005", 2, "variation", "Où est د dans جَدِيدٌ « neuf » ?", "جَدِيدٌ", "neuf, nouveau", [
                "De droite à gauche : ج, د, ي, د.",
                "د apparaît deux fois : juste après ج, puis à la fin.",
                "Après le premier د, ي recommence un groupe, car د ne s'attache jamais à gauche."]),
            ex("A-005", 3, "contraste", "Comparez د dans جَدِيدٌ et ذ dans هَٰذَا « ceci ».", "جَدِيدٌ", "neuf, nouveau", [
                "د n'a pas de point : son d, la langue derrière les dents.",
                "ذ a le même corps avec un point dessus : la langue entre les dents, la gorge vibre.",
                "Piège fréquent : confondre ذ et ث à l'oreille. Même place de la langue ; la gorge vibre pour ذ, pas pour ث (approximation)."],
               contraste=("هَٰذَا", "ceci")),
        ]},
        {"notion": "La chadda : une consonne doublée", "comp": "A005.signe", "items": [
            ex("A-005", 4, "direct", "Comment se lit جَيِّدٌ « bon » ?", "جَيِّدٌ", "bon", [
                "ج porte une fatha : ja.",
                "ي porte une chadda ( ـّ ) et une kasra : y doublé, jay-yi.",
                "Puis د avec la fin -un : jay-yi-dun."]),
            ex("A-005", 5, "variation", "Comment se lit حَادٌّ « tranchant » ?", "حَادٌّ", "tranchant, pointu", [
                "ح porte une fatha, et ا allonge le son : ḥā.",
                "د porte une chadda : d doublé, ḥād-d.",
                "La chadda et le tanwine ـٌ sont sur la même lettre : d appuyé, puis -un, ḥād-dun."]),
            ex("A-005", 6, "contraste", "Comparez جَدِيدٌ « neuf » et جَيِّدٌ « bon ».", "جَدِيدٌ", "neuf, nouveau", [
                "جَدِيدٌ n'a aucune chadda : ja-dī-dun.",
                "جَيِّدٌ a une chadda sur ي : jay-yi-dun, le y est dit deux fois.",
                "Piège fréquent : ne pas appuyer sur la consonne doublée. La chadda se voit et s'entend : marquez un arrêt sur la consonne."],
               contraste=("جَيِّدٌ", "bon")),
        ]},
    ],
    "a_toi": {"id": "A-005.t1", "forme": "ecrire", "consigne": "À vous : écrivez « neuf, nouveau » en touchant les lettres, de droite à gauche.",
              "fr": "neuf, nouveau", "rep": "جَدِيدٌ", "comp": "A005.lettres",
              "indice": "Quatre lettres ; la lettre sans point qui ne s'attache pas revient deux fois.",
              "rappel": "د : pas de point ; ذ : un point dessus. Ni l'une ni l'autre ne s'attache à la lettre suivante.",
              "correction": "جَدِيدٌ : ج, د, ي, د. د n'a pas de point et ne s'attache pas à la lettre suivante.",
              "inedite": {"id": "A-005.t2", "forme": "qcm", "consigne": "Nouvelle question : dans جِدًّا « très », quelle lettre est doublée ?",
                          "ar": "جِدًّا", "choix": ["د", "ج", "ا"], "rep": 0, "comp": "A005.signe",
                          "correction": "La chadda est sur د : jid-dan, avec un d appuyé."}},
    "aides": [
        aide(1, "د et ذ", "د et ذ ont le même petit corps posé sur la ligne. د n'a pas de point ; ذ a un point dessus. Ni l'une ni l'autre ne s'attache à la lettre suivante.",
             ("دَجَاجٌ", "du poulet", "د au début, sans point ; ج recommence un groupe."),
             "Comme ا, د et ذ ne s'attachent qu'à la lettre d'avant : après elles, le mot se coupe.",
             "Confusion fréquente : ذ et ث à l'oreille. Posez deux doigts sur la gorge : elle vibre pour ذ, pas pour ث.",
             "Les lettres qui ne s'attachent pas à la suivante (séance 1).", "A-001"),
        aide(2, "La chadda", "La chadda ( ـّ ) double la consonne : on la dit deux fois, en appuyant. La voyelle s'écrit en plus.",
             ("جَيِّدٌ", "bon", "Chadda sur ي : jay-yi-dun."),
             "جَدِيدٌ (ja-dī-dun) n'a pas de chadda ; جَيِّدٌ (jay-yi-dun) en a une.",
             "Confusion fréquente : prendre la chadda pour une voyelle. Elle ne la remplace pas : regardez le signe écrit avec elle.",
             "Le soukoun (séance 3) : la première moitié d'une consonne doublée est sans voyelle.", "A-003"),
    ],
    "album": {"titre": "Un vêtement neuf", "dessin": "habit",
              "ar": "ثَوْبٌ جَدِيدٌ\nجَيِّدٌ جِدًّا", "fr": "un vêtement neuf\ntrès bon",
              "regle": "د : pas de point\nذ : un point dessus\nد et ذ ne s'attachent pas à la suivante\nـّ : la consonne est doublée",
              "schema": {"titre": "د, ذ et la chadda", "branches": [
                  {"titre": "Sans point", "items": ["د", "جَدِيدٌ"]},
                  {"titre": "Un point dessus", "items": ["ذ", "هَٰذَا"]},
                  {"titre": "Chadda", "items": ["ـّ consonne doublée", "jay-yi-dun"]}],
                  "trous": [[0, 0], [1, 0], [2, 0]]},
              "questions": [
                  qcm("Question globale : de quoi parle ce texte ?", ["d'un vêtement", "d'une maison", "d'une porte"],
                      "ثَوْبٌ = un vêtement ; le texte dit qu'il est neuf et très bon."),
                  qcm("Détail : comment est le vêtement ?", ["neuf", "petit", "vieux"], "جَدِيدٌ = neuf (ja-dī-dun)."),
                  qcm("Réemploi : dans جَيِّدٌ, quelle lettre est doublée ?", ["ي", "ج", "د"], "La chadda est sur ي : jay-yi-dun.")]},
    "conseils": {
        "A005.lettres": "د et ذ : regardez le point (aucun ou un dessus) ; ni l'une ni l'autre ne s'attache à la lettre suivante.",
        "A005.ecoute": "Pour d, la langue touche derrière les dents ; pour dh, elle avance entre les dents et la gorge vibre (approximation).",
        "A005.signe": "Une chadda ( ـّ ) = consonne dite deux fois : la première moitié sans voyelle, la seconde avec la voyelle écrite."},
    "glossaire": [("دَفْتَرٌ", "un cahier"), ("أُذُنٌ", "une oreille"), ("مَدْرَسَةٌ", "une école"), ("دَرْسٌ", "une leçon"),
                  ("وَلَدٌ", "un garçon"), ("سُكَّرٌ", "du sucre"), ("مُدَرِّسٌ", "un enseignant"), ("هَٰذَا", "ceci"),
                  ("ثَوْبٌ", "un vêtement"), ("جَدِيدٌ", "neuf, nouveau"), ("جَيِّدٌ", "bon"), ("جِدًّا", "très"),
                  ("دَجَاجٌ", "du poulet"), ("حَادٌّ", "tranchant, pointu"), ("حُدُودٌ", "des frontières"), ("يَجِدُ", "il trouve")],
    "items": {
        "A-005.e3.1": {"mots": ["ي", "ج", "د"], "fr": "yajidu : il trouve", "corrige": "يَجِدُ : ي, ج, د. On entend y, puis j, puis d à la fin."},
        "A-005.e3.2": {"mots": ["ح", "د", "و", "د"], "fr": "ḥudūdun : des frontières", "corrige": "حُدُودٌ : ح, د, و, د. د revient deux fois ; و allonge le u."},
        "A-005.e4.1": {"audio": "دَجَاجٌ", "modele": "دَجَاجٌ", "fr": "indice : du poulet"},
        "A-005.e4.2": {"audio": "جَيِّدٌ", "modele": "جَيِّدٌ", "fr": "indice : bon (n'oubliez pas la chadda)"},
        "A-005.e5.1": {"audio": "حَادٌّ", "modele": "حَادٌّ", "fr": "indice : tranchant"},
        "A-005.q7": {"audio": "وَاحِدٌ", "rep": "وَاحِدٌ", "fr": "indice : un"},
        "A-005.q8": {"audio": "جَيِّدٌ", "rep": "جَيِّدٌ", "fr": "indice : bon"}},
    "corriges": {
        "A-005.e0.1": "هَٰذَا : on entend dh, la langue entre les dents et la gorge qui vibre : ذ.",
        "A-005.e0.2": "وَلَدٌ finit par un d ordinaire, la langue derrière les dents : د.",
        "A-005.e0.3": "أُذُنٌ : au milieu, dh, la langue entre les dents : ذ.",
        "A-005.e0.4": "دَفْتَرٌ commence par un d ordinaire : د, sans point.",
        "A-005.e1.1": "ذ porte un point au-dessus ; د n'a aucun point.",
        "A-005.q6": "وَلَدٌ finit par le d ordinaire, sans point : د. ذ aurait un point dessus.",
        "A-005.q7": "وَاحِدٌ : و, ا, ح, د. Le a long s'écrit avec ا ; le mot finit par د.",
        "A-005.q8": "جَيِّدٌ : ج, ي, د. Les tuiles donnent les lettres ; la chadda sur ي double le y (jay-yi-dun)."},
}

# ------------------------------------------------------------------ A-006 : ر ز
L["A-006"] = {
    "exemples_corriges": [
        {"notion": "ر et ز : un point fait la différence", "comp": "A006.lettres", "items": [
            ex("A-006", 1, "direct", "Quelle lettre termine جَارٌ « un voisin » ?", "جَارٌ", "un voisin", [
                "La dernière lettre est un trait courbe qui descend sous la ligne.",
                "Elle n'a pas de point : c'est ر (rāʾ), un r roulé.",
                "Avant elle, ا ne s'attache pas : ر est écrit seul."]),
            ex("A-006", 2, "variation", "Où est ز dans خُبْزٌ « du pain » ?", "خُبْزٌ", "du pain", [
                "De droite à gauche : خ, ب, ز.",
                "La dernière lettre descend sous la ligne et porte un point : ز (zāy), son z.",
                "ب s'attache à ز ; ز, lui, ne s'attacherait pas à une lettre suivante."]),
            ex("A-006", 3, "contraste", "Comparez ر dans جَارٌ et ز dans زَوْجٌ « un époux ».", "جَارٌ", "un voisin", [
                "ر : un trait courbe sous la ligne, sans point.",
                "ز : le même trait, avec un point dessus.",
                "Piège fréquent : confondre ز avec ذ, qui a aussi un point dessus. ذ reste posé sur la ligne ; ز descend dessous."],
               contraste=("زَوْجٌ", "un époux")),
        ]},
        {"notion": "ز, ذ, ج : trois sons à ne pas confondre", "comp": "A006.ecoute", "items": [
            ex("A-006", 4, "direct", "Quel son entend-on à la fin de خُبْزٌ ?", "خُبْزٌ", "du pain", [
                "La dernière lettre est ز : un z, comme dans « zéro ».",
                "La langue reste derrière les dents : elle ne sort pas.",
                "On lit khubzun."]),
            ex("A-006", 5, "variation", "Quels sons entend-on au début et à la fin de زَوْجٌ ?", "زَوْجٌ", "un époux", [
                "Au début, ز : z.",
                "À la fin, ج : un son proche de « dj » (approximation).",
                "On lit zawjun : z, puis w sans voyelle, puis j."]),
            ex("A-006", 6, "contraste", "Comparez le début de زَوْجٌ et celui de ذَابَ « il a fondu ».", "ذَابَ", "il a fondu", [
                "زَوْجٌ commence par ز : z, la langue derrière les dents.",
                "ذَابَ commence par ذ : dh, la langue entre les dents, la gorge vibre.",
                "Piège fréquent : dire z pour ذ. Regardez la lettre : ذ reste posé sur la ligne (indication approchée, à relire par un arabophone)."],
               contraste=("زَوْجٌ", "un époux")),
        ]},
    ],
    "a_toi": {"id": "A-006.t1", "forme": "ecrire", "consigne": "À vous : écrivez « froid » en touchant les lettres, de droite à gauche.",
              "fr": "froid", "rep": "بَارِدٌ", "comp": "A006.lettres",
              "indice": "Le mot contient la lettre sans point qui descend sous la ligne.",
              "rappel": "ر : pas de point ; ز : un point dessus. Les deux descendent sous la ligne et ne s'attachent pas à la suivante.",
              "correction": "بَارِدٌ : ب, ا, ر, د. ر n'a pas de point ; il ne s'attache pas à د.",
              "inedite": {"id": "A-006.t2", "forme": "qcm", "consigne": "Nouveau mot : quelle lettre finit حِبْرٌ « de l'encre » ?",
                          "ar": "حِبْرٌ", "choix": ["ر", "ز", "ذ"], "rep": 0, "comp": "A006.lettres",
                          "correction": "Le trait courbe sous la ligne, sans point : ر. On lit ḥibrun."}},
    "aides": [
        aide(1, "ر et ز", "ر et ز ont le même trait courbe qui descend sous la ligne. ر n'a pas de point ; ز a un point dessus. Ni l'une ni l'autre ne s'attache à la suivante.",
             ("بَرِيدٌ", "le courrier", "ر au milieu, sans point ; ي recommence un groupe."),
             "د et ذ (séance 5) restent posés sur la ligne ; ر et ز descendent dessous.",
             "Confusion fréquente : ز et ذ, qui ont toutes deux un point dessus. Regardez la ligne : ز descend, ذ reste posé.",
             "د et ذ, et les lettres qui ne s'attachent pas (séance 5).", "A-005"),
        aide(2, "ز, ذ, ج à l'oreille", "Trois sons proches pour une oreille française : ز se dit z, ذ se dit la langue entre les dents, ج se rapproche de « dj ».",
             ("زَوْجٌ", "un époux", "z au début, dj à la fin : zawjun."),
             "ز se dit comme le z de « zéro » ; ذ comme ث, mais la gorge vibre.",
             "Confusion fréquente : dire z pour ذ. Pour ذ, la langue avance un peu entre les dents.",
             "ث et ذ, la langue entre les dents (séances 3 et 5).", "A-005"),
    ],
    "album": {"titre": "Du pain chaud", "dessin": "piece",
              "ar": "خُبْزٌ حَارٌّ\nسَرِيرٌ جَدِيدٌ", "fr": "du pain chaud\nun lit neuf",
              "regle": "ر : pas de point\nز : un point dessus\nLes deux descendent sous la ligne\nNi l'une ni l'autre ne s'attache à la suivante",
              "schema": {"titre": "ر et ز", "branches": [
                  {"titre": "Sans point", "items": ["ر", "حَارٌّ"]},
                  {"titre": "Un point dessus", "items": ["ز", "خُبْزٌ"]},
                  {"titre": "Ne s'attachent pas à la suivante", "items": ["ا د ذ", "ر ز", "و"]}],
                  "trous": [[0, 0], [1, 0], [2, 1]]},
              "questions": [
                  qcm("Question globale : où se passe la scène ?", ["dans une pièce de la maison", "au marché", "à l'école"],
                      "Le texte parle de pain chaud et d'un lit neuf : c'est une pièce de la maison."),
                  qcm("Détail : comment est le pain ?", ["chaud", "froid", "neuf"], "حَارٌّ = chaud ; froid se dirait بَارِدٌ."),
                  qcm("Réemploi : quelle lettre finit خُبْزٌ ?", ["ز", "ر", "ذ"], "Le trait sous la ligne avec un point dessus : ز, khubzun.")]},
    "conseils": {
        "A006.lettres": "ر et ز : même trait sous la ligne ; regardez s'il y a un point dessus (ز) ou non (ر).",
        "A006.ecoute": "Distinguez z (ز, langue derrière les dents), dh (ذ, langue entre les dents) et dj (ج) : répétez les trois à voix haute (approximations)."},
    "glossaire": [("زَهْرَةٌ", "une fleur"), ("مَنْزِلٌ", "une demeure"), ("زَمِيلٌ", "un camarade"), ("تِلْمِيذٌ", "un élève"),
                  ("رَجُلٌ", "un homme"), ("سَرِيرٌ", "un lit"), ("كُرْسِيٌّ", "une chaise"), ("خُبْزٌ", "du pain"), ("حَارٌّ", "chaud"),
                  ("بَارِدٌ", "froid"), ("جَارٌ", "un voisin"), ("بَرِيدٌ", "le courrier"), ("زَوْجٌ", "un époux"), ("جِدَارٌ", "un mur"),
                  ("جَدِيدٌ", "neuf, nouveau"), ("بَحْرٌ", "la mer"), ("حِبْرٌ", "de l'encre"), ("ذَابَ", "il a fondu")],
    "items": {
        "A-006.e3.1": {"mots": ["ج", "ا", "ر"], "fr": "jārun : un voisin", "corrige": "جَارٌ : ج, ا, ر. Le a long s'écrit avec ا ; ر, sans point, finit le mot."},
        "A-006.e3.2": {"mots": ["ب", "ر", "ي", "د"], "fr": "barīdun : le courrier", "corrige": "بَرِيدٌ : ب, ر, ي, د. ر ne s'attache pas à ي ; le i long s'écrit avec ي."},
        "A-006.e4.1": {"audio": "جِدَارٌ", "modele": "جِدَارٌ", "fr": "indice : un mur"},
        "A-006.q7": {"audio": "زَوْجٌ", "rep": "زَوْجٌ", "fr": "indice : un époux"},
        "A-006.q8": {"audio": "بَحْرٌ", "rep": "بَحْرٌ", "fr": "indice : la mer"},
        "A-006.q5": {"consigne": "Que veut dire جَارٌ ?", "choix": ["un voisin", "un mur", "un époux"], "rep": 0}},
    "corriges": {
        "A-006.e0.1": "زَمِيلٌ commence par z, la langue derrière les dents : ز.",
        "A-006.e0.3": "رَجُلٌ a au milieu un son proche de « dj » : ج. On n'y entend ni z ni dh.",
        "A-006.e1.1": "ز se lit z ; ر est un r roulé ; ذ se dit la langue entre les dents.",
        "A-006.e1.2": "ر n'a aucun point ; ز et ذ ont un point dessus.",
        "A-006.e1.3": "Le premier trait descend sous la ligne et porte un point : ز.",
        "A-006.q1": "ز porte un point au-dessus ; ر n'en a pas.",
        "A-006.q2": "خُبْزٌ finit par z, la langue derrière les dents : ز.",
        "A-006.q5": "جَارٌ = un voisin ; un mur se dit جِدَارٌ, un époux زَوْجٌ.",
        "A-006.q7": "زَوْجٌ : ز, و, ج. z au début, puis w sans voyelle, puis j.",
        "A-006.q8": "بَحْرٌ : ب, ح, ر. ح sans point au milieu, ر sans point à la fin."},
}

# ------------------------------------------------------------------ A-007 : س ش, les nombres de 7 à 10
L["A-007"] = {
    "exemples_corriges": [
        {"notion": "س et ش : trois dents, avec ou sans points", "comp": "A007.lettres", "items": [
            ex("A-007", 1, "direct", "Quelle lettre termine دَرْسٌ « une leçon » ?", "دَرْسٌ", "une leçon", [
                "La dernière lettre a trois petites dents, puis une courbe sous la ligne.",
                "Elle n'a pas de point : c'est س (sīn), son s.",
                "ر avant elle ne s'attache pas : س est écrit seul, en entier."]),
            ex("A-007", 2, "variation", "Quelle lettre commence شَايٌ « du thé » ?", "شَايٌ", "du thé", [
                "La première lettre a trois dents, avec trois points dessus.",
                "C'est ش (shīn), son ch de « chat ».",
                "Elle s'attache à ا ; ا ne s'attache pas à ي."]),
            ex("A-007", 3, "contraste", "Comparez la première lettre de سَبَبٌ « une cause » et celle de شَرَابٌ « une boisson ».", "سَبَبٌ", "une cause", [
                "سَبَبٌ commence par trois dents sans point : س, son s.",
                "شَرَابٌ commence par les mêmes dents avec trois points dessus : ش, son ch.",
                "Piège fréquent : confondre ش et ث, qui ont aussi trois points. ث n'a pas de dents : son corps est horizontal."],
               contraste=("شَرَابٌ", "une boisson")),
        ]},
        {"notion": "س et ث : deux sons, deux formes", "comp": "A007.ecoute", "items": [
            ex("A-007", 4, "direct", "Quel son entend-on à la fin de جَرَسٌ « une cloche » ?", "جَرَسٌ", "une cloche", [
                "La dernière lettre est س : un s ordinaire, comme dans « sel ».",
                "La langue reste derrière les dents.",
                "On lit jarasun."]),
            ex("A-007", 5, "variation", "Quel son entend-on au début de ثَوْبٌ « un vêtement » ?", "ثَوْبٌ", "un vêtement", [
                "ث : la pointe de la langue entre les dents, sans que la gorge vibre.",
                "Ce n'est pas un s : l'air passe sur la langue avancée.",
                "On lit thawbun."]),
            ex("A-007", 6, "contraste", "Comparez le s de سَبَبٌ et le th de ثَلَاثَةٌ « trois ».", "سَبَبٌ", "une cause", [
                "سَبَبٌ commence par س : trois dents, son s, la langue derrière les dents.",
                "ثَلَاثَةٌ commence par ث : corps horizontal et trois points, la langue entre les dents.",
                "Piège fréquent : prononcer ث comme un s. Gardez la langue entre les dents (indication approchée, à relire par un arabophone)."],
               contraste=("ثَلَاثَةٌ", "trois")),
        ]},
    ],
    "a_toi": {"id": "A-007.t1", "forme": "ecrire", "consigne": "À vous : écrivez « une boisson » en touchant les lettres, de droite à gauche.",
              "fr": "une boisson", "rep": "شَرَابٌ", "comp": "A007.lettres",
              "indice": "Quatre lettres ; la première a trois dents.",
              "rappel": "س : trois dents, pas de point ; ش : trois dents et trois points dessus.",
              "correction": "شَرَابٌ : ش, ر, ا, ب. ش a trois points ; ر ne s'attache pas à ا.",
              "inedite": {"id": "A-007.t2", "forme": "qcm", "consigne": "Nouveau mot : par quel son commence سَرِيرٌ « un lit » ?",
                          "ar": "سَرِيرٌ", "choix": ["s, comme dans « sel »", "th, la langue entre les dents", "ch, comme dans « chat »"], "rep": 0,
                          "comp": "A007.lettres", "correction": "سَرِيرٌ commence par س : trois dents sans point, son s."}},
    "aides": [
        aide(1, "س et ش", "س et ش ont trois petites dents. س n'a pas de point ; ش a trois points dessus.",
             ("شَايٌ", "du thé", "Trois dents et trois points au début : ش, shāyun."),
             "Comme ب ت ث (séance 3) : un même corps, et les points font la différence.",
             "Confusion fréquente : ش et ث, qui ont toutes deux trois points. Cherchez les dents : ث n'en a pas.",
             "ب ت ث : lire une lettre à ses points (séance 3).", "A-003"),
        aide(2, "س et ث", "س est un s ordinaire. ث se dit la langue entre les dents. Leurs formes n'ont rien de commun.",
             ("جَرَسٌ", "une cloche", "s à la fin, la langue derrière les dents : jarasun."),
             "س : le s de « sel » ; ث : la langue avance entre les dents.",
             "Confusion fréquente : lire ث comme un s. Regardez la forme : sans dents, c'est ث.",
             "La lettre ث (séance 3).", "A-003"),
        aide(3, "Les nombres de 7 à 10", "Sept à dix : سَبْعَةٌ ٧, ثَمَانِيَةٌ ٨, تِسْعَةٌ ٩, عَشَرَةٌ ١٠. Retenez-les d'abord à l'oreille.",
             ("تِسْعَةٌ", "neuf", "ت au début, puis س : tis-ʿa-tun, ٩."),
             "١٠ s'écrit avec ١ suivi du zéro arabe ٠, un simple point.",
             "Confusion fréquente : سَبْعَةٌ (sept) et سِتَّةٌ (six), qui commencent tous deux par س.",
             "Les nombres de 1 à 6 (séance 3).", "A-003"),
    ],
    "album": {"titre": "Le plateau de thé", "dessin": "the",
              "ar": "شَايٌ حَارٌّ\nشَرَابٌ بَارِدٌ", "fr": "du thé chaud\nune boisson fraîche",
              "regle": "س : trois dents, pas de point\nش : trois dents, trois points dessus\nث : pas de dents, trois points",
              "schema": {"titre": "Trois dents ou pas", "branches": [
                  {"titre": "Trois dents, sans point", "items": ["س", "دَرْسٌ"]},
                  {"titre": "Trois dents, trois points", "items": ["ش", "شَايٌ"]},
                  {"titre": "Sans dents, trois points", "items": ["ث", "ثَوْبٌ"]}],
                  "trous": [[0, 0], [1, 0], [2, 0]]},
              "questions": [
                  qcm("Question globale : que trouve-t-on sur le plateau ?", ["deux boissons", "du pain et du lait", "un livre"],
                      "شَايٌ (du thé) et شَرَابٌ (une boisson) : deux boissons."),
                  qcm("Détail : comment est le thé ?", ["chaud", "froid", "neuf"], "حَارٌّ = chaud ; la boisson, elle, est بَارِدٌ (fraîche)."),
                  qcm("Réemploi : par quelle lettre commence شَايٌ ?", ["ش", "س", "ث"], "Trois dents et trois points dessus : ش, shāyun.")]},
    "conseils": {
        "A007.lettres": "س et ش : trois dents ; regardez s'il y a trois points dessus (ش). ث a trois points mais pas de dents.",
        "A007.ecoute": "s (س) se dit la langue derrière les dents ; th (ث) la langue entre les dents (approximation).",
        "A007.nombres": "Répétez les nombres dans l'ordre à voix haute : un oubli ne change pas le résultat de lecture."},
    "glossaire": [("سَمَكٌ", "du poisson"), ("شَجَرَةٌ", "un arbre"), ("الشَّمْسُ", "le soleil"), ("دَرْسٌ", "une leçon"),
                  ("شَايٌ", "du thé"), ("شَرَابٌ", "une boisson"), ("حَارٌّ", "chaud"), ("بَارِدٌ", "froid, frais"), ("جَرَسٌ", "une cloche"),
                  ("سَبَبٌ", "une cause"), ("شَرِبَ", "il a bu"), ("سَرِيرٌ", "un lit"), ("ثَوْبٌ", "un vêtement")],
    "items": {
        "A-007.e4.2": {"mots": ["س", "ب", "ب"], "fr": "sababun : une cause", "corrige": "سَبَبٌ : س, ب, ب. س sans point au début, puis deux fois ب."},
        "A-007.e5.2": {"audio": "شَرِبَ", "modele": "شَرِبَ", "fr": "indice : il a bu"},
        "A-007.q8": {"audio": "جَرَسٌ", "rep": "جَرَسٌ", "fr": "indice : une cloche"}},
    "corriges": {
        "A-007.e0.1": "سَمَكٌ commence par un s ordinaire, la langue derrière les dents : س.",
        "A-007.e0.3": "دَرْسٌ finit par un s ordinaire : س. Pour ث, la langue irait entre les dents.",
        "A-007.e1.2": "Trois dents et trois points au début : ش, son ch.",
        "A-007.e2.1": "خَمْسَةٌ ٥, سِتَّةٌ ٦, سَبْعَةٌ ٧, ثَمَانِيَةٌ ٨, تِسْعَةٌ ٩, عَشَرَةٌ ١٠ : répétez-les dans l'ordre.",
        "A-007.e3.1": "عَشَرَةٌ (ʿasharatun) = 10 : ١ suivi du zéro arabe ٠.",
        "A-007.e3.2": "ثَمَانِيَةٌ (thamāniyatun) = 8 : le nom commence par th, comme ث.",
        "A-007.e4.1": "شَايٌ : ش, ا, ي. ش a trois points ; le a long s'écrit avec ا.",
        "A-007.q1": "ش : trois dents et trois points. ث a trois points sans dents ; س a des dents sans points.",
        "A-007.q3": "سَبْعَةٌ = sept ; six se dit سِتَّةٌ, neuf se dit تِسْعَةٌ.",
        "A-007.q4": "عَشَرَةٌ = dix ; تِسْعَةٌ = neuf ; ثَمَانِيَةٌ = huit.",
        "A-007.q5": "ثَمَانِيَةٌ = huit ; trois se dit ثَلَاثَةٌ, deux se dit اثْنَانِ.",
        "A-007.q7": "شَايٌ : ش, ا, ي. Trois points sur les dents au début : ch.",
        "A-007.v3": "تِسْعَةٌ = neuf (٩) ; sept se dit سَبْعَةٌ, dix se dit عَشَرَةٌ.",
        "A-007.q8": "جَرَسٌ : ج, ر, س. ر ne s'attache pas à س ; س, sans point, finit le mot."},
}

for sid, d in L.items():
    appliquer(sid, d)
print("G3 lot 1 :", ", ".join(L))
