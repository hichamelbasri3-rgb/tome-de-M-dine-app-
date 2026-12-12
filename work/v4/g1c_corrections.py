"""Pilotes (12 décembre 2026) : chaque correction dit pourquoi, et un conseil par compétence dit comment réussir
une question semblable (arbitrage de l'utilisateur, point 4). Lettres à remettre en ordre de A-004 : mots entièrement
lisibles avec les lettres apprises (G1b). Rejouable."""
import json, os

DOSSIER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "app", "content", "fr", "seances")


def charger(sid):
    return json.load(open(os.path.join(DOSSIER, sid + ".json"), encoding="utf-8"))


def ecrire(s):
    with open(os.path.join(DOSSIER, s["id"] + ".json"), "w", encoding="utf-8") as f:
        json.dump(s, f, ensure_ascii=False, indent=2)
        f.write("\n")


def items(s):
    for e in s.get("exercices", []):
        yield from e["items"]
    yield from s.get("quiz", [])
    yield from (b for b in s.get("contenu", []) if b.get("t") == "verif")


CONSEILS = {
    "A-001": {
        "A001.sens": "Partez toujours de la droite : la première lettre d'un mot est celle de droite.",
        "A001.formes": "Regardez de quel côté la lettre est attachée (à droite, à gauche, des deux côtés, pas du tout) : c'est ce qui donne sa forme.",
        "A001.non_liees": "Repérez ا د ذ ر ز و : après elles, le mot se coupe et la lettre suivante prend sa forme de début.",
        "A001.liaison.apres_alif": "Après ا (ou د ذ ر ز و), écrivez la lettre suivante comme au début d'un mot.",
    },
    "A-002": {
        "A002.longues": "Regardez la lettre qui suit la voyelle : ا, و ou ي juste après rendent le son long (ā, ū, ī).",
        "A002.breves": "Regardez la place du petit signe : trait au-dessus = a, trait au-dessous = i, petit و au-dessus = u.",
        "A002.ay": "و ou ي avec un soukoun après une fatha ne s'allongent pas : on lit aw ou ay.",
        "A002.ecoute": "Écoutez la durée de la voyelle : un son long dure à peu près deux fois plus qu'un son bref.",
    },
    "A-004": {
        "A004.lettres": "ج ح خ ont le même corps : regardez le point (sous le corps, absent, au-dessus).",
        "A004.ecoute": "Comparez les trois débuts de son : jīm proche de « dj », ḥāʾ souffle sans frottement, khāʾ frottement au fond de la bouche (approximations).",
        "A004.signe": "Deux signes sur la dernière lettre = tanwine : deux fatha -an, deux kasra -in, deux damma -un.",
    },
    "B-001": {
        "B001.reponse": "Pour répondre, dites هَٰذَا puis le nom terminé par -un, sans verbe « être ».",
        "B001.question": "La question commence par مَا et se termine par ؟.",
        "B001.demonstratif": "هَٰذَا montre une chose proche ; rien ne s'écrit entre هَٰذَا et le nom.",
        "B001.tanwine": "Un nom sans الْـ se termine par deux damma, lues -un : كِتَابٌ = kitābun.",
        "B001.vocab": "Associez chaque mot à son image, puis dites-le à voix haute avant de répondre.",
        "B001.ecoute": "Écoutez d'abord le début du mot : la première syllabe suffit souvent à le reconnaître.",
        "B001.ancien": "Relisez les signes vus dans l'alphabet : voyelles, soukoun, chadda, tanwine.",
    },
    "B-006": {
        "B006.article.tanwine": "Avec الْـ, le nom perd son tanwine : كِتَابٌ devient الْكِتَابُ.",
        "B006.phrase.nominale": "Commencez par ce dont on parle (avec الْـ), puis l'information (sans الْـ).",
        "B006.vocabulaire": "Apprenez les adjectifs par paires de contraires : grand et petit, chaud et froid.",
        "B006.wa": "وَ s'attache au mot qui le suit ; chaque phrase garde son ordre : ce dont on parle, puis l'information.",
        "B006.ancien": "Revoyez هَٰذَا et la question مَا هَٰذَا؟ des séances 17 et 18.",
    },
}

