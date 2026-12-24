"""MAD-016 : retouches après lecture à l'écran (premier écran allégé, conseils recentrés).
Lancer une seule fois, après mad016_seances_a.py : python3 -I work/mad016_retouches.py"""
import json, os
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "app/content/fr/seances")
def modifier(n, *paires):
    p = f"{D}/{n}.json"; t = open(p, encoding="utf-8").read()
    for a, b in paires: assert t.count(a) == 1, (n, a, t.count(a)); t = t.replace(a, b)
    json.loads(t); open(p, "w", encoding="utf-8").write(t)
modifier("A-001",
    ("Les voyelles brèves sont de petits signes au-dessus ou au-dessous des lettres. Ils sont écrits partout dans le Tome 1, puis retirés peu à peu : toucher un mot les fait réapparaître.", "Les voyelles brèves sont de petits signes, posés au-dessus ou au-dessous des lettres."),
    ("Partez toujours de la droite : la première lettre d'un mot est celle de droite.", "Retenez trois repères : on part de la droite, il y a 28 lettres, et les voyelles brèves sont de petits signes."))
modifier("A-003", ("Réécoutez chaque nom de nombre en regardant son chiffre : un oubli ne change pas le résultat de lecture.", "Réécoutez chaque nom de nombre en regardant son chiffre."),
    ("Les nombres (à part : un oubli ne change pas le résultat de lecture)", "Les nombres"))
modifier("A-007", ("Relisez les nombres dans l'ordre : un oubli ne change pas le résultat de lecture.", "Relisez les nombres dans l'ordre, en regardant leur chiffre."),
    ("Les nombres (à part : un oubli ne change pas le résultat de lecture)", "Les nombres"))

# ---------- Point arabe au milieu d'une phrase française (« هَٰذَا قَلَمٌ. = … ») : retiré ----------
def ponctuation():
    import glob, re
    for p in sorted(glob.glob(f"{D}/B-*.json")):
        t = open(p, encoding="utf-8").read()
        n = re.sub(r"([\u0600-\u06FF])\.(?=,| =| est | devient | dit | et )", r"\1", t)
        if n != t: json.loads(n); open(p, "w", encoding="utf-8").write(n)
ponctuation()
modifier("A-006", ("z au début, puis w sans voyelle, puis j.", "z au début, puis w sans voyelle, puis dj."))
