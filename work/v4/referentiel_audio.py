"""V4, lot 5E : référentiel des pistes audio à enregistrer, écrit dans docs/v4/referentiel_audio.md.
Chaque piste : identifiant stable, texte, contexte, prononciation attendue (translittération de l'application),
origine, statut. Depuis MAD-011, l'application ne lit que des fichiers intégrés (app/sons/, catalogue sons.json) :
le statut d'une piste est celui de son fichier au catalogue (« provisoire » tant qu'aucune écoute humaine, MAD-004),
ou « sans fichier » si son texte n'est pas une cible de l'application (l'inventaire complet est MAD-011_inventaire.csv).
Rejouable. usage : python3 -I work/v4/referentiel_audio.py
"""
import json
import os
import subprocess
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CONTENU = os.path.join(RACINE, "app", "content", "fr")
sys.path.insert(0, os.path.join(RACINE, "scripts"))
from build_contenu import V4  # noqa: E402  (pilotes et séances généralisées : une seule liste)
import sons  # noqa: E402  (même clé texte -> fichier que le lecteur)
# Contrastes des ordres V4 (5E) ; la hamza s'écrit sur alif pour porter une voyelle
CONTRASTES = [("ع", "ء"), ("ك", "ق"), ("خ", "ح"), ("ح", "ه"), ("ذ", "ظ"), ("د", "ض"), ("ت", "ط"), ("س", "ص"), ("ذ", "ز"), ("ث", "س")]
RANGS = {1: "noms des lettres", 2: "voyelles brèves", 3: "voyelles longues", 4: "soukoun en contexte", 5: "tanwīn et chadda",
         6: "paires de sons proches, durée et gémination", 7: "mots des leçons au format V4 (lent et naturel)", 8: "phrases (exemples corrigés, albums), par mot puis par phrase"}


