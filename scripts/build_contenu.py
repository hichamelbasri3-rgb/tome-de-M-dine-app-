"""Contrôle les séances (app/content/fr/seances/*.json) et produit index.json et mots.json.

usage : python3 -I scripts/build_contenu.py
Résultat attendu : « problemes: aucun ». Sinon, rien n'est écrit et le script s'arrête en erreur.

Contrôles :
- chaque mot de séance existe dans la fiche indiquée (forme exacte, ou forme « releve ») ;
- chaque mot arabe écrit dans la séance (exemples, exercices, corrigés) est un mot du relevé
  (comparaison sans voyelles, préfixes وَ / أَ / فَ admis) : on n'invente aucun mot ;
- chaque lettre arabe porte son signe (harakat complets), sauf les lettres de prolongation ;
- chaque exercice a la forme attendue (7 formes) et une bonne réponse valide ;
- séances d'écriture (module A) : une carte peut être une lettre (cat « lettre ») ; syllabes d'au plus 2 lettres
  y sont admises sans être des mots du relevé ; partout, une lettre seule est admise (et peut rester sans voyelle) ;
- parties facultatives de la séance en 6 étapes : rappel (questions sur la séance d'avant), objectif (1 à 4 phrases),
  devinette (une question avant la leçon), retenir (1 à 3 points), regles (cartes de règles {q, r}),
  questions (5 questions fréquentes {q, r}, réponse dépliable en fin de leçon).
- aucune référence de verset (mots « verset », « sourate », آية, سورة) dans une séance ni dans alphabet.json (décision du 5 décembre 2026).
Le contrôle ne peut pas vérifier qu'aucune phrase n'est recopiée d'un livre : cela reste une relecture humaine.
"""
import glob
import json
import os
import re
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INV = os.path.join(RACINE, "inventaire")
CONTENU = os.path.join(RACINE, "app", "content", "fr")

MARQUES = re.compile("[ً-ْٰـ]")  # voyelles, shadda, soukoun, alif suscrit, tatweel
LETTRE = re.compile("[\u0621-\u063F\u0641-\u064A]")  # lettres arabes, sans le tatweel
PONCT = "؟،.!?,:;«»()—-…"
VOYELLE = re.compile("[\u064B-\u0652\u0670]")
# Particules d'une lettre (« et », « est-ce que ») : présentes dans les notions des fiches, pas dans les listes de mots
PARTICULES = {"و", "أ"}
ISLAM = ("FIQH", "HADITH", "PROPH", "TAWHID", "AUDIO")
CAT_GRAMMATICALES = {"demonstratif", "interrogatif", "particule", "pronom", "preposition", "conjonction", "pronom relatif"}
FORMES = {
    "qcm": ("choix", "rep"), "completer": ("ar", "choix", "rep"), "vf": ("ar", "rep"),
    "ecoute": ("audio", "choix", "rep"), "relier": ("paires",), "ordre": ("mots", "fr"), "libre": ("fr", "modele"),
}
ALPHABET = set("ابتثجحخدذرزسشصضطظعغفقكلمنهويءىة")
BLOCS = ("texte", "titre", "exemple", "formes", "verif", "decomposition", "carte")  # verif : vérification ; carte : carte mentale
TYPES = ("ecriture", "grammaire", "lecture", "expression", "revision")
# Totaux du programme « langue seule » (docs/programme_54_semaines.md)
TOTAL = 270
MODULES = {"A": 15, "B": 55, "C": 80, "D": 60, "E": 40, "R": 20}
TOTAUX_TYPES = {"ecriture": 23, "grammaire": 157, "lecture": 39, "expression": 31, "revision": 20}


def squelette(mot):
    return MARQUES.sub("", mot)


def connu(token, connus):
    s = squelette(token)
    if s in connus or s in PARTICULES:
        return True
    if len(s) > 1 and s[0] in "وأف" and connu(s[1:], connus):
        return True
    return len(s) > 3 and s.startswith("ال") and s[2:] in connus  # article devant un mot connu


