#!/usr/bin/env python3
"""Fusionne les vocabulaires des fiches en une banque unique.

Usage : python3 -I build_bank.py [t1|t2|t3|t4|tout]   (defaut : tout)
Lit   : /home/claude/inventaire/<tome>_*.json (et echantillon.json pour t1/tout)
Ecrit : banque_<tome>.json (une entree par mot voyellise ; liens vers les fiches,
        tome et fiche de premiere apparition)
        banque_<tome>_a_revoir.json (groupes a verifier : meme squelette mais
        voyellation differente, ou meme mot avec categories differentes)
"""
import json
import glob
import os
import re
import sys
import unicodedata
from collections import OrderedDict, defaultdict

INV = "/home/claude/inventaire"
TOME = (sys.argv[1] if len(sys.argv) > 1 else "tout").lower()
if TOME not in ("t1", "t2", "t3", "t4", "tout"):
    sys.exit("argument attendu : t1, t2, t3, t4 ou tout")
OUT = os.path.join(INV, "banque_%s.json" % TOME)
REV = os.path.join(INV, "banque_%s_a_revoir.json" % TOME)
PREFIXES = ["t1", "t2", "t3", "t4"] if TOME == "tout" else [TOME]

HARAKAT = re.compile("[ً-ٰٟۖ-ۭ]")


def nat_key(path):
    name = os.path.basename(path)
    return [int(t) if t.isdigit() else t for t in re.split(r"(\d+)", name)]


def exact_key(s):
    s = unicodedata.normalize("NFC", s).replace("ـ", "")
    return re.sub(r"\s+", " ", s).strip()


def skeleton(s):
    s = HARAKAT.sub("", exact_key(s))
    for a in "أإآٱ":
        s = s.replace(a, "ا")
    return s


def typo_key(s):
    """Cle de fusion des variantes purement typographiques : ordre shadda/voyelle,
    fatha redondante devant alif ou alif maqsura."""
    s = exact_key(s)
    s = re.sub("([ً-ِْ])ّ", "ّ\\1", s)
    s = re.sub("َ(?=[اى])", "", s)
    return s


def main():
    files = []
    for pre in PREFIXES:
        lot = sorted(glob.glob(os.path.join(INV, pre + "_*.json")), key=nat_key)
        if pre == "t1":
            lot.append(os.path.join(INV, "echantillon.json"))
        files += lot
    fiches = []
    seen_ids = {}
    for p in files:
        if not os.path.exists(p):
            continue
        with open(p, encoding="utf-8") as fh:
            data = json.load(fh)
        for f in data.get("fiches", []):
            if f["id"] in seen_ids:
                print("ID EN DOUBLE :", f["id"], os.path.basename(p), "et", seen_ids[f["id"]])
            seen_ids[f["id"]] = os.path.basename(p)
            fiches.append((os.path.basename(p), f))

    bank = OrderedDict()
    per_livre = defaultdict(lambda: {"entrees": 0, "uniques": set()})
    total_entries = 0
    for fname, f in fiches:
        for w in f.get("vocabulaire", []):
            total_entries += 1
            ar = exact_key(w["ar"])
            k = typo_key(ar)
            e = bank.get(k)
            if e is None:
                e = {
                    "ar": ar,
                    "variantes": [],
                    "squelette": skeleton(ar),
                    "fr": [],
                    "cat": [],
                    "notes": [],
                    "pl": [],
                    "boite": False,
                    "lecons": [],
                    "tomes": [],
                    "premiere": f["id"],
                    "n": 0,
                }
                bank[k] = e
            elif ar != e["ar"] and ar not in e["variantes"]:
                e["variantes"].append(ar)
            e["n"] += 1
            for key_in, key_out in (("fr", "fr"), ("cat", "cat"), ("pl", "pl")):
                v = w.get(key_in)
                if v and v not in e[key_out]:
                    e[key_out].append(v)
            note = w.get("note")
            if note == "boite":
                e["boite"] = True
            elif note and note not in e["notes"]:
                e["notes"].append(note)
            if f["id"] not in e["lecons"]:
                e["lecons"].append(f["id"])
            tome = fname[:2].upper() if fname[:2] in ("t1", "t2", "t3", "t4") else "T1"
            if tome not in e["tomes"]:
                e["tomes"].append(tome)
            pl = per_livre[f.get("livre", "?")]
            pl["entrees"] += 1
            pl["uniques"].add(k)

    entries = []
    for i, e in enumerate(bank.values(), 1):
        e = dict(e)
        e["id"] = "%s-%05d" % ("M" if TOME == "tout" else TOME.upper(), i)
        entries.append(e)

    # groupes a revoir
    by_sk = defaultdict(list)
    for e in entries:
        by_sk[e["squelette"]].append(e)
    voyelles_diff = []
    for sk, lst in by_sk.items():
        if len(lst) > 1:
            voyelles_diff.append(
                {
                    "squelette": sk,
                    "formes": [
                        {"ar": x["ar"], "fr": x["fr"], "cat": x["cat"], "lecons": x["lecons"]}
                        for x in lst
                    ],
                }
            )
    cat_diff = [
        {"ar": e["ar"], "cat": e["cat"], "fr": e["fr"], "lecons": e["lecons"]}
        for e in entries
        if len(e["cat"]) > 1
    ]

    par_tome = defaultdict(int)
    for e in entries:
        par_tome[e["tomes"][0]] += 1
    out = {
        "_description": "Banque de vocabulaire (%s) : une entree par mot voyellise, avec liens vers les fiches, tomes et fiche de premiere apparition. fr = formulations propres a chaque fiche (toutes conservees). Fusion exacte (voyelles comprises) ; les homographes de meme squelette restent des entrees distinctes et sont listes dans %s." % (TOME, os.path.basename(REV)),
        "stats": {
            "fiches": len(fiches),
            "entrees_brutes": total_entries,
            "mots_uniques": len(entries),
            "squelettes_uniques": len(by_sk),
            "nouveaux_mots_par_tome": dict(sorted(par_tome.items())),
        },
        "entrees": entries,
    }
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    with open(REV, "w", encoding="utf-8") as fh:
        json.dump(
            {
                "meme_squelette_voyelles_differentes": voyelles_diff,
                "categories_differentes": cat_diff,
            },
            fh,
            ensure_ascii=False,
            indent=1,
        )

    print("fichiers lus :", len(files))
    print("fiches :", len(fiches))
    print("entrees brutes :", total_entries)
    print("mots uniques (voyelles comprises) :", len(entries))
    print("squelettes uniques :", len(by_sk))
    print("nouveaux mots par tome :", dict(sorted(par_tome.items())))
    print("groupes meme squelette / voyelles differentes :", len(voyelles_diff))
    print("mots avec categories differentes :", len(cat_diff))
    for livre, d in sorted(per_livre.items()):
        print("  %-22s entrees=%5d uniques=%5d" % (livre, d["entrees"], len(d["uniques"])))


if __name__ == "__main__":
    sys.exit(main())
