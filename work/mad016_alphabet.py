"""MAD-016 : fiches de l'alphabet : accents français manquants, lettres vraiment proches par la forme.
Lancer : python3 -I work/mad016_alphabet.py"""
import json, os
P = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "app/content/fr/alphabet.json")
d = json.load(open(P, encoding="utf-8"))
FR = {"cheikh, homme age ou savant": "cheikh, homme âgé ou savant", "chez, aupres de": "chez, auprès de", "freres (pluriel)": "frères",
      "il a demande": "il a demandé", "il a memorise": "il a mémorisé", "il a pose": "il a posé", "il est entre": "il est entré",
      "le Prophete": "le Prophète", "le medecin": "le médecin", "ou ?": "où ?", "quelqu'un ; (apres negation) personne": "quelqu'un ; personne (après une négation)"}
FORME = {"ا": "ل", "ل": "اك", "ك": "ل", "م": "", "ن": "بتثي", "ه": "", "و": "فق", "ي": "بتثن"}
for x in d["lettres"]:
    for m in x["mots"]: m["fr"] = FR.get(m["fr"], m["fr"])
    if x["lettre"] in FORME: x["confusions"]["forme"] = list(FORME[x["lettre"]])
json.dump(d, open(P, "w", encoding="utf-8"), ensure_ascii=False, indent=1); open(P, "a", encoding="utf-8").write("\n")