def lettres_sans_haraka(token):
    """Lettres qui ne portent aucun signe. Exceptions admises : alif de prolongation ou muet,
    و / ي de prolongation (après damma / kasra), lam de l'article devant une lettre solaire (chadda)."""
    groupes = []  # [lettre, signes]
    for c in token:
        if LETTRE.search(c):
            groupes.append([c, ""])
        elif groupes and MARQUES.match(c):
            groupes[-1][1] += c
    manque = []
    for i, (l, signes) in enumerate(groupes):
        if VOYELLE.search(signes) or l in "اآى":
            continue
        avant = groupes[i - 1][1] if i else ""
        if (l == "و" and "\u064F" in avant) or (l == "ي" and "\u0650" in avant):
            continue
        if l == "ل" and i == 1 and groupes[0][0] == "ا" and i + 1 < len(groupes) and "\u0651" in groupes[i + 1][1]:
            continue
        manque.append(l)
    return manque


def cle_tri(mot):
    """Clé de la liste à revoir : sans voyelles, alif sans hamza."""
    return squelette(mot).translate(str.maketrans("أإآ", "ااا"))


def tokens_arabes(texte):
    for t in texte.split():
        t = t.strip(PONCT)
        if LETTRE.search(t):
            yield t


def verset(texte):
    return re.search(r"verset|sourate", texte, re.I) or re.search("آية|سورة", squelette(texte))


def chaines(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, list):
        for x in obj:
            yield from chaines(x)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            if k not in ("releve", "fiche", "id"):
                yield from chaines(v)


def controler_item(item, forme, ou, problemes):
    for k in FORMES[forme]:
        if k not in item:
            problemes.append("%s : clé « %s » manquante" % (ou, k))
            return
    if "choix" in FORMES[forme]:
        if len(item["choix"]) < 2 or not isinstance(item["rep"], int) or not 0 <= item["rep"] < len(item["choix"]):
            problemes.append("%s : choix ou bonne réponse invalide" % ou)
        if len(set(item["choix"])) != len(item["choix"]):
            problemes.append("%s : choix en double" % ou)
    if forme == "vf" and not isinstance(item["rep"], bool):
        problemes.append("%s : rep doit valoir true ou false" % ou)
    if forme == "completer" and "___" not in item["ar"]:
        problemes.append("%s : il manque le trou ___" % ou)
    if forme == "relier" and len(item["paires"]) < 2:
        problemes.append("%s : il faut au moins 2 paires" % ou)
    if forme == "ordre" and len(item["mots"]) < 2:
        problemes.append("%s : il faut au moins 2 mots" % ou)
    if forme != "libre" and "corrige" not in item:
        problemes.append("%s : corrigé manquant" % ou)