def translit(textes):
    """translittération de l'application (logic.js), pour ne pas en écrire une seconde"""
    code = ("import * as L from './app/logic.js';const t=JSON.parse(process.argv[1]);"
            "console.log(JSON.stringify(t.map((x)=>L.translitterer(x))));")
    out = subprocess.run(["node", "--input-type=module", "-e", code, json.dumps(textes)], cwd=RACINE, capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def main():
    alpha = json.load(open(os.path.join(CONTENU, "alphabet.json"), encoding="utf-8"))["lettres"]
    pistes = []

    def ajout(rang, pid, texte, contexte, origine):
        pistes.append({"rang": rang, "id": pid, "texte": texte, "contexte": contexte, "origine": origine})

    for k, f in enumerate(alpha, 1):
        l = f["lettre"]
        ajout(1, "L%02d.nom" % k, f["nom_ar"], "fiche de la lettre %s : le nom" % l, "nom de la lettre, métalangue (J10)")
        if l in "اء":
            continue
        for v, n in (("َ", "a"), ("ُ", "u"), ("ِ", "i")):
            ajout(2, "L%02d.%s" % (k, n), l + v, "fiche %s : voyelle brève" % l, "syllabe d'entraînement (livre audio T2 : quatre sons par lettre)")
        for suite, n in (("َا", "aa"), ("ُو", "uu"), ("ِي", "ii")):
            ajout(3, "L%02d.%s" % (k, n), l + suite, "fiche %s : voyelle longue" % l, "syllabe d'entraînement")
        for d, n in (("أَ", "a"), ("أُ", "u"), ("إِ", "i")):
            ajout(4, "L%02d.sk%s" % (k, n), d + l + "ْ", "fiche %s : soukoun après une voyelle" % l, "syllabe d'entraînement")
        for t, n in (("ٌ", "un"), ("ًا", "an"), ("ٍ", "in")):
            ajout(5, "L%02d.tw%s" % (k, n), l + t, "fiche %s : tanwīn" % l, "syllabe d'entraînement")
        ajout(5, "L%02d.ch" % k, "أَ" + l + "َّ", "fiche %s : chadda" % l, "syllabe d'entraînement")
    for a, b in CONTRASTES:
        x, y = ("أ" if a == "ء" else a) + "َ", ("أ" if b == "ء" else b) + "َ"
        ajout(6, "C.%s-%s" % (a, b), "%s / %s" % (x, y), "contraste de sons proches (fiches %s et %s)" % (a, b), "ordres V4, 5E ; livre audio T2 (paires)")
    ajout(6, "C.duree", "بَ / بَا", "durée : brève et longue", "ordres V4, 5E")
    ajout(6, "C.chadda", "أَبَ / أَبَّ", "gémination : sans et avec chadda", "ordres V4, 5E")
    vus = set()
    for sid in sorted(V4, key=lambda x: (x[0], x)):
        s = json.load(open(os.path.join(CONTENU, "seances", sid + ".json"), encoding="utf-8"))
        for m in s.get("mots", []):
            if m["ar"] not in vus:
                vus.add(m["ar"]); ajout(7, "%s.m.%s" % (sid, len([p for p in pistes if p["rang"] == 7]) + 1), m["ar"], "%s : mot de la leçon (%s)" % (sid, m["fr"]), "relevé (mot imprimé)")
        for n in s.get("exemples_corriges", []):
            for x in n["items"]:
                ajout(8, x["id"], x["ar"], "%s : exemple corrigé (%s)" % (sid, x["fr"]), "phrase originale, mots du relevé")
        if s.get("album"):
            for i, ligne in enumerate(s["album"]["ar"].replace("\n\n", "\n").split("\n"), 1):
                ajout(8, "%s.album.%d" % (sid, i), ligne, "%s : fiche d'album, phrase %d" % (sid, i), "texte original, mots du relevé")
    tr = translit([p["texte"].split(" / ")[0] for p in pistes])
    for p, t in zip(pistes, tr):
        p["prononciation"] = t if " / " not in p["texte"] else " / ".join(translit(p["texte"].split(" / ")))
    # MAD-001 F7 : une lettre seule se dit par son nom ; ا n'a pas de son propre : sa fonction se montre dans بَا (bā),
    # sans confondre le nom « alif » avec le son long.
    noms = {f["lettre"]: f["nom"] for f in alpha}
    for p in pistes:
        if p["rang"] == 7 and p["texte"] in noms:
            p["prononciation"] = "nom : %s" % noms[p["texte"]] + (" ; allonge le a : بَا = bā" if p["texte"] == "ا" else "")
    lignes = [
        "# Référentiel audio (ordres V4, lot 5E)",
        "",
        "Fichier produit par `python3 -I work/v4/referentiel_audio.py` : ne pas l'éditer à la main.",
        "",
        "## État",
        "- Depuis MAD-011, l'application lit l'arabe **uniquement avec des fichiers intégrés** (depuis MAD-013 : une seule voix, F, VoxCPM2, synthèse produite à l'avance ; lettres et mots seulement, aucune phrase) : la voix de l'appareil n'est plus jamais utilisée.",
        "- Inventaire complet des cibles écoutables de l'application : `docs/audits/MAD-011_inventaire.csv` ; couverture : `docs/audits/MAD-011_couverture.md`. Ce référentiel garde l'ordre d'enregistrement V4 et donne, pour chaque piste, le fichier qui la lit.",
        "- Statut d'une piste : celui de son fichier au catalogue `app/content/fr/sons.json` (**provisoire** : généré et valide techniquement, pas encore écouté par un arabophone) ; **sans fichier** : le texte n'est pas affiché tel quel dans l'application (forme d'entraînement prévue par les ordres V4, non retenue dans les écrans). Aucune piste n'est **validée** : la validation demande l'écoute d'un arabophone (MAD-004).",
        "- Son absent ou illisible : l'écran le dit (« son indisponible »), aucune écoute n'est créditée et la voix de l'appareil ne prend pas le relais.",
        "- Variantes à prévoir aux rangs 7 et 8 : forme à la pause (sans désinence) et forme liée (avec désinence) ; écoute mot par mot puis phrase entière.",
        "",
        "## Ordre d'enregistrement",
        "",
        "| Rang | Contenu | Pistes |",
        "|---|---|---|",
    ]
    for r, t in RANGS.items():
        lignes.append("| %d | %s | %d |" % (r, t, sum(p["rang"] == r for p in pistes)))
    cat = json.load(open(os.path.join(CONTENU, "sons.json"), encoding="utf-8"))["sons"]
    par_cle = {sons.cle(v["ar"]): (k, v["statut"]) for k, v in cat.items()}
    for p in pistes:
        f = [par_cle.get(sons.cle(sons.jouable(x))) for x in p["texte"].split(" / ")]
        p["statut"] = ("sans fichier" if None in f else
                       "%s (%s)" % (" + ".join("`%s`" % k for k, _ in f), ", ".join(sorted({st for _, st in f}))))
    n = sum(p["statut"] != "sans fichier" for p in pistes)
    lignes += ["", "Total : %d pistes ; %d lues par un fichier intégré (statut provisoire), %d sans fichier." % (len(pistes), n, len(pistes) - n), ""]
    for r, t in RANGS.items():
        lignes += ["## Rang %d : %s" % (r, t), "", "| Identifiant | Texte | Prononciation attendue | Contexte | Origine | Fichier (statut) |", "|---|---|---|---|---|---|"]
        for p in (x for x in pistes if x["rang"] == r):
            lignes.append("| `%s` | %s | %s | %s | %s | %s |" % (p["id"], p["texte"], p["prononciation"], p["contexte"], p["origine"], p["statut"]))
        lignes.append("")
    with open(os.path.join(RACINE, "docs", "v4", "referentiel_audio.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(lignes))
    print(len(pistes), "pistes")


if __name__ == "__main__":
    main()
