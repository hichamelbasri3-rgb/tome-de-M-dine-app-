"""G1b : rapport des mots de découverte des séances de l'alphabet et des mots du relevé entièrement lisibles
à la place (règle : préférer un mot déchiffrable quand un équivalent naturel existe). → docs/v4/decouverte_alphabet.md"""
import glob, json, os, sys

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
sys.path.insert(0, os.path.join(RACINE, "scripts"))
import build_contenu as B  # noqa: E402

banque = json.load(open(os.path.join(RACINE, "inventaire", "banque_tout.json"), encoding="utf-8"))["entrees"]
t1 = [e for e in banque if "T1" in e.get("tomes", []) and " " not in e["ar"] and len(B.squelette(e["ar"])) >= 3]
seances = sorted((json.load(open(c, encoding="utf-8")) for c in glob.glob(os.path.join(B.CONTENU, "seances", "A-*.json"))), key=lambda s: s["n"])
CHAMPS = ("album", "exemples_corriges", "contenu", "exercices", "quiz", "rappel", "devinette", "a_toi", "aides")
lignes = ["# Mots de découverte de l'alphabet (G1b, 12 décembre 2026)", "",
          "Arbitrage de l'utilisateur : trois niveaux de vocabulaire. **Acquis** = lisible avec les lettres des séances d'avant "
          "(ou mot appris avant), utilisable dans les évaluations ; **en apprentissage** = lettres ou mots de la séance ; "
          "**découverte** = contient une lettre pas encore apprise, montré avec aide (son, sens sur demande, lettre étudiée en couleur, "
          "liaisons gardées), jamais exigé en entier, jamais noté ni mis en carte.", "",
          "Contrôle : `build_contenu.py` (G1b), appliqué aux séances de `DECOUVERTE` ; défauts provoqués : `scripts/test_v4.py` ; "
          "affichage : `node tests/recette.js G1bdecouverte`. Ce rapport est produit par `work/v4/rapport_decouverte.py`.", "",
          "Colonnes : mots de découverte de la séance (hors syllabes et lettres seules) ; mots du relevé (Tome 1) entièrement lisibles "
          "à ce stade et contenant une lettre de la séance, à préférer quand l'usage le permet (une dictée, une écriture sans modèle, une question notée) ; forme imprimée du relevé (dans une séance, la fatha devant l'alif est ajoutée).", "",
          "| Séance | Lettres de la séance | Lettres lisibles (cumul) | Contrôle G1b | Mots de découverte | Mots lisibles du relevé (Tome 1) |", "|---|---|---|---|---|---|"]
appris, mots_avant = set(), set()
for s in seances:
    cibles = set().union(set(), *(B.lettres_de(m["ar"]) for m in s["mots"] if m.get("cat") == "lettre"),
                         *(B.lettres_de(b["formes"][0]) for b in s.get("contenu", []) if b.get("t") == "formes"))
    avant, ici, mots_ici = set(appris), appris | cibles, {B.base(m["ar"]) for m in s["mots"]}
    dec = sorted({t for x in B.chaines({k: s[k] for k in CHAMPS if k in s}) for t in B.tokens_arabes(x)
                  if len(B.lettres_de(t)) > 2 and B.base(t) not in mots_avant | mots_ici and not B.lettres_de(t) <= ici})
    lisibles = sorted({B.squelette(e["ar"]) and e["ar"] for e in t1 if B.lettres_de(e["ar"]) <= ici and B.lettres_de(e["ar"]) & cibles}, key=len)[:10]
    lignes.append("| %s | %s | %d | %s | %s | %s |" % (s["id"], " ".join(sorted(cibles)) or "—", len(ici), "oui" if s["id"] in B.DECOUVERTE else "à venir (G3)",
                                                      " ".join(dec) or "—", " ".join(lisibles) or "aucun"))
    appris, mots_avant = ici, mots_avant | mots_ici
lignes += ["", "## Changements faits dans les pilotes", "",
           "- A-001 : « À vous de jouer » nomme les lettres (bāʾ, alif, bāʾ) ; glossaire : دَارٌ, دَرْسٌ, وَرْدٌ, بَرْدٌ.",
           "- A-002 : écoute de سُوقٌ → choisir la lettre de la voyelle longue (ا, و, ي) au lieu de trois mots illisibles ; dictée de سُوقٌ → syllabe بُو ; glossaire : فِيلٌ, نُورٌ.",
           "- A-004 : écoute de مِفْتَاحٌ → choisir la lettre finale (ح, خ, ج) ; dictées مَسْجِدٌ, خُبْزٌ → جَيْبٌ, تَحْتَ ; quiz جَمَلٌ, خُبْزٌ → حَبِيبٌ, خَابَ "
           "(entièrement lisibles avec les lettres apprises) ; glossaire : خُبْزٌ, حَقِيبَةٌ, شُكْرًا, خَالٌ, حَالٌ, خَيْرٌ.",
           "- Gardés en découverte (équivalent naturel absent ou mot de l'album) : مِفْتَاحٌ, خُبْزٌ, جَمَلٌ (album A-004), سُوقٌ, تِينٌ (album A-002), دَرْسٌ (album A-001).",
           "- Admis dans une question notée : choix qui ne diffèrent que par la lettre étudiée (حَالٌ / خَالٌ), copie d'un modèle affiché, mot dont chaque lettre est nommée dans la consigne.", ""]
open(os.path.join(RACINE, "docs", "v4", "decouverte_alphabet.md"), "w", encoding="utf-8").write("\n".join(lignes))
print("docs/v4/decouverte_alphabet.md :", len(seances), "séances")
