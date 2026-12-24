"""MAD-016 : ponctuation des corrigés. Point arabe retiré au milieu d'une phrase française ; « Ne confondez pas » écrit en phrases.
Lancer : python3 -I work/mad016_ponctuation.py (sans effet la deuxième fois)"""
import glob, json, os, re
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "app/content/fr/seances")
POINT = {"aucun point": "n'a aucun point", "un point au-dessus de la courbe": "a un point au-dessus de la courbe", "un point à l’intérieur de la courbe": "a un point à l'intérieur de la courbe"}
def confusion(m):
    return "Ne confondez pas : " + " ; ".join(f"{l} {POINT[x]}" for l, x in re.findall(r"([\u0621-\u064A]) : ([^.]+)\.", m.group(0))) + "."
for p in sorted(glob.glob(f"{D}/*.json")):
    t = open(p, encoding="utf-8").read(); n = t
    if os.path.basename(p)[0] == "B": n = re.sub(r"([\u0600-\u06FF])\.(?=,| =| est | devient | dit | et )", r"\1", n)
    n = re.sub(r"Ne confondez pas : [\u0621-\u064A] : [^\"]*?\. ; [\u0621-\u064A] : [^.\"]*\.", confusion, n)
    n = n.replace("z au début, puis w sans voyelle, puis j.", "z au début, puis w sans voyelle, puis dj.")
    if n != t: json.loads(n); open(p, "w", encoding="utf-8").write(n)
