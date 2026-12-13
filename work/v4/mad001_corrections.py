# MAD-001 (audit d'Astra, 13 décembre 2026) : corrections du contenu des pilotes, F3 à F5.
# Rejouable : python3 -I work/v4/mad001_corrections.py (écrit les séances, puis lancer scripts/build_contenu.py).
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
    raise KeyError(iid)


# F3 : l'essai seul (t2) fait produire, sans donner la suite des lettres ; t1 reste guidé, la reconnaissance reste en amont.
A001_T2 = {
    "id": "A-001.t2", "forme": "ordre", "comp": "A001.liaison.apres_alif",
    "consigne": "Sans modèle : recomposez kitābun « un livre », vu dans les exemples, avec deux morceaux. Deux assemblages sont possibles ; un seul respecte la coupure.",
    "fr": "un livre", "mots": ["كِتَا", "بٌ"], "pieges": ["كِتَ", "ابٌ"],
    "correction": "كِتَا · بٌ : ت s'attache à ا ; ا ne s'attache pas à la lettre suivante. La coupure vient donc après ا, et ب commence un nouveau groupe. Dans كِتَ, ت a sa forme de fin : il ne pourrait plus s'attacher à ا.",
}
A002_T2 = {
    "id": "A-002.t2", "forme": "ecrire", "comp": "A002.longues", "mode": "vocalisation",
    "consigne": "Sans modèle : écrivez nū, le début de nūrun « la lumière ». Touchez la lettre nūn ن, sa voyelle, puis la lettre qui allonge le son.",
    "fr": "nū (long)", "rep": "نُو", "pieges": ["ي", "ا", "َ", "ِ"],
    "correction": "نُو : damma sur ن (u), puis و sans signe : le u devient long, nū. Avec ي on lirait nī, avec ا nā.",
}
A004_T2 = {
    "id": "A-004.t2", "forme": "ecrire", "comp": "A004.signe", "mode": "vocalisation",
    "consigne": "Sans modèle : écrivez ḥajarun « une pierre » avec ses voyelles. Les lettres sont ḥāʾ, jīm, rāʾ ; à vous de placer chaque signe.",
    "fr": "ḥajarun", "rep": "حَجَرٌ", "pieges": ["ٍ", "ً"],
    "correction": "حَجَرٌ : fatha sur ح (ḥa), fatha sur ج (ja), puis deux damma sur ر : -run. Deux damma = -un ; deux kasra = -in ; deux fatha = -an.",
}

# F4 : le corrigé d'écoute explique le mot distinctif entendu, pas seulement la traduction.
B001_E2 = {
    "B-001.e2.1": "On entend هَٰذَا, puis sarīrun : c'est le mot qui change d'une phrase à l'autre. سَرِيرٌ = un lit. هَٰذَا سَرِيرٌ. = C'est un lit.",
    "B-001.e2.2": "On entend هَٰذَا, puis qalamun : c'est le mot qui change d'une phrase à l'autre. قَلَمٌ = un stylo. هَٰذَا قَلَمٌ. = C'est un stylo.",
    "B-001.e2.3": "On entend هَٰذَا, puis masjidun : c'est le mot qui change d'une phrase à l'autre. مَسْجِدٌ = une mosquée. هَٰذَا مَسْجِدٌ. = C'est une mosquée.",
}

# F5 : le repère de la dictée suit la place de la lettre dans le mot (début ou milieu).
A004_E5 = {
    "A-004.e5.1": "جَيْبٌ : jīm au début (proche de « dj »), puis yāʾ avec soukoun (ay), puis bāʾ avec -un. Le son du début est ج : point sous le corps.",
    "A-004.e5.2": "تَحْتَ : تَ + حْ + تَ. Au milieu, ḥāʾ est un souffle sans frottement : ح, sans point, avec soukoun. Le mot commence et finit par تَ.",
}
A004_CONSEIL = "Repérez où est le son : au début (جَيْبٌ : jīm, proche de « dj ») ou au milieu (تَ + حْ + تَ : ḥāʾ, souffle sans frottement). khāʾ frotte au fond de la bouche (approximations, à relire)."


def main():
    s = charger("A-001"); s["a_toi"]["inedite"] = A001_T2; ecrire("A-001", s)
    s = charger("A-002"); s["a_toi"]["inedite"] = A002_T2; ecrire("A-002", s)
    s = charger("A-004"); s["a_toi"]["inedite"] = A004_T2
    for iid, t in A004_E5.items():
        item(s, iid)["explication"] = t
    s["conseils"]["A004.ecoute"] = A004_CONSEIL
    ecrire("A-004", s)
    # MAD-002 (décision du 13 décembre 2026) : B-005 en deux jours, coupure après les exemples corrigés.
    s = charger("B-005"); s["jours"] = 2; ecrire("B-005", s)
    s = charger("B-001")
    for iid, t in B001_E2.items():
        item(s, iid)["corrige"] = t
    ecrire("B-001", s)
    print("MAD-001 : A-001, A-002, A-004, B-001 écrites")


if __name__ == "__main__":
    main()
