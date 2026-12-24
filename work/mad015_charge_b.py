"""MAD-015 (P-08) : 8 mots nouveaux en carte au plus par séance B ; le surplus passe en découverte ("carte": false).
On garde les mots grammaticaux, puis les plus travaillés dans la séance, puis les plus fréquents dans les leçons du livre (un "carte": true posé avant ne protège pas).
Lancer : python3 -I work/mad015_charge_b.py [--ecrire]"""
import glob, json, os, sys
RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(RACINE, "scripts"))
import build_contenu as B  # noqa: E402

banque = json.load(open(os.path.join(B.INV, "banque_tout.json"), encoding="utf-8"))["entrees"]
freq = {}
for e in banque:
    freq.setdefault(B.base(e["ar"]), set()).update(l for l in e["lecons"] if not any(k in l for k in B.ISLAM))
fiches = {}
for f in glob.glob(os.path.join(B.INV, "*.json")):
    if not os.path.basename(f).startswith("banque_"):
        for x in json.load(open(f, encoding="utf-8"))["fiches"]: fiches[x["id"]] = x
vus = set()
for f in sorted(glob.glob(os.path.join(B.CONTENU, "seances", "*.json"))):
    s = json.load(open(f, encoding="utf-8"))
    if s.get("type") == "revision" or "mots" not in s: continue
    texte = B.squelette(json.dumps({k: v for k, v in s.items() if k != "mots"}, ensure_ascii=False))  # emplois comptés sans voyelles
    ids = s["fiche"] if isinstance(s["fiche"], list) else [s["fiche"]]
    vocab = {v["ar"]: v for i in ids if i in fiches for v in fiches[i]["vocabulaire"]}
    nouveaux = []
    for m in s["mots"]:
        src = vocab.get(m.get("releve", m["ar"]))
        if not src or "singulier" in m or m["ar"] in vus: continue
        vus.add(m["ar"])
        cat = m.get("cat", src["cat"])
        ess = m["carte"] if "carte" in m else (cat != "nom propre" and (len(freq.get(B.base(src["ar"]), ())) >= 2 or cat in B.CAT_GRAMMATICALES))
        if ess: nouveaux.append((cat in B.CAT_GRAMMATICALES, texte.count(B.squelette(m["ar"]).rstrip("ا")), len(freq.get(B.base(src["ar"]), ())), -len(nouveaux), m))
    if not s["id"].startswith("B-") or len(nouveaux) <= B.CHARGE_B_MAX: continue
    surplus = sorted(nouveaux, key=lambda x: x[:4], reverse=True)[B.CHARGE_B_MAX:]
    print(s["id"], "découverte :", ", ".join("%s (%s, %d leçons, %d emplois)" % (x[4]["ar"], x[4].get("fr", ""), x[2], x[1]) for x in surplus))
    if "--ecrire" in sys.argv:
        for x in surplus: x[4]["carte"] = False
        json.dump(s, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=2); open(f, "a", encoding="utf-8").write("\n")