def main():
    banque = json.load(open(os.path.join(INV, "banque_tout.json"), encoding="utf-8"))["entrees"]
    connus = set()
    lecons_langue = {}
    for e in banque:
        for forme in [e["ar"]] + e.get("variantes", []):
            for morceau in forme.split(" / "):
                connus.add(squelette(morceau.strip()))
                # les mots d'une expression imprimée (ex. la salutation complète) sont aussi des mots du relevé
                connus.update(squelette(t.strip(PONCT)) for t in morceau.split() if LETTRE.search(t))
        lecons_langue[e["ar"]] = len([l for l in e["lecons"] if not any(k in l for k in ISLAM)])
    fiches = {}
    for f in glob.glob(os.path.join(INV, "*.json")):
        if not os.path.basename(f).startswith("banque_"):
            for x in json.load(open(f, encoding="utf-8"))["fiches"]:
                fiches[x["id"]] = x

    tri = json.load(open(os.path.join(INV, "banque_tout_a_revoir_tri.json"), encoding="utf-8"))["decisions"]
    retenues = {cle_tri(d["squelette"]): d["forme_retenue"] for d in tri if d["decision"] == "variante"}
    problemes, seances, mots, regles, exemples = [], [], {}, [], []
    for chemin in sorted(glob.glob(os.path.join(CONTENU, "seances", "*.json"))):
        s = json.load(open(chemin, encoding="utf-8"))
        sid = s.get("id", os.path.basename(chemin))
        # Séance de révision (module R) : pas de fiche ni de texte propre ; son contenu est tiré à l'ouverture
        # des séances déjà construites qu'indique « source » (modules, types, leçons, test).
        revision = s.get("type") == "revision"
        manquantes = [k for k in ("id", "n", "module", "semaine", "type", "titre_fr", "titre_ar", "mots", "contenu", "exercices", "quiz") + (("source",) if revision else ("fiche",)) if k not in s]
        if manquantes:
            problemes.append("%s : clé(s) manquante(s) : %s" % (sid, ", ".join(manquantes)))
            continue
        if revision:
            src = s["source"]
            if s["module"] != "R" or not src.get("modules") or set(src) - {"modules", "types", "lecons", "test"} or any(s[k] for k in ("mots", "contenu", "exercices", "quiz")):
                problemes.append("%s : séance de révision invalide (module R, source {modules, types?, lecons?, test?}, sans contenu propre)" % sid)
            if verset(s["titre_fr"]):
                problemes.append("%s : référence de verset interdite : %s" % (sid, s["titre_fr"]))
            for t in tokens_arabes(s["titre_ar"]):
                if not connu(t, connus) or lettres_sans_haraka(t):
                    problemes.append("%s : titre arabe inconnu ou incomplet : %s" % (sid, t))
            seances.append({k: s[k] for k in ("id", "n", "module", "semaine", "type", "titre_fr", "titre_ar", "source")})
            continue
        if s["type"] not in TYPES or s["module"] not in MODULES:
            problemes.append("%s : type ou module inconnu" % sid)
        ids = s["fiche"] if isinstance(s["fiche"], list) else [s["fiche"]]  # une séance peut couvrir plusieurs fiches
        if any(i not in fiches for i in ids):
            problemes.append("%s : fiche introuvable parmi %s" % (sid, ids))
            continue
        vocab = {v["ar"]: v for i in ids for v in fiches[i]["vocabulaire"]}
        ecriture = s["type"] == "ecriture"
        for m in s["mots"]:
            if m.get("cat") == "lettre":  # carte de lettre : séance d'écriture seulement, une lettre de l'alphabet
                if not ecriture or m["ar"] not in ALPHABET:
                    problemes.append("%s : carte de lettre invalide : %s" % (sid, m["ar"]))
                elif m["ar"] not in mots:
                    mots[m["ar"]] = {"ar": m["ar"], "fr": m["fr"], "cat": "lettre", "essentiel": True, "seance": sid}
                continue
            source = vocab.get(m.get("releve", m["ar"]))
            if not source:
                problemes.append("%s : mot %s absent de la fiche %s" % (sid, m["ar"], s["fiche"]))
                continue
            if "releve" in m and squelette(m["ar"]) not in [squelette(p.strip()) for p in m["releve"].split(" / ")]:
                problemes.append("%s : %s ne correspond pas au relevé %s" % (sid, m["ar"], m["releve"]))
            if retenues.get(cle_tri(m["ar"]), m["ar"]) != m["ar"]:
                problemes.append("%s : %s doit s'écrire %s (inventaire/banque_tout_a_revoir_tri.json)" % (sid, m["ar"], retenues[cle_tri(m["ar"])]))
            cat = m.get("cat", source["cat"])
            essentiel = lecons_langue.get(source["ar"], 0) >= 2 or cat in CAT_GRAMMATICALES
            if m["ar"] not in mots:
                mots[m["ar"]] = {k: v for k, v in {
                    "ar": m["ar"], "fr": m.get("fr", source["fr"]), "cat": cat, "img": m.get("img"),
                    "de_moi": m.get("de_moi"), "essentiel": essentiel, "seance": sid,
                }.items() if v is not None}
        for i, b in enumerate(s["contenu"]):
            if b.get("t") == "exemple" and b.get("ar") and b.get("fr"):
                exemples.append({"ar": b["ar"], "fr": re.sub(r"^[A-ZÀ-Ý][\w'-]+ : ", "", b["fr"]), "seance": sid})
            if b.get("t") not in BLOCS or (b["t"] == "formes" and len(b.get("formes", [])) != 4):
                problemes.append("%s : bloc de contenu invalide (%s)" % (sid, b.get("t")))
            elif b["t"] == "decomposition" and not (b.get("parties") and all(p.get("ar") and p.get("fr") for p in b["parties"])):
                problemes.append("%s : décomposition n°%d invalide (parties ar / fr)" % (sid, i + 1))
            elif b["t"] == "carte" and not (b.get("fr") and 2 <= len(b.get("branches", [])) <= 10
                                            and all(br.get("titre") and 1 <= len(br.get("items", [])) <= 5 for br in b["branches"])):
                problemes.append("%s : carte mentale n°%d invalide (fr, 2 à 10 branches de 1 à 5 points)" % (sid, i + 1))
            elif b["t"] == "verif":
                if b.get("forme") not in FORMES or not b.get("consigne"):
                    problemes.append("%s : vérification n°%d invalide" % (sid, i + 1))
                else:
                    controler_item(b, b["forme"], "%s vérification (bloc %d)" % (sid, i + 1), problemes)
        for i, q in enumerate(s.get("rappel", [])):
            if q.get("forme") not in FORMES or not q.get("consigne"):
                problemes.append("%s : question de rappel n°%d invalide" % (sid, i + 1))
            else:
                controler_item(q, q["forme"], "%s rappel n°%d" % (sid, i + 1), problemes)
        if "devinette" in s:
            d = s["devinette"]
            if d.get("forme") not in FORMES or not d.get("consigne"):
                problemes.append("%s : devinette invalide" % sid)
            else:
                controler_item(d, d["forme"], "%s devinette" % sid, problemes)
        for cle, maxi in (("objectif", 4), ("retenir", 3)):
            if cle in s and not (1 <= len(s[cle]) <= maxi and all(isinstance(x, str) and x for x in s[cle])):
                problemes.append("%s : « %s » doit compter 1 à %d phrases" % (sid, cle, maxi))
        for i, rg in enumerate(s.get("regles", [])):
            if not (rg.get("q") and rg.get("r")) or set(rg) - {"q", "r"}:
                problemes.append("%s : carte de règle n°%d invalide (q et r)" % (sid, i + 1))
            else:
                regles.append({"id": "%s#%d" % (sid, i + 1), "q": rg["q"], "r": rg["r"], "seance": sid})
        if "questions" in s and not (len(s["questions"]) == 5 and all(
                isinstance(x, dict) and x.get("q") and x.get("r") and not set(x) - {"q", "r"} for x in s["questions"])):
            problemes.append("%s : « questions » doit compter 5 paires {q, r}" % sid)
        for e in s["exercices"]:
            if e.get("forme") not in FORMES or not e.get("consigne") or not e.get("items"):
                problemes.append("%s : exercice invalide (%s)" % (sid, e.get("forme")))
                continue
            for i, item in enumerate(e["items"]):
                controler_item(item, e["forme"], "%s %s n°%d" % (sid, e["forme"], i + 1), problemes)
        for i, q in enumerate(s["quiz"]):
            if q.get("forme") not in FORMES or not q.get("consigne"):
                problemes.append("%s : question de quiz n°%d invalide" % (sid, i + 1))
            else:
                controler_item(q, q["forme"], "%s quiz n°%d" % (sid, i + 1), problemes)
        for texte in chaines({k: s[k] for k in ("titre_ar", "titre_fr", "mots", "contenu", "exercices", "quiz", "rappel", "objectif", "devinette", "retenir", "regles", "questions") if k in s}):
            # Décision du 5 décembre 2026 : aucune référence de verset dans les séances.
            if verset(texte):
                problemes.append("%s : référence de verset interdite : %s" % (sid, texte[:60]))
            for t in tokens_arabes(texte):
                lettres = len(squelette(t))
                if not connu(t, connus) and not (ecriture and lettres <= 2) and not (lettres == 1 and squelette(t) in ALPHABET):
                    problemes.append("%s : mot inconnu du relevé : %s" % (sid, t))
                if lettres_sans_haraka(t) and lettres != 1:
                    problemes.append("%s : harakat incomplets dans %s (lettres : %s)" % (sid, t, " ".join(lettres_sans_haraka(t))))
        seances.append({k: s[k] for k in ("id", "n", "module", "semaine", "type", "titre_fr", "titre_ar")})

    # Fiches des lettres : les 29 lettres, textes complets, mot d'exemple pris dans le relevé
    alpha = json.load(open(os.path.join(CONTENU, "alphabet.json"), encoding="utf-8"))
    lettres = [x["lettre"] for x in alpha["lettres"]]
    if sorted(lettres) != sorted(ALPHABET - {"ى", "ة"}):
        problemes.append("alphabet.json : il faut les 29 lettres, une fois chacune")
    for x in alpha["lettres"]:
        if any(not x.get(k) for k in ("nom", "son", "point", "trace")) or not x.get("exemple", {}).get("ar"):
            problemes.append("alphabet.json : fiche incomplète pour %s" % x["lettre"])
    for texte in chaines(alpha):
        if verset(texte):
            problemes.append("alphabet.json : référence de verset interdite : %s" % texte[:60])
        for t in tokens_arabes(texte):
            if len(squelette(t)) > 1 and not connu(t, connus):
                problemes.append("alphabet.json : mot inconnu du relevé : %s" % t)
            if lettres_sans_haraka(t) and len(squelette(t)) > 1 and t not in ("لا",):
                problemes.append("alphabet.json : harakat incomplets dans %s" % t)
    if not seances:
        problemes.append("aucune séance trouvée dans %s" % CONTENU)
    if len({x["n"] for x in seances}) != len(seances):
        problemes.append("numéros de séance en double")
    print("seances:", len(seances), "| mots:", len(mots), "| essentiels:", sum(m["essentiel"] for m in mots.values()))
    problemes = list(dict.fromkeys(problemes))  # sans doublons, dans l'ordre
    print("problemes:", "\n  " + "\n  ".join(problemes) if problemes else "aucun")
    if problemes:
        sys.exit(1)
    seances.sort(key=lambda x: x["n"])
    ecrire("index.json", {"total": TOTAL, "modules": MODULES, "totaux_types": TOTAUX_TYPES, "seances": seances})
    # Phrases à trou (cartes, dès la boîte 4) : nos phrases d'exemple qui contiennent un mot essentiel d'un seul tenant
    simples = {m["ar"] for m in mots.values() if m["essentiel"] and m["cat"] != "lettre" and " " not in m["ar"]}
    phrases = []
    for e in exemples:
        trouves = [t for t in dict.fromkeys(re.sub(r"[؟،.!]", "", x) for x in e["ar"].split()) if t in simples]
        if trouves and len(e["ar"].split()) >= 2:
            phrases.append({**e, "mots": trouves})
    ecrire("mots.json", {"mots": list(mots.values()), "regles": regles, "phrases": phrases})


def ecrire(nom, donnees):
    with open(os.path.join(CONTENU, nom), "w", encoding="utf-8") as f:
        json.dump(donnees, f, ensure_ascii=False, indent=1)
        f.write("\n")


# Auto-contrôle rapide des règles de reconnaissance des mots
assert squelette("هَٰذَا") == "هذا" and cle_tri("آسْيَا") == "اسيا" and cle_tri("إِمَامٌ") == "امام"
assert connu("الْكِتَابُ", {"كتاب"}) and connu("وَالْكِتَابُ", {"كتاب"}) and not connu("الْ", {"كتاب"})
assert connu("أَهَٰذَا", {"هذا"}) and connu("وَهَٰذَا", {"هذا"}) and not connu("كَلْبٌ", {"هذا"})
assert lettres_sans_haraka("بابٌ") == ["ب"] and lettres_sans_haraka("بَابٌ") == []
assert lettres_sans_haraka("هَٰذَا") == [] and lettres_sans_haraka("سَرِيرٌ") == [] and lettres_sans_haraka("مُدَرِّسٌ") == []
assert list(tokens_arabes("مَا هَٰذَا؟ — (ـٌ) -un")) == ["مَا", "هَٰذَا"]

if __name__ == "__main__":
    main()
