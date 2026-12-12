"""G1b (12 décembre 2026) : pilotes de l'alphabet et mots de découverte. Rejouable.
- Glossaire : sens des mots de découverte (montrés avec aide, jamais exigés).
- Questions notées qui exigeaient de déchiffrer un mot de découverte : dictées remplacées par des mots du relevé
  entièrement lisibles avec les lettres déjà apprises ; choix remplacés par la seule lettre ciblée."""
import json, os

RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
DOSSIER = os.path.join(RACINE, "app", "content", "fr", "seances")


def charger(sid):
    return json.load(open(os.path.join(DOSSIER, sid + ".json"), encoding="utf-8"))


def ecrire(s):
    with open(os.path.join(DOSSIER, s["id"] + ".json"), "w", encoding="utf-8") as f:
        json.dump(s, f, ensure_ascii=False, indent=2)
        f.write("\n")


def glossaire(s, mots):
    g = s.setdefault("glossaire", [])
    for ar, fr in mots:
        if not any(x["ar"] == ar for x in g):
            g.append({"ar": ar, "fr": fr})


def item(s, iid):
    for e in s.get("exercices", []):
        for it in e["items"]:
            if it.get("id") == iid:
                return it
    for q in s.get("quiz", []):
        if q.get("id") == iid:
            return q
    t = s.get("a_toi") or {}
    for x in (t, t.get("inedite") or {}):
        if x.get("id") == iid:
            return x
    raise KeyError(iid)


s = charger("A-001")
glossaire(s, [("دَارٌ", "une maison"), ("دَرْسٌ", "une leçon"), ("وَرْدٌ", "des roses"), ("بَرْدٌ", "le froid")])
t1 = item(s, "A-001.t1")
t1["consigne"] = "À vous : recomposez « une porte » avec bāʾ, alif, puis bāʾ, de droite à gauche, en touchant les lettres."
t1["indice"] = "Regardez où le mot se coupe : une lettre ne s'attache pas à celle qui la suit."
ecrire(s)

s = charger("A-002")
glossaire(s, [("فِيلٌ", "un éléphant"), ("نُورٌ", "une lumière")])
it = item(s, "A-002.e2.3")
it.update({"consigne": "Écoutez le mot, puis choisissez la lettre de la voyelle longue que vous entendez.", "choix": ["ا", "و", "ي"], "rep": 1,
           "corrige": "سُوقٌ = sūqun, « un marché » : on entend ū, écrit avec و."})
it = item(s, "A-002.q8")
it.update({"consigne": "Dictée : écoutez la syllabe, puis écrivez-la en touchant les lettres dans l'ordre.", "audio": "بُو",
           "fr": "indice : une syllabe avec une voyelle longue", "rep": "بُو", "corrige": "بُو : ب avec une damma, puis و qui allonge le son u en ū."})
ecrire(s)

s = charger("A-004")
glossaire(s, [("خُبْزٌ", "du pain"), ("حَقِيبَةٌ", "un sac"), ("شُكْرًا", "merci"), ("خَالٌ", "un oncle maternel"), ("حَالٌ", "un état"), ("خَيْرٌ", "le bien")])
it = item(s, "A-004.e1.3")
it.update({"consigne": "Écoutez le mot, puis choisissez la lettre que vous entendez à la fin.", "choix": ["ح", "خ", "ج"], "rep": 0,
           "corrige": "مِفْتَاحٌ = une clé ; le mot finit par ح (ḥāʾ)."})
for iid, ar, fr in (("A-004.e5.1", "جَيْبٌ", "indice : une poche"), ("A-004.e5.2", "تَحْتَ", "indice : sous")):
    item(s, iid).update({"audio": ar, "modele": ar, "fr": fr})
for iid, ar, fr, lettres in (("A-004.q7", "حَبِيبٌ", "indice : cher, bien-aimé", "ح, ب, ي, ب"), ("A-004.q8", "خَابَ", "indice : il a échoué", "خ, ا, ب")):
    item(s, iid).update({"audio": ar, "rep": ar, "fr": fr, "corrige": "%s : %s." % (ar, lettres)})
ecrire(s)
print("G1b : A-001, A-002, A-004 mis à jour")
