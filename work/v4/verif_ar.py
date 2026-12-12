"""Vérifie des textes arabes candidats : mots du relevé, harakat complets (mêmes règles que build_contenu.py).
usage : python3 -I work/v4/verif_ar.py "texte 1" "texte 2" …"""
import json, os, sys
RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(RACINE, "scripts"))
import build_contenu as B

def connus():
    banque = json.load(open(os.path.join(B.INV, "banque_tout.json"), encoding="utf-8"))["entrees"]
    c = set()
    for e in banque:
        for forme in [e["ar"]] + e.get("variantes", []):
            for m in forme.split(" / "):
                c.add(B.squelette(m.strip()))
                c.update(B.squelette(t.strip(B.PONCT)) for t in m.split() if B.LETTRE.search(t))
    return c

def verifier(textes, ecriture=False):
    c, pb = connus(), []
    for x in textes:
        for t in B.tokens_arabes(x):
            n = len(B.squelette(t))
            if not B.connu(t, c) and not (ecriture and n <= 2) and not (n == 1 and B.squelette(t) in B.ALPHABET):
                pb.append("inconnu : " + t)
            if B.lettres_sans_haraka(t) and n != 1:
                pb.append("harakat : %s (%s)" % (t, " ".join(B.lettres_sans_haraka(t))))
    return pb

if __name__ == "__main__":
    print("\n".join(verifier(sys.argv[1:])) or "ok")
