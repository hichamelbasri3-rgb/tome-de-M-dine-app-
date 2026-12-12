"""Outils communs de la généralisation V4 (G3 à G5) : lecture, écriture et mise à jour d'une séance.
Chaque lot (g3_lot1.py…) décrit son contenu dans un dictionnaire et appelle appliquer(). Rejouable."""
import json, os

DOSSIER = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "app", "content", "fr", "seances")


def charger(sid):
    return json.load(open(os.path.join(DOSSIER, sid + ".json"), encoding="utf-8"))


def ecrire(s):
    with open(os.path.join(DOSSIER, s["id"] + ".json"), "w", encoding="utf-8") as f:
        json.dump(s, f, ensure_ascii=False, indent=2)
        f.write("\n")


def ex(sid, n, sorte, consigne, ar, fr, raisonnement, contraste=None):
    x = {"id": "%s.x%d" % (sid, n), "sorte": sorte, "consigne": consigne, "ar": ar, "fr": fr, "raisonnement": raisonnement}
    if contraste:
        x["contraste"] = {"ar": contraste[0], "fr": contraste[1]}
    return x


def aide(partie, notion, simple, exemple, compare, erreur, prerequis, seance=None):
    return {"partie": partie, "notion": notion, "simple": simple,
            "exemple": {"ar": exemple[0], "fr": exemple[1], "explication": exemple[2]},
            "compare": compare, "erreur": erreur, "prerequis": {"texte": prerequis, **({"seance": seance} if seance else {})}}


def qcm(consigne, choix, corrige, rep=0, **autres):
    return {"forme": "qcm", "consigne": consigne, "choix": choix, "rep": rep, "corrige": corrige, **autres}


def evalues(s):
    for e in s.get("exercices", []):
        yield from e["items"]
    yield from s.get("quiz", [])
    yield from (b for b in s.get("contenu", []) if b.get("t") == "verif")


def appliquer(sid, d):
    """d : champs V4 (exemples_corriges, a_toi, aides, album, conseils), glossaire [(ar, fr)],
    items {id: champs à remplacer}, corriges {id: explication}."""
    s = charger(sid)
    for cle in ("exemples_corriges", "a_toi", "aides", "album", "conseils"):
        if cle in d:
            s[cle] = d[cle]
    g = s.setdefault("glossaire", [])
    deja = {m["ar"] for m in s.get("mots", [])} | {x["ar"] for x in g}
    for ar, fr in d.get("glossaire", []):
        if ar not in deja:
            g.append({"ar": ar, "fr": fr})
            deja.add(ar)
    if not g:
        del s["glossaire"]
    trouves = set()
    for it in evalues(s):
        iid = it.get("id")
        if iid in d.get("items", {}):
            it.update(d["items"][iid])
            for k in [k for k, v in it.items() if v is None]:  # None = clé à retirer
                del it[k]
            trouves.add(iid)
        if iid in d.get("corriges", {}):
            it["explication" if "explication" in it and "corrige" not in it else "corrige"] = d["corriges"][iid]
            trouves.add(iid)
    manque = (set(d.get("items", {})) | set(d.get("corriges", {}))) - trouves
    assert not manque, "%s : identifiants introuvables %s" % (sid, sorted(manque))
    ecrire(s)
