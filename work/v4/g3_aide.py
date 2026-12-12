"""G3 : aide à la généralisation (lecture seule). Lance le contrôle complet comme si les séances données étaient
dans DECOUVERTE et PILOTES, et propose des mots du relevé (Tome 1) entièrement lisibles avec les lettres apprises."""
import contextlib, glob, io, json, os, sys

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
sys.path.insert(0, os.path.join(RACINE, "scripts"))
import build_contenu as B  # noqa: E402

ids = sys.argv[1:]
B.DECOUVERTE = tuple(B.DECOUVERTE) + tuple(ids)
B.V4 = tuple(B.V4) + tuple(ids)
out = io.StringIO()
with contextlib.redirect_stdout(out):
    try: B.main()
    except SystemExit: pass
lignes = [l.strip() for l in out.getvalue().splitlines() if any(l.strip().startswith(i) for i in ids)]
banque = json.load(open(os.path.join(RACINE, "inventaire", "banque_tout.json"), encoding="utf-8"))["entrees"]
t1 = [e for e in banque if "T1" in e.get("tomes", []) and " " not in e["ar"] and len(B.squelette(e["ar"])) >= 3]
appris = set()
for s in sorted((json.load(open(c, encoding="utf-8")) for c in glob.glob(os.path.join(B.CONTENU, "seances", "A-*.json"))), key=lambda s: s["n"]):
    cibles = set().union(set(), *(B.lettres_de(m["ar"]) for m in s["mots"] if m.get("cat") == "lettre"), *(B.lettres_de(b["formes"][0]) for b in s.get("contenu", []) if b.get("t") == "formes"))
    appris |= cibles
    if s["id"] in ids:
        print("=== %s (lettres %s, cumul %s)" % (s["id"], "".join(sorted(cibles)), "".join(sorted(appris))))
        for l in lignes:
            if l.startswith(s["id"]): print("  ", l)
        ok = [(e["ar"], e["fr"][0]) for e in t1 if B.lettres_de(e["ar"]) <= appris and B.lettres_de(e["ar"]) & cibles]
        print("   lisibles :", " ; ".join("%s %s" % x for x in sorted(ok, key=lambda x: len(x[0]))[:40]))