CORRIGES = {
    "A-001.e3.1": "بَابٌ : ب, ا, ب. ب s'attache à ا ; ا ne s'attache jamais à la lettre qui suit, donc le second ب reste seul.",
    "A-001.e3.2": "دَرْسٌ : د, ر, س. د et ر ne s'attachent pas à la lettre suivante : les trois lettres restent séparées.",
    "A-002.e1.1": "بُو se lit bū : la damma suivie de و donne un u long. بُ seul est un u bref ; بِي se lit bī.",
    "A-002.e1.3": "بَا se lit bā : la fatha suivie de ا donne un a long. بَ seul est un a bref ; بُو se lit bū.",
    "A-002.e2.1": "On entend bā, un a long : il s'écrit avec ا après la fatha (بَا). bū s'écrirait بُو et bī s'écrirait بِي.",
    "A-002.e2.2": "On entend bī, un i long : il s'écrit avec ي après la kasra (بِي). bā s'écrirait بَا et bū s'écrirait بُو.",
    "A-002.e3.1": "Oui : dans سُوقٌ, la damma suivie de و donne sū, un u long.",
    "A-002.e3.3": "Oui : dans تِينٌ, la kasra suivie de ي donne tī, un i long.",
    "A-002.q1": "ا (alif) allonge le son a : بَ se lit ba, بَا se lit bā. و allonge u, ي allonge i.",
    "A-002.q2": "ي (yāʾ) allonge le son i : بِ se lit bi, بِي se lit bī. ا allonge a, و allonge u.",
    "A-002.q3": "و (wāw) allonge le son u : بُ se lit bu, بُو se lit bū. ا allonge a, ي allonge i.",
    "A-002.q5": "بِي se lit bī : la kasra donne i, et ي après elle l'allonge. Sans ي, بِ se lirait bi.",
    "A-002.q6": "Oui : بَابٌ se lit bābun ; la fatha du premier ب suivie de ا donne un a long.",
    "A-002.q7": "بَابٌ : ب, ا, ب. On entend bā, un a long : il s'écrit avec ا après le premier ب.",
    "A-004.e0.4": "جَمَلٌ commence par ج : un point sous le corps. خ a son point au-dessus ; ح n'en a pas.",
    "A-004.e3.2": "Les deux kasra ـٍ se lisent -in : bikhayrin. Une seule kasra se lirait -i ; deux damma se liraient -un.",
    "A-004.q7": "حَبِيبٌ : ح, ب, ي, ب. Le premier son est ḥāʾ, lettre sans point ; le i long s'écrit avec ي.",
    "A-004.q8": "خَابَ : خ, ا, ب. Le premier son est khāʾ, point au-dessus ; le a long s'écrit avec ا.",
    "B-001.e1.1": "Meubles : سَرِيرٌ, كُرْسِيٌّ, مَكْتَبٌ (on dort, on s'assoit ou on travaille dessus). Objets : قَلَمٌ, مِفْتَاحٌ, كِتَابٌ (on les tient à la main).",
    "B-001.q8": "مَا هَٰذَا؟ هَٰذَا كُرْسِيٌّ. La question commence par مَا ; la réponse reprend هَٰذَا, suivi du nom, sans verbe « être ».",
    "B-006.e2.1": "كَبِيرٌ (grand) a pour contraire صَغِيرٌ (petit). جَدِيدٌ (neuf) et نَظِيفٌ (propre) parlent d'autre chose.",
    "B-006.e2.2": "حَارٌّ (chaud) a pour contraire بَارِدٌ (froid). مَكْسُورٌ (cassé) et قَدِيمٌ (ancien) ne parlent pas de température.",
    "B-006.e2.3": "جَالِسٌ (assis) a pour contraire وَاقِفٌ (debout). مَفْتُوحٌ (ouvert) et وَسِخٌ (sale) parlent d'autre chose.",
    "B-006.e2.5": "قَدِيمٌ (ancien) a pour contraire جَدِيدٌ (neuf). كَبِيرٌ (grand) et بَارِدٌ (froid) parlent d'autre chose.",
    "B-006.e7.1": "بَارِدٌ (bāridun, froid) : ب, ا, ر, د. Le a long après ب s'écrit avec ا.",
    "B-006.e7.2": "جَدِيدٌ (jadīdun, neuf) : ج, د, ي, د. Le i long s'écrit avec ي.",
    "B-006.e8.2": "الْخُبْزُ حَارٌّ وَاللَّبَنُ بَارِدٌ. Chaque phrase commence par ce dont on parle (avec الْـ), puis l'information (sans الْـ) ; وَ relie les deux phrases.",
}
# A-004 : lettres à remettre en ordre, mots entièrement lisibles avec ا و ي ب ت ث ج ح خ (relevé, Tome 1)
ORDRE = {
    "A-004.e4.1": {"mots": ["ج", "و", "ا", "ب"], "fr": "jawābun : une réponse", "corrige": "جَوَابٌ : ج, و, ا, ب. On entend j, puis w, puis le a long écrit avec ا, puis b."},
    "A-004.e4.2": {"mots": ["ي", "ب", "ح", "ث"], "fr": "yabḥathu : il cherche", "corrige": "يَبْحَثُ : ي, ب, ح, ث. Le ḥ est la lettre sans point ; th s'écrit avec trois points (ث)."},
}

for sid, conseils in CONSEILS.items():
    s = charger(sid)
    s["conseils"] = conseils
    for it in items(s):
        if it.get("id") in CORRIGES:
            it["explication" if "explication" in it and "corrige" not in it else "corrige"] = CORRIGES[it["id"]]
        if it.get("id") in ORDRE:
            it.update(ORDRE[it["id"]])
    ecrire(s)
print("corrections et conseils : %d séances, %d corrections, %d ordres" % (len(CONSEILS), len(CORRIGES), len(ORDRE)))
