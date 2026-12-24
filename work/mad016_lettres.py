"""MAD-016 : dans une séance de lettres, tout mot isolé doit contenir une lettre étudiée et rien d'inconnu s'il est noté.
Lancer : python3 -I work/mad016_lettres.py [séance]"""
import glob, json, re, sys
M = re.compile("[\u064B-\u065F\u0670\u0640]")
sq = lambda x: M.sub("", x)
LETTRES = {"A-001": "ب", "A-002": "اوي", "A-003": "بتث", "A-004": "جحخ", "A-005": "دذ", "A-006": "رز", "A-007": "سش", "A-008": "صض",
           "A-009": "طظ", "A-010": "عغ", "A-011": "فق", "A-012": "كل", "A-013": "منى", "A-014": "هءأإؤئ", "A-015": "ويةه"}
MOT = re.compile("[\u0621-\u064A\u064B-\u0652\u0670]+")
def parcours(x, ou):
    if isinstance(x, dict):
        ou = x.get("id") or (ou + "/" + str(x.get("t") or x.get("notion") or "")).strip("/")
        for k, v in x.items():
            if k not in ("mots", "glossaire", "competences") or (k == "mots" and "forme" in x): yield from parcours(v, ou + "." + k if k in ("contenu", "album", "aides", "retenir", "regles", "questions", "conseils") else ou)
    elif isinstance(x, list):
        for v in x: yield from parcours(v, ou)
    elif isinstance(x, str):
        for w in MOT.findall(x):
            if len(sq(w)) >= 3: yield ou, w
if __name__ == "__main__":
    for f in sorted(glob.glob("app/content/fr/seances/A-*.json")):
        s = json.load(open(f, encoding="utf-8")); sid = s["id"]
        if len(sys.argv) > 1 and sys.argv[1] != sid: continue
        r = {}
        for ou, w in parcours(s, ""):
            if not set(sq(w)) & set(LETTRES[sid]): r.setdefault(w, []).append(ou)
        print("##", sid, LETTRES[sid], sum(map(len, r.values())))
        for w, l in sorted(r.items(), key=lambda z: -len(z[1])): print("  ", w, len(l), " ".join(dict.fromkeys(l))[:230])
