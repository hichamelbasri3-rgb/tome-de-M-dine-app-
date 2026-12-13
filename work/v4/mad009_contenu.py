# MAD-009 (ordre d'Astra, 13 décembre 2026) : pilotes pédagogiques A-004 et B-001, A-001.q3 et q5.
# Rejouable : python3 -I work/v4/mad009_contenu.py [2], puis python3 -I scripts/build_contenu.py.
# Tout le texte arabe est fait de mots déjà relevés dans les séances (حَالٌ, خَالٌ, قَلَمٌ…) ou de syllabes d'écriture.
import json
import pathlib

SEANCES = pathlib.Path(__file__).resolve().parents[2] / "app" / "content" / "fr" / "seances"


def charger(sid):
    return json.loads((SEANCES / f"{sid}.json").read_text(encoding="utf-8"))


def ecrire(sid, s):
    (SEANCES / f"{sid}.json").write_text(json.dumps(s, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def item(s, iid):
    for g in s["exercices"]:
        for it in g["items"]:
            if it.get("id") == iid:
                return it
    for q in s["quiz"]:
        if q.get("id") == iid:
            return q
    raise KeyError(iid)


def sans(liste, cle, valeur):
    return [x for x in liste if x.get(cle) != valeur]


# ---------- A-004 ----------
DIFF_HKH = "ح : l'air passe, la gorge serrée, sans aucun frottement. خ : l'air frotte au fond de la bouche (raclé, sans vibration)."
CONTRASTE = {"t": "contraste", "titre": "Entendre ح et خ",
             "fr": "Écoutez chaque paire, normalement puis lentement, et répétez. Même voyelle, même longueur : seule la consonne change. " + DIFF_HKH,
             "paires": [["حَ", "خَ"], ["حِ", "خِ"], ["حَالٌ", "خَالٌ"]]}
NOTION3 = {"notion": "Entendre ح et خ", "comp": "A004.ecoute", "items": [
    {"id": "A-004.x7", "sorte": "direct", "consigne": "Écoutez حَ puis خَ : qu'est-ce qui change ?", "ar": "حَ", "fr": "ḥa",
     "raisonnement": ["Les deux syllabes ont la même voyelle a, brève.", "حَ : souffle serré dans la gorge, sans frottement.", "خَ : l'air frotte au fond de la bouche. À l'écrit, seul le point au-dessus les distingue."],
     "contraste": {"ar": "خَ", "fr": "kha"}},
    {"id": "A-004.x8", "sorte": "variation", "consigne": "Même comparaison avec la voyelle i : حِ puis خِ.", "ar": "حِ", "fr": "ḥi",
     "raisonnement": ["La voyelle change (i), la consonne garde son caractère.", "حِ reste un souffle lisse ; خِ garde son frottement, même devant i.", "Écoutez le début de la syllabe, pas la voyelle : c'est là que tout se joue."],
     "contraste": {"ar": "خِ", "fr": "khi"}},
    {"id": "A-004.x9", "sorte": "contraste", "consigne": "Deux mots qui ne diffèrent que par ce son : حَالٌ et خَالٌ.", "ar": "حَالٌ", "fr": "un état",
     "raisonnement": ["حَالٌ et خَالٌ ont les mêmes lettres, sauf la première.", "Le souffle lisse donne ḥālun « un état » ; le frottement donne khālun « un oncle maternel ».", "Se tromper de son change le mot : c'est pourquoi on s'entraîne d'abord sur des syllabes."],
     "contraste": {"ar": "خَالٌ", "fr": "un oncle maternel"}},
]}
# Après une erreur : réécouter les deux sons, la différence expliquée, puis un autre exemple (variante).
def comparer(a, b):
    return {"paires": [[a, b]], "fr": DIFF_HKH}

ECOUTE_GUIDEE = {"forme": "ecoute", "consigne": "Écoute guidée : ح se souffle sans frottement, خ frotte au fond de la bouche. Écoutez la syllabe, puis choisissez.",
                 "items": [
                     {"id": "A-004.e6.1", "audio": "خَ", "choix": ["خَ", "حَ"], "rep": 0, "comp": "A004.ecoute", "mot": "خ",
                      "corrige": "خَ : on entend le frottement au début, puis a.", "compare": comparer("خَ", "حَ"),
                      "variante": {"audio": "خَا", "choix": ["خَا", "حَا"], "rep": 0, "corrige": "خَا : frottement, puis a long.", "compare": comparer("خَا", "حَا")}},
                     {"id": "A-004.e6.2", "audio": "حِ", "choix": ["خِ", "حِ"], "rep": 1, "comp": "A004.ecoute", "mot": "ح",
                      "corrige": "حِ : souffle lisse, sans frottement, puis i.", "compare": comparer("حِ", "خِ"),
                      "variante": {"audio": "حِي", "choix": ["خِي", "حِي"], "rep": 1, "corrige": "حِي : souffle lisse, puis i long.", "compare": comparer("حِي", "خِي")}}]}
ECOUTE_SEULE = {"forme": "ecoute", "consigne": "Sans modèle : écoutez une syllabe nouvelle, puis choisissez la lettre du début.",
                "items": [
                    {"id": "A-004.e7.1", "audio": "خُ", "choix": ["ح", "خ", "ج"], "rep": 1, "comp": "A004.ecoute", "mot": "خ",
                     "corrige": "خُ : frottement au fond de la bouche, puis u : c'est خ, point au-dessus.", "compare": comparer("خُ", "حُ"),
                     "variante": {"audio": "خُو", "choix": ["ح", "خ", "ج"], "rep": 1, "corrige": "خُو : frottement, puis u long : خ.", "compare": comparer("خُو", "حُو")}},
                    {"id": "A-004.e7.2", "audio": "حُ", "choix": ["ح", "خ", "ج"], "rep": 0, "comp": "A004.ecoute", "mot": "ح",
                     "corrige": "حُ : souffle lisse, sans frottement ni « dj » : c'est ح, sans point.", "compare": comparer("حُ", "خُ"),
                     "variante": {"audio": "حُو", "choix": ["ح", "خ", "ج"], "rep": 0, "corrige": "حُو : souffle lisse, puis u long : ح.", "compare": comparer("حُو", "خُو")}}]}
DICTEE_SYLLABE = {"forme": "ecrire", "consigne": "Dictée de syllabe : écoutez, puis écrivez la lettre et sa voyelle.",
                  "items": [{"id": "A-004.e8.1", "audio": "خِ", "rep": "خِ", "mode": "vocalisation", "pieges": ["ح", "ج", "َ", "ُ"], "comp": "A004.ecoute",
                             "fr": "une syllabe (lettre + voyelle)",
                             "corrige": "خِ : le frottement donne خ (point au-dessus) ; la voyelle i est une kasra, sous la lettre."}]}


def a004_sons():
    # Étape 2 : comparaison ح/خ dans la leçon, mot modèle de chaque lettre (séries Nom / Son / Mot).
    s = charger("A-004")
    c = [b for b in s["contenu"] if b.get("t") != "contraste"]
    i = next(k for k, b in enumerate(c) if b.get("t") == "exemple" and b.get("ar") == "جَ حَ خَ")
    c.insert(i + 1, CONTRASTE)
    mots = {"ج": "جَيْبٌ", "ح": "حَالٌ", "خ": "خَالٌ"}  # mot modèle de chaque lettre (sons intégrés)
    for b in c:
        if b.get("t") == "formes" and b["formes"][0] in mots:
            b["mot"] = mots[b["formes"][0]]
    s["contenu"] = c
    ecrire("A-004", s)


def a004():
    # Étape 3 : exemples, écoute guidée puis sans modèle, dictée de syllabe, réécoute comparée après erreur.
    s = charger("A-004")
    s["exemples_corriges"] = [n for n in s["exemples_corriges"] if n["notion"] != NOTION3["notion"]] + [NOTION3]
    ex = [g for g in s["exercices"] if not any(it.get("id", "").startswith(("A-004.e6.", "A-004.e7.", "A-004.e8.")) for it in g["items"])]
    k = next(n for n, g in enumerate(ex) if g["forme"] == "ecoute")
    ex[k:k] = [ECOUTE_GUIDEE, ECOUTE_SEULE]  # guidée, puis sans modèle, avant les mots entendus
    ex.append(DICTEE_SYLLABE)
    s["exercices"] = ex
    # Cohérence pour le débutant : la fiche de ح disait « gorge ouverte », la fiche de lettre et l'explication ح/خ « gorge serrée ».
    for bl in s["contenu"]:
        if bl.get("t") == "formes" and bl["formes"][0] == "ح":
            bl["fr"] = "h soufflé du fond de la gorge, qui se serre un peu, sans raclement ; pas de point"
    e11, e12 = item(s, "A-004.e1.1"), item(s, "A-004.e1.2")
    e11["compare"], e12["compare"] = comparer("خَالٌ", "حَالٌ"), comparer("حَالٌ", "خَالٌ")
    e11["variante"] = {"audio": "خَا", "choix": ["خَا", "حَا"], "rep": 0, "corrige": "خَا : frottement au début : خ.", "compare": comparer("خَا", "حَا")}
    e12["variante"] = {"audio": "حَا", "choix": ["حَا", "خَا"], "rep": 0, "corrige": "حَا : souffle lisse au début : ح.", "compare": comparer("حَا", "خَا")}
    # Dictées : des tuiles qui ne trahissent pas la réponse (les trois lettres au même corps sont toujours proposées).
    item(s, "A-004.q7")["pieges"] = ["خ", "ج"]
    item(s, "A-004.q8")["pieges"] = ["ح", "ج"]
    ecrire("A-004", s)


# ---------- B-001 ----------
MONTRER = {"forme": "oral", "consigne": "Un objet, une phrase : écoutez le modèle, répétez-le à voix haute, puis comparez.",
           "items": [
               {"id": "B-001.e10.1", "img": "🖊️", "fr": "On vous montre un stylo. Écoutez, puis répétez : « C'est un stylo. »", "modele": "هَٰذَا قَلَمٌ.", "comp": "B001.reponse",
                "corrige": "هَٰذَا montre l'objet proche ; قَلَمٌ le nomme ; la fin -un veut dire « un »."},
               {"id": "B-001.e10.2", "img": "📖", "question": "مَا هَٰذَا؟", "fr": "Autre objet : on vous montre un livre. Répondez à voix haute (ou sur papier).", "debuts": ["هَٰذَا …"],
                "modele": "هَٰذَا كِتَابٌ.", "comp": "B001.reponse",
                "corrige": "Même phrase, autre objet : seul le nom change. هَٰذَا كِتَابٌ."}]}
INVERSER = {"forme": "libre", "consigne": "Inversez les rôles : au clavier arabe ou sur papier, puis comparez avec le modèle.",
            "items": [
                {"id": "B-001.e11.1", "img": "🔑", "fr": "C'est vous qui tenez la clé et qui demandez : « Qu'est-ce que c'est ? »", "modele": "مَا هَٰذَا؟", "mode": "lettres", "comp": "B001.question",
                 "explication": "مَا demande « quoi ? », هَٰذَا désigne l'objet proche, et le point d'interrogation arabe ؟ est retourné. On ne met pas de verbe « être »."},
                {"id": "B-001.e11.2", "img": "🪑", "fr": "On vous répond pour un autre objet connu : « C'est une chaise. » Écrivez cette réponse.", "modele": "هَٰذَا كُرْسِيٌّ.", "mode": "lettres", "comp": "B001.reponse",
                 "explication": "La réponse reprend هَٰذَا puis le nom de l'objet, avec sa fin : كُرْسِيٌّ (chadda sur ي, puis -un)."}]}


def b001():
    s = charger("B-001")
    ex = [g for g in s["exercices"] if not any(it.get("id", "").startswith(("B-001.e10.", "B-001.e11.")) for it in g["items"])]
    s["exercices"] = [MONTRER, INVERSER] + ex  # la suite d'objets ouvre l'entraînement
    ecrire("B-001", s)


# ---------- A-001 ----------
# q3 et q5 ne dictent plus l'ordre des lettres : on repère la coupure de liaison dans des mots déjà vus, et c'est elle qui est jugée.
A001_Q3 = {"forme": "ordre", "id": "A-001.q3", "comp": "A001.liaison.apres_alif",
           "consigne": "Recomposez bābun « une porte », vu dans la leçon, avec deux morceaux. Deux assemblages sont possibles ; un seul respecte la liaison.",
           "fr": "une porte", "mots": ["بَا", "بٌ"], "pieges": ["بَ", "ابٌ"],
           "corrige": "بَا · بٌ : ب s'attache à ا, mais ا ne s'attache jamais à la lettre suivante. La coupure vient après ا ; le dernier ب commence un nouveau groupe. Dans بَ · ابٌ, ب serait seule alors qu'elle s'attache à ا."}
A001_Q5 = {"forme": "qcm", "id": "A-001.q5", "comp": "A001.non_liees",
           "consigne": "Dans دَرْسٌ « une leçon », combien de groupes de lettres attachées voyez-vous ?", "ar": "دَرْسٌ",
           "choix": ["3", "2", "1"], "rep": 0,
           "corrige": "3 groupes : د ne s'attache pas à ر, et ر ne s'attache pas à س. Après د et après ر, il y a toujours une coupure."}

# q7 (forme du dernier ب de بَابٌ) faisait doublon avec le nouveau q3 : il devient la 2e production exigée au quiz d'écriture,
# un transfert sur un mot de la séance non travaillé (بَرْدٌ, glossaire) où la mauvaise coupe se voit (ب seule au lieu de liée).
# Avec دَرْسٌ, دَارٌ ou وَرْدٌ, les deux coupes s'affichent pareil : la coupure n'y serait pas jugée.
A001_Q7 = {"forme": "ordre", "id": "A-001.q7", "comp": "A001.non_liees",
           "consigne": "Mot nouveau, mêmes règles : recomposez bardun « le froid » avec deux morceaux. Un seul assemblage respecte les liaisons.",
           "fr": "le froid", "mots": ["بَرْ", "دٌ"], "pieges": ["بَ", "رْدٌ"],
           "corrige": "بَرْ · دٌ : ب s'attache à ر ; ر ne s'attache jamais à la lettre suivante, donc la coupure vient après ر et د reste seule. Dans بَ · رْدٌ, ب serait seule alors qu'elle s'attache à ر."}


def a001():
    s = charger("A-001")
    neuf = {"A-001.q3": A001_Q3, "A-001.q5": A001_Q5, "A-001.q7": A001_Q7}
    s["quiz"] = [neuf.get(q["id"], q) for q in s["quiz"]]
    ecrire("A-001", s)


if __name__ == "__main__":
    import sys
    a004_sons()
    if sys.argv[1:] != ["2"]:  # « 2 » : seulement l'étape 2
        a004(); b001(); a001()
    print("séances écrites")
