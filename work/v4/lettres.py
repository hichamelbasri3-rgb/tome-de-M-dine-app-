"""V4, lot 5D : fiches des lettres complétées dans app/content/fr/alphabet.json.
- nom_ar : nom vocalisé de la lettre (métalangue, exception J8 : hors relevé, « à relire » par un arabophone) ;
- mots : la lettre au début, au milieu et à la fin d'un mot, mots pris dans le relevé (livres de langue du Tome 1 d'abord),
  avec « i » = position de la lettre dans le mot vocalisé (pour la souligner) ;
- confusions : lettres proches par le son (paires du livre audio T2 et ordres V4) ou par la forme (même famille).
Rejouable. usage : python3 -I work/v4/lettres.py && python3 -I scripts/build_contenu.py
"""
import json
import os
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(RACINE, "scripts"))
import build_contenu as B  # noqa: E402

ALPHA = os.path.join(RACINE, "app", "content", "fr", "alphabet.json")
NOMS = {"ا": "أَلِفٌ", "ب": "بَاءٌ", "ت": "تَاءٌ", "ث": "ثَاءٌ", "ج": "جِيمٌ", "ح": "حَاءٌ", "خ": "خَاءٌ", "د": "دَالٌ", "ذ": "ذَالٌ",
        "ر": "رَاءٌ", "ز": "زَايٌ", "س": "سِينٌ", "ش": "شِينٌ", "ص": "صَادٌ", "ض": "ضَادٌ", "ط": "طَاءٌ", "ظ": "ظَاءٌ", "ع": "عَيْنٌ",
        "غ": "غَيْنٌ", "ف": "فَاءٌ", "ق": "قَافٌ", "ك": "كَافٌ", "ل": "لَامٌ", "م": "مِيمٌ", "ن": "نُونٌ", "ه": "هَاءٌ", "و": "وَاوٌ",
        "ي": "يَاءٌ", "ء": "هَمْزَةٌ"}
# Paires de sons proches : livre audio du T2 (onze paires, relevé T2-AUDIO-PAIRES-INTRO) et contrastes des ordres V4 (5E).
PAIRES = [("ع", "ء"), ("ك", "ق"), ("خ", "ح"), ("ح", "ه"), ("ذ", "ظ"), ("د", "ض"), ("ت", "ط"), ("س", "ص"), ("ذ", "ز"), ("ث", "س"), ("ذ", "د")]
LANGUE = ("T1-ECR", "T1-GRAM", "T1-LECT", "T1-EXPR", "T2-GRAM", "T2-LECT", "T2-EXPR")
HARAKAT = set("ًٌٍَُِّْٰ")
# La hamza s'écrit sur un support ; l'alif commence par une hamza en début de mot : on cherche ces formes-là.
FORMES = {"ء": "ءأإؤئ", "ا": "ا"}


def positions(ar):
    """indices des lettres de base (sans signes) dans le mot vocalisé"""
    return [i for i, c in enumerate(ar) if c not in HARAKAT and c != "ـ"]


def choisir(lettre, banque, deja):
    formes = FORMES.get(lettre, lettre)
    meilleurs = {}
    for e in banque:
        ar = e["ar"]
        # noms propres exclus (exemples à valeur générale), et tout mot religieux refusé par le contrôle (سورة)
        if " " in ar or not e.get("premiere", "").startswith(LANGUE) or not e.get("fr") or any("propre" in c for c in e.get("cat", [])) or B.squelette(ar) in ("سورة", "نبي"):
            continue
        if B.lettres_sans_haraka(ar) or ar in deja:
            continue
        pos = positions(ar)
        if not 3 <= len(pos) <= 6:
            continue
        lettres = [ar[i] for i in pos]
        # « fin » = dernière lettre écrite (forme finale) : un mot en ة ou ى ne montre pas la forme finale de la lettre d'avant
        places = []
        if lettres[0] in formes and lettre != "ا":
            places.append(("debut", pos[0]))
        milieu = [k for k in range(1, len(lettres) - 1) if lettres[k] in formes]
        if milieu:
            places.append(("milieu", pos[milieu[0]]))
        if len(lettres) > 1 and lettres[-1] in formes:
            places.append(("fin", pos[-1]))
        cle = (0 if e["premiere"].startswith("T1") else 1, -e.get("n", 0), len(pos))
        for place, i in places:
            if place not in meilleurs or cle < meilleurs[place][0]:
                meilleurs[place] = (cle, {"place": place, "ar": ar, "fr": e["fr"][0], "i": i})
    return [meilleurs[p][1] for p in ("debut", "milieu", "fin") if p in meilleurs]


def main():
    banque = json.load(open(os.path.join(RACINE, "inventaire", "banque_tout.json"), encoding="utf-8"))["entrees"]
    a = json.load(open(ALPHA, encoding="utf-8"))
    familles = {l: f for f in a["familles"] for l in f["lettres"].split()}
    for x in a["lettres"]:
        l = x["lettre"]
        x["nom_ar"] = NOMS[l]
        x["mots"] = choisir(l, banque, set())
        son = [b if a_ == l else a_ for a_, b in PAIRES if l in (a_, b)]
        forme = [y for y in familles.get(l, {}).get("lettres", "").split() if y != l]
        x["confusions"] = {"son": sorted(set(son)), "forme": forme}
        manque = {"debut", "milieu", "fin"} - {m["place"] for m in x["mots"]}
        print(l, x["nom_ar"], " | ".join("%s %s" % (m["place"], m["ar"]) for m in x["mots"]), ("(manque : %s)" % ", ".join(sorted(manque))) if manque else "")
    with open(ALPHA, "w", encoding="utf-8") as f:
        json.dump(a, f, ensure_ascii=False, indent=1)
        f.write("\n")


if __name__ == "__main__":
    main()
