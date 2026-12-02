import json, sys, collections

# usage: check_fiches.py <fichier.json>
path = sys.argv[1]
data = json.load(open(path, encoding="utf-8"))
required = ["id", "livre", "titre_ar", "titre_fr", "pages_pdf", "notions", "vocabulaire", "exercices"]
problems = []
total_vocab = 0
seen = collections.Counter()
for f in data["fiches"]:
    for k in required:
        if k not in f or f[k] in ("", None):
            problems.append("%s : champ manquant %s" % (f.get("id", "?"), k))
    for v in f.get("vocabulaire", []):
        total_vocab += 1
        for k in ("ar", "fr", "cat"):
            if not v.get(k):
                problems.append("%s : mot incomplet %r" % (f["id"], v))
        seen[v.get("ar")] += 1
    local = collections.Counter(v.get("ar") for v in f.get("vocabulaire", []))
    for w, c in local.items():
        if c > 1:
            problems.append("%s : mot en double dans la fiche %s" % (f["id"], w))
    for e in f.get("exercices", []):
        for k in ("n", "type", "items"):
            if k not in e:
                problems.append("%s : exercice incomplet %r" % (f["id"], e))
    if len(f.get("pages_pdf", [])) != 2 or f["pages_pdf"][0] > f["pages_pdf"][1]:
        problems.append("%s : pages_pdf invalide" % f["id"])
    print("%-16s notions=%d mots=%d exercices=%d a_verifier=%d" % (
        f["id"], len(f["notions"]), len(f["vocabulaire"]), len(f["exercices"]), len(f.get("a_verifier", []))))
doubles = [w for w, c in seen.items() if c > 1]
print("fiches:", len(data["fiches"]), "| mots:", total_vocab, "| mots en double entre fiches:", doubles)
print("problemes:", problems if problems else "aucun")
