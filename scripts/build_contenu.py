"""Contrôle les séances (app/content/fr/seances/*.json) et produit index.json et mots.json.

usage : python3 -I scripts/build_contenu.py
Résultat attendu : « problemes: aucun ». Sinon, rien n'est écrit et le script s'arrête en erreur.

Contrôles :
- chaque mot de séance existe dans la fiche indiquée (forme exacte, ou forme « releve ») ;
- chaque mot arabe écrit dans la séance (exemples, exercices, corrigés) est un mot du relevé
  (comparaison sans voyelles, préfixes وَ / أَ / فَ admis) : on n'invente aucun mot ;
- chaque lettre arabe porte son signe (harakat complets), sauf les lettres de prolongation ;
- chaque exercice a la forme attendue (13 formes) et une bonne réponse valide ;
- mots à apprendre : 12 au plus par séance (hors lettres et pluriels rattachés), le reste du texte va dans « glossaire » ;
  une carte par mot de base : pluriel, présent, nom d'action (masdar) et racine sont portés par la carte du mot
  (« singulier » rattache un pluriel à son mot) ; « carte » : true / false l'emporte sur la règle automatique ;
  noms propres jamais en cartes par défaut ; 12 cartes au plus par séance ;
- mots « essentiels » (mis en cartes) : vus dans au moins 2 leçons de langue (forme de base : sans article ni voyelles),
  ou mots grammaticaux ;
- grammaire.json (tableaux de référence) et hors_livre.json (mots courants hors livres, module F seulement) ;
- séances d'écriture (module A) : une carte peut être une lettre (cat « lettre ») ; syllabes d'au plus 2 lettres
  y sont admises sans être des mots du relevé ; partout, une lettre seule est admise (et peut rester sans voyelle) ;
- parties facultatives de la séance en 6 étapes : rappel (questions sur la séance d'avant), objectif (1 à 4 phrases),
  retenir (1 à 3 points), regles (cartes de règles {q, r}),
  questions (5 questions fréquentes {q, r}, réponse dépliable en fin de leçon).
- aucune référence de verset (mots « verset », « sourate », آية, سورة) dans une séance ni dans alphabet.json (décision du 5 décembre 2026).
Le contrôle ne peut pas vérifier qu'aucune phrase n'est recopiée d'un livre : cela reste une relecture humaine.
"""
import glob
import hashlib
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import duree  # noqa: E402  (durée estimée, même formule que les rapports)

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
    # ajoutées le 6 décembre 2026 (bilan pédagogique) :
    "ecrire": ("rep",),  # écrire un mot avec les lettres à toucher (dictée de mot, nationalité, conjugaison…)
    "erreur": ("mots", "faux", "choix", "rep"),  # toucher le mot faux, puis choisir la correction
    "tri": ("colonnes", "elements"),  # ranger en colonnes (thèmes, masculin / féminin, lettres solaires…)
    "oral": ("modele",),  # nom historique (MAD-010) : écouter le modèle ou la question, écrire en silence, comparer
    "redaction": ("fr", "modele", "attendus"),  # rédaction guidée : débuts de phrases, contrôles simples, grille, modèle
    "rapide": ("ar",),  # lecture chronométrée d'un texte déjà lu
}
SANS_CORRIGE = ("libre", "oral", "redaction", "rapide")  # réponse comparée à un modèle, ou simple mesure
ALPHABET = set("ابتثجحخدذرزسشصضطظعغفقكلمنهويءىة")
# Album (demande du 6 décembre 2026) : une fiche par séance, en fin de leçon = un dessin sans être vivant (app/dessins.js),
# un texte très court avec les mots et règles de la séance, sa traduction, la règle en une phrase.
DESSINS = set(re.findall(r"^  '?([a-z0-9-]+)'?: ", open(os.path.join(RACINE, "app", "dessins.js"), encoding="utf-8").read(), re.M))
CHARGE_B_MAX = 8  # P-08 (MAD-015) : mots nouveaux en carte par séance B, au plus (bloquant ; le surplus : "carte": false)
BLOCS = ("texte", "titre", "exemple", "formes", "verif", "decomposition", "carte", "pratique", "contraste")  # contraste : paires de sons à comparer (MAD-009)  # pratique : pratique du dialogue qui précède (G2)  # verif : vérification ; carte : carte mentale
TYPES = ("ecriture", "grammaire", "lecture", "expression", "revision")
# Totaux du programme « langue seule » (docs/programme_54_semaines.md), plus le module F « Vers le B2 » (6 décembre 2026)
TOTAL = 300
MODULES = {"A": 15, "B": 55, "C": 80, "D": 60, "E": 40, "F": 30, "R": 20}
TOTAUX_TYPES = {"ecriture": 23, "grammaire": 169, "lecture": 49, "expression": 39, "revision": 20}
MAX_MOTS = 12  # mots nouveaux à apprendre par séance (hors séances d'écriture)
CHAMPS_MOT = {"ar", "fr", "cat", "img", "releve", "de_moi", "note", "carte", "singulier", "pluriel", "masdar", "passe", "present", "racine", "hors_livre"}


def squelette(mot):
    return MARQUES.sub("", mot)


def connu(token, connus):
    s = squelette(token)
    if s in connus or s in PARTICULES:
        return True
    if len(s) > 1 and s[0] in "وأف" and connu(s[1:], connus):
        return True
    return len(s) > 3 and s.startswith("ال") and s[2:] in connus  # article devant un mot connu


def morceaux(s):
    """MAD-001 F3 : morceaux d'un mot à assembler (« mots » et « pieges » d'un exercice à remettre en ordre) dans une
    séance d'écriture. La bonne et la mauvaise coupe ont les mêmes lettres : on juge la coupure, pas la lecture ;
    ces morceaux ne sont pas des mots du relevé (le mot entier, lui, doit l'être)."""
    r = set()
    if s.get("type") != "ecriture":
        return r
    a = s.get("a_toi") or {}
    for it in [a, a.get("inedite") or {}] + [it for e in s.get("exercices", []) for it in e["items"]] + s.get("quiz", []):
        if it.get("pieges") and it.get("mots") and squelette("".join(it["mots"])) == squelette("".join(it["pieges"])):
            r |= {t for m in it["mots"] + it["pieges"] for t in tokens_arabes(m)}
    return r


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
        # article devant une lettre solaire, en début de mot ou après وَ / فَ / بِ / كَ (وَاللَّبَنُ)
        if l == "ل" and groupes[i - 1][0] == "ا" and (i == 1 or (i == 2 and groupes[0][0] in "وفبك")) and i + 1 < len(groupes) and "\u0651" in groupes[i + 1][1]:
            continue
        manque.append(l)
    return manque


def cle_tri(mot):
    """Clé de la liste à revoir : sans voyelles, alif sans hamza."""
    return squelette(mot).translate(str.maketrans("أإآ", "ااا"))


def tokens_arabes(texte):
    # « الْبَيْت___ » (voyelle finale à trouver) : la dernière lettre devant le trou est admise sans voyelle
    texte = re.sub("(?<=[\u0621-\u064A])_+", "\u064F", texte).replace("_", " ")
    for t in texte.split():
        t = t.strip(PONCT)
        if LETTRE.search(t):
            yield t


# MAD-010 (décision du 14 décembre 2026) : l'élève ne parle pas ; aucune invitation à dire, répéter, lire à voix haute ou s'enregistrer.
# « dites « lunaires » » (= appelées) reste admis.
PAROLE = re.compile(r"voix haute|répétez|répéter après|redites|redire|enregistrez|enregistrer|\bmicro\b|prononcez|\b[Dd]ites\b(?!\s*«)|\bdites-(?:le|la|les)\b")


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


def base(mot):
    """Forme de base pour compter les leçons : sans voyelles, alif sans hamza, sans article."""
    s = cle_tri(mot)
    return s[2:] if s.startswith("ال") and len(s) > 3 else s


PRODUCTION = {"ecrire", "ordre"}
# Reconnaître (rang 1), associer, compléter, reconstruire, écrire avec les lettres proposées, écrire seul (MAD-017).
GUIDAGE = {"rapide": 0, "vf": 1, "ecoute": 1, "qcm": 1, "relier": 3, "tri": 3, "completer": 4, "ordre": 5, "erreur": 5,
           "ecrire": 6, "libre": 7, "oral": 7, "redaction": 8}
# V2, lot 3 : plus d'exemption par numéro. Toute leçon suit le socle commun, puis le profil de son type.
# Une règle assouplie dans un profil ou une exception dit pourquoi, et par quel contrôle elle est remplacée.
PROFILS = {
    "ecriture": {"exiges": {"libre"}, "rappel": False, "b": False,
                 "note": "Rappel facultatif dans le fichier : l'appli pose 3 questions des séances d'avant (rappelAncien, MAD-017) ; "
                         "la première séance n'a rien à revoir. Contrôle de remplacement : copie ou dictée (libre) exigée."},
    "grammaire": {"exiges": {"tri", "erreur", "ecrire"}, "rappel": True, "b": True},
    # MAD-013 : plus de dictée de phrase exigée (une phrase n'a plus de son, décision du 17 décembre 2026) ;
    # la production écrite reste exigée (libre), et un son de phrase est refusé partout (« audio » d'un seul mot).
    "lecture": {"exiges": {"rapide", "libre", "oral"}, "rappel": True, "b": True},
    "expression": {"exiges": {"oral", "redaction"}, "rappel": True, "b": True},
}
EXCEPTIONS = {
    ("A-015", "quiz"): (12, "Bilan de l'alphabet : 12 questions pour couvrir les 29 lettres et les signes (ordres V2, lot 3). "
                            "Contrôle de remplacement : exactement 12 questions, dont 2 productions."),
}
# Degrés d'autonomie (V15) : reconnaître, reconstruire (lettres ou mots proposés), produire avec guidage, produire sans choix.
DEGRES = ("reconnaitre", "reconstruire", "guide", "sans_choix")
def degre(item, forme):
    if forme in ("ecrire", "ordre"): return "reconstruire"
    if forme == "libre": return "guide" if item.get("audio") else "sans_choix"
    if forme == "redaction": return "guide" if item.get("debuts") else "sans_choix"
    if forme in ("oral", "rapide"): return "guide"
    return "reconnaitre"


def items_evalues(s):
    for e in s.get("exercices", []):
        for it in e.get("items", []):
            yield it.get("forme", e["forme"]), it, "exercice"
    for q in s.get("quiz", []):
        yield q["forme"], q, "quiz"
    for b in s.get("contenu", []):
        if b.get("t") == "verif":
            yield b["forme"], b, "verification"


def autonomie(s):
    n = dict.fromkeys(DEGRES, 0)
    for forme, it, _ in items_evalues(s):
        n[degre(it, forme)] += 1
    return n


def controler_profil(s, sid, problemes):
    """Socle commun + profil du type de séance (révisions : profil propre). Remplace l'ancienne exemption par numéro."""
    def p(msg): problemes.append("%s (profil %s) : %s" % (sid, s["type"], msg))
    if s["type"] == "revision":
        src = s.get("source", {})
        if not src.get("modules"): p("une révision dit de quels modules elle part (source.modules)")
        for cle in ("contenu", "quiz", "exercices"):
            if s.get(cle): p("une révision n'a pas de « %s » propre : elle est composée à partir des séances" % cle)
        return
    prof = PROFILS[s["type"]]
    for cle in ("objectif", "retenir"):
        if not s.get(cle): p("« %s » manquant (séance en 6 étapes)" % cle)
    # MAD-017 : on explique avant d'interroger, on va du plus guidé au plus autonome, on coupe au-delà de 30 min.
    if "devinette" in s: p("question posée avant la leçon : à placer après l'explication")
    rangs = [GUIDAGE[e["forme"]] for e in s.get("exercices", []) if e.get("forme") in GUIDAGE]
    if rangs != sorted(rangs): p("exercices à ranger du plus guidé au plus autonome")
    if s.get("quiz") and GUIDAGE.get(s["quiz"][0]["forme"], 0) >= 5: p("le quiz commence par une question à écrire")
    if (duree.estimer(s)["Séance"] > 30) != (s.get("jours") == 2): p("deux jours si, et seulement si, la séance dépasse 30 min (estimées)")
    if len(s.get("questions", [])) != 5: p("5 questions fréquentes attendues")
    nv = sum(b.get("t") == "verif" for b in s.get("contenu", []))
    if not 1 <= nv <= 3: p("%d vérification(s) dans la leçon : une par partie, 3 parties au plus" % nv)
    if prof["rappel"] and not 2 <= len(s.get("rappel", [])) <= 3: p("rappel de 2 ou 3 questions attendu")
    comps = s.get("competences", {})
    central = s.get("competence")
    if not central or central not in comps: p("compétence centrale manquante ou non déclarée")
    sec = s.get("secondaires", [c for c in comps if c != central])
    if len(sec) > 2 or central in sec or any(c not in comps for c in sec):
        p("au plus deux objectifs secondaires, déclarés (les autres compétences sont des étiquettes de diagnostic)")
    for forme, it, ou in items_evalues(s):
        if not it.get("comp"): p("%s %s sans compétence (pas de rattachement générique au titre)" % (ou, it.get("id")))
    quiz = s.get("quiz", [])
    exc = EXCEPTIONS.get((sid, "quiz"))
    if len(quiz) != (exc[0] if exc else 8): p("quiz de %d questions, %d attendues" % (len(quiz), exc[0] if exc else 8))
    if sum(q.get("forme") in PRODUCTION for q in quiz) < 2: p("au moins 2 questions de production au quiz (écrire, remettre en ordre)")
    if central and not any(q.get("comp") == central for q in quiz): p("la compétence centrale doit être mesurée au quiz")
    formes = {f for f, _, ou in items_evalues(s) if ou == "exercice"}
    manque = prof["exiges"] - formes
    if manque: p("exercices attendus pour ce type : %s" % ", ".join(sorted(manque)))
    for forme, it, ou in items_evalues(s):
        if len((it.get("audio") or "").split()) > 1:
            p("%s %s : son d'une phrase (plus d'un mot) : aucun son pour une phrase (MAD-013) ; écrire la phrase à lire, ou dicter un mot" % (ou, it.get("id")))
    if prof["b"]:
        ex = [(f, it) for f, it, ou in items_evalues(s) if ou == "exercice"]
        if not any(degre(it, f) == "sans_choix" for f, it in ex): p("au moins une réponse personnelle sans liste (libre ou rédaction sans amorces)")
        if not any(it.get("transfert") for _, it in ex): p("au moins une tâche de transfert (« transfert »: true)")


# V4 (lots 5C, 5H, 5I) : les cinq leçons pilotes ont des exemples corrigés, « À vous de jouer », les aides
# « Je n'ai pas compris » et un schéma d'album à reconstruire. Les autres séances les recevront après validation.
PILOTES = ("A-001", "A-002", "A-004", "B-001", "B-006")
# G3 à G5 (arbitrage du 12 décembre 2026) : séances passées au format V4 après les pilotes, mêmes exigences.
GENERALISEES = ("A-003", "A-005", "A-006", "A-007", "A-008", "A-009", "A-010", "A-011",
                "A-012", "A-013", "A-014", "A-015", "B-002", "B-003", "B-004", "B-005")
V4 = PILOTES + GENERALISEES
# G1b : séances de l'alphabet soumises aux trois niveaux (acquis, en apprentissage, découverte)
DECOUVERTE = ("A-001", "A-002", "A-004") + tuple(s for s in GENERALISEES if s.startswith("A-"))
ARTICLE = "A-011"  # séance qui enseigne l'article الْ (G1b : il ne rend pas un mot illisible à partir de là)
DIALOGUES = ("B-005",)  # G2 : séances dont les dialogues suivent les dix activités demandées (étendu au fil de la généralisation)
# Lettres d'un mot pour les niveaux de l'alphabet : hamza portée = sa lettre support + ء ; ى et ة restent des lettres à part.
SUPPORTS = {"أ": "اء", "إ": "اء", "آ": "اء", "ؤ": "وء", "ئ": "يء"}


def lettres_de(mot):
    return set("".join(SUPPORTS.get(c, c) for c in squelette(mot) if LETTRE.search(c)))

SORTES = ("direct", "variation", "contraste")
CHAMPS_AIDE = ("simple", "exemple", "compare", "erreur", "prerequis")


def controler_v4(s, sid, problemes, ids_seances):
    """P01 (3 exemples par notion), P02 (raisonnement), P05/P06 (aides graduées, production autonome), 5H, 5I."""
    def p(msg): problemes.append("%s (V4) : %s" % (sid, msg))
    pilote = sid in V4
    for t in chaines(s):  # MAD-010 : parcours silencieux, toutes séances
        m = PAROLE.search(t)
        if m:
            p("invitation à parler interdite (MAD-010) : « %s »" % t[max(0, m.start() - 30):m.end() + 30])
    # Comparaison de sons (MAD-009) : titre, explication, paires de deux textes.
    for i, b in enumerate(s.get("contenu", [])):
        if b.get("t") == "contraste" and not (b.get("titre") and b.get("fr") and b.get("paires")
                                            and all(len(x) == 2 and all(isinstance(t, str) and t for t in x) for x in b["paires"])):
            p("comparaison n°%d invalide (titre, fr, paires de deux textes)" % (i + 1))
    # Correction (arbitrage du 12 décembre 2026) : chaque correction dit pourquoi (une phrase en français, pas seulement la réponse)
    # et comment réussir une question semblable (un conseil par compétence, affiché sous la correction).
    if pilote:
        for c in s.get("competences", {}):
            if not (s.get("conseils") or {}).get(c, "").strip():
                p("compétence sans conseil « pour une question semblable » : %s" % c)
        for c in set(s.get("conseils") or {}) - set(s.get("competences", {})):
            p("conseil d'une compétence non déclarée : %s" % c)
        evalues = [({"forme": e["forme"], **it}) for e in s.get("exercices", []) for it in e["items"]] + s.get("quiz", []) + [b for b in s.get("contenu", []) if b.get("t") == "verif"]
        for it in evalues:
            if it["forme"] in SANS_CORRIGE:
                continue
            txt = re.sub("[\u0600-\u06FF]+", " ", it.get("corrige") or it.get("explication") or "")
            if len(re.findall("[A-Za-zÀ-ÿ]{2,}", txt)) < 3:
                p("correction sans explication (pourquoi) : %s" % it.get("id"))
    ec = s.get("exemples_corriges")
    if pilote and not ec: p("leçon pilote sans exemples corrigés (P01)")
    vus = set()
    for k, n in enumerate(ec or [], 1):
        items = n.get("items", [])
        if not n.get("notion") or n.get("comp") not in s.get("competences", {}):
            p("notion %d : titre ou compétence déclarée manquant" % k)
        if len(items) < 3: p("notion « %s » : %d exemple(s) corrigé(s), 3 au minimum (P01)" % (n.get("notion"), len(items)))
        if {x.get("sorte") for x in items} != set(SORTES): p("notion « %s » : il faut une application directe, une variation et un contraste" % n.get("notion"))
        for x in items:
            if not str(x.get("id", "")).startswith(sid + ".x") or x["id"] in vus: p("exemple sans identifiant stable ou en double : %s" % x.get("id"))
            vus.add(x.get("id"))
            if set(x) - {"id", "sorte", "consigne", "ar", "fr", "raisonnement", "contraste", "img"}: p("clé inconnue dans l'exemple %s" % x.get("id"))
            if not (x.get("consigne") and x.get("ar") and x.get("fr")): p("exemple %s : consigne, modèle arabe et traduction obligatoires" % x.get("id"))
            r = x.get("raisonnement")
            if not (isinstance(r, list) and len(r) >= 2 and all(isinstance(t, str) and len(t) >= 15 for t in r)):
                p("exemple %s : raisonnement en 2 étapes au moins (P02)" % x.get("id"))
            if x.get("sorte") == "contraste" and not (isinstance(x.get("contraste"), dict) and x["contraste"].get("ar") and x["contraste"].get("fr")):
                p("exemple %s : un contraste montre la forme comparée (contraste.ar, contraste.fr)" % x.get("id"))
    t = s.get("a_toi")
    if pilote and not t: p("leçon pilote sans « À vous de jouer » (production autonome, P06)")
    if t:
        for cle in ("id", "forme", "consigne", "indice", "rappel", "correction", "inedite"):
            if not t.get(cle): p("« À vous de jouer » : %s manquant (indice, rappel, correction expliquée, phrase inédite)" % cle)
        for it, ou in ((t, "a_toi"), (t.get("inedite") or {}, "a_toi.inedite")):
            if it.get("forme") not in ("libre", "ecrire", "ordre", "qcm"): p("%s : forme libre, ecrire, ordre ou qcm" % ou)
            elif it.get("comp") not in s.get("competences", {}): p("%s : compétence non déclarée" % ou)
            else: controler_item({**it, "corrige": it.get("correction")}, it["forme"], "%s %s" % (sid, ou), problemes)  # V4 : « correction » expliquée
            if not str(it.get("id", "")).startswith(sid + ".t"): p("%s : identifiant <séance>.t<n> attendu" % ou)
        # MAD-001 F3 (P06) : dans les pilotes, la phrase inédite fait produire seul (pas un simple choix)
        if sid in PILOTES and (t.get("inedite") or {}).get("forme") not in ("libre", "ecrire", "ordre"):
            p("a_toi.inedite : production attendue (libre, ecrire ou ordre), pas un choix (P06)")
        cible = lambda x: tuple(x.get(k) for k in ("consigne", "ar", "fr", "modele", "rep", "choix"))
        if cible(t.get("inedite") or {})[1:] == cible(t)[1:] or (t.get("inedite") or {}).get("modele", (t.get("inedite") or {}).get("rep", 0)) in (t.get("modele"), t.get("rep")) and (t.get("modele") or t.get("rep")):
            p("« À vous de jouer » : la phrase inédite doit différer de la première (transfert, P14)")
    aides = s.get("aides")
    if pilote and not aides: p("leçon pilote sans aides « Je n'ai pas compris » (5H)")
    nv = sum(b.get("t") == "verif" for b in s.get("contenu", []))
    for a in aides or []:
        if not (isinstance(a.get("partie"), int) and 1 <= a["partie"] <= max(nv, 1)) or not a.get("notion"):
            p("aide : partie (1 à %d) et notion attendues" % max(nv, 1))
        if any(not a.get(c) for c in CHAMPS_AIDE) or set(a) - {"partie", "notion", *CHAMPS_AIDE}:
            p("aide « %s » : les cinq aides attendues (%s), sans autre clé" % (a.get("notion"), ", ".join(CHAMPS_AIDE)))
            continue
        if not (a["exemple"].get("ar") and a["exemple"].get("fr") and a["exemple"].get("explication")): p("aide « %s » : exemple incomplet (ar, fr, explication)" % a["notion"])
        if a["prerequis"].get("seance") and a["prerequis"]["seance"] not in ids_seances: p("aide « %s » : séance du prérequis introuvable" % a["notion"])
    if pilote and aides and not set(range(1, nv + 1)) <= {a["partie"] for a in aides if isinstance(a.get("partie"), int)}:
        p("une aide par partie de la leçon (%d parties)" % nv)
    sc = (s.get("album") or {}).get("schema")
    if pilote and not sc: p("fiche d'album sans schéma à reconstruire (5I)")
    if sc:
        br = sc.get("branches", [])
        ok = sc.get("titre") and 2 <= len(br) <= 6 and all(b.get("titre") and 1 <= len(b.get("items", [])) <= 5 for b in br)
        trous = sc.get("trous", [])
        if not ok or not (2 <= len(trous) <= 6) or any(not (isinstance(x, list) and len(x) == 2 and 0 <= x[0] < len(br) and 0 <= x[1] < len(br[x[0]]["items"])) for x in trous):
            p("schéma d'album invalide (titre, 2 à 6 branches de 1 à 5 points, 2 à 6 trous [branche, point])")


def controler_item(item, forme, ou, problemes):
    # variante (V14) : autre question sur la même distinction, rejouée après une erreur ; même forme et même compétence.
    if "variante" in item:
        v = item["variante"]
        if not isinstance(v, dict) or not v or set(v) & {"id", "forme", "comp", "variante"}:
            problemes.append("%s : variante invalide (ni id, ni forme, ni compétence propres)" % ou)
        elif all(item.get(k) == x for k, x in v.items() if k != "corrige"):
            problemes.append("%s : la variante ne change que le corrigé" % ou)
        else:
            controler_item({k: x for k, x in {**item, **v}.items() if k != "variante"}, forme, ou + " (variante)", problemes)
    for k in FORMES[forme]:
        if k not in item:
            problemes.append("%s : clé « %s » manquante" % (ou, k))
            return
    if forme == "ecrire" and not (isinstance(item["rep"], str) and (item.get("fr") or item.get("audio"))):
        problemes.append("%s : il faut le mot à écrire (rep) et un sens (fr) ou un son (audio)" % ou)
    if forme == "erreur" and not (isinstance(item["faux"], int) and 0 <= item["faux"] < len(item["mots"])):
        problemes.append("%s : « faux » doit désigner un des mots" % ou)
    elif forme == "erreur":
        if not squelette(item["mots"][item["faux"]]).strip(PONCT):
            problemes.append("%s : « faux » désigne une ponctuation" % ou)
        if not (isinstance(item["rep"], int) and 0 <= item["rep"] < len(item["choix"])) or item["choix"][item["rep"]].strip(PONCT + " ") == item["mots"][item["faux"]].strip(PONCT + " "):
            problemes.append("%s : la correction doit être un des choix et différer du mot faux" % ou)
    if forme == "tri" and not (2 <= len(item["colonnes"]) <= 4 and len(item["elements"]) >= 3
                               and all(len(e) == 2 and isinstance(e[1], int) and 0 <= e[1] < len(item["colonnes"]) for e in item["elements"])):
        problemes.append("%s : tri invalide (2 à 4 colonnes, au moins 3 éléments [texte, colonne])" % ou)
    if forme == "redaction" and not (item["attendus"] and isinstance(item.get("phrases", 1), int)):
        problemes.append("%s : rédaction invalide (attendus, phrases)" % ou)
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
    if forme not in SANS_CORRIGE and "corrige" not in item:
        problemes.append("%s : corrigé manquant" % ou)


def main():
    banque = json.load(open(os.path.join(INV, "banque_tout.json"), encoding="utf-8"))["entrees"]
    connus = set()
    lecons_base = {}
    for e in banque:
        for forme in [e["ar"]] + e.get("variantes", []):
            for morceau in forme.split(" / "):
                connus.add(squelette(morceau.strip()))
                # les mots d'une expression imprimée (ex. la salutation complète) sont aussi des mots du relevé
                connus.update(squelette(t.strip(PONCT)) for t in morceau.split() if LETTRE.search(t))
        lecons_base.setdefault(base(e["ar"]), set()).update(l for l in e["lecons"] if not any(k in l for k in ISLAM))
    fiches = {}
    for f in glob.glob(os.path.join(INV, "*.json")):
        if not os.path.basename(f).startswith("banque_"):
            for x in json.load(open(f, encoding="utf-8"))["fiches"]:
                fiches[x["id"]] = x

    tri = json.load(open(os.path.join(INV, "banque_tout_a_revoir_tri.json"), encoding="utf-8"))["decisions"]
    retenues = {cle_tri(d["squelette"]): d["forme_retenue"] for d in tri if d["decision"] == "variante"}
    hors = json.load(open(os.path.join(CONTENU, "hors_livre.json"), encoding="utf-8"))["mots"]
    connus_hors = {squelette(t.strip(PONCT)) for m in hors for t in m["ar"].split()}
    problemes, seances, mots, regles, exemples = [], [], {}, [], []
    rattaches = []  # (séance, pluriel, singulier)
    construites = []  # (module, type, leçon) des séances construites, pour repérer les révisions encore vides
    ids_seances = {os.path.basename(c)[:-5] for c in glob.glob(os.path.join(CONTENU, "seances", "*.json"))}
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
            if s["module"] != "R" or not src.get("modules") or set(src) - {"modules", "types", "lecons", "test", "certifiante"} or any(k in src and not src[k] for k in ("types", "lecons")) or any(s[k] for k in ("mots", "contenu", "exercices", "quiz")):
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
        connus_s = connus | connus_hors if s["module"] == "F" else connus
        # Cahier du 6 décembre 2026 : chaque question évaluée porte un identifiant stable et unique (<séance>.q1, .e0.1…),
        # et sa compétence (« comp ») est déclarée dans « competences » ; réponse libre : mode, variantes et critères valides.
        evalues = [*s.get("quiz", []), *[i for e in s.get("exercices", []) for i in e.get("items", [])], *s.get("rappel", []),
                   *[b for b in s.get("contenu", []) if b.get("t") == "verif"]]
        vus_id = set()
        ordres = {id(i) for e in s.get("exercices", []) if e.get("forme") == "ordre" for i in e.get("items", [])} | {id(i) for i in s.get("quiz", []) if i.get("forme") == "ordre"}
        for it in evalues:
            if not isinstance(it.get("id"), str) or not it["id"].startswith(sid + "."):
                problemes.append("%s : question sans identifiant stable (lancer work/cahier/lot2_ids.py) : %s" % (sid, str(it)[:60]))
            elif it["id"] in vus_id:
                problemes.append("%s : identifiant en double : %s" % (sid, it["id"]))
            vus_id.add(it.get("id"))
            if "comp" in it and it["comp"] not in s.get("competences", {}):
                problemes.append("%s : compétence non déclarée : %s" % (sid, it["comp"]))
            if it.get("mode") not in (None, "lettres", "orthographe", "vocalisation"):
                problemes.append("%s : mode de correction inconnu : %s" % (sid, it["mode"]))
            if "variantes" in it and id(it) in ordres:  # P-09 : autres ordres justes, faits des mêmes mots
                if not (isinstance(it["variantes"], list) and all(isinstance(v, list) and sorted(v) == sorted(it.get("mots", [])) and v != it.get("mots") for v in it["variantes"])):
                    problemes.append("%s : variantes d'ordre invalides (autres ordres des mêmes mots)" % sid)
            elif "variantes" in it and not (isinstance(it["variantes"], list) and all(isinstance(v, str) and v for v in it["variantes"])):
                problemes.append("%s : variantes invalides (liste de réponses admises)" % sid)
            if "criteres" in it and not (isinstance(it["criteres"], list) and all(isinstance(c, dict) and c.get("contient") and (c.get("ok") or c.get("manque")) for c in it["criteres"])):
                problemes.append("%s : critères invalides ({contient: [...], ok, manque})" % sid)
        if s.get("competence") and s["competence"] not in s.get("competences", {}):
            problemes.append("%s : compétence centrale non déclarée : %s" % (sid, s["competence"]))
        controler_profil(s, sid, problemes)
        controler_v4(s, sid, problemes, ids_seances)
        a_apprendre = [m for m in s["mots"] if m.get("cat") != "lettre" and "singulier" not in m]
        if not ecriture and len(a_apprendre) > MAX_MOTS:
            problemes.append("%s : %d mots à apprendre, %d au plus (le reste va dans « glossaire »)" % (sid, len(a_apprendre), MAX_MOTS))
        for m in s["mots"]:
            if set(m) - CHAMPS_MOT:
                problemes.append("%s : clé inconnue dans le mot %s : %s" % (sid, m.get("ar"), ", ".join(set(m) - CHAMPS_MOT)))
            if m.get("hors_livre"):  # mot courant hors livres (module F) : pris dans hors_livre.json, marqué dans l'appli
                h = next((x for x in hors if x["ar"] == m["ar"]), None)
                if s["module"] != "F" or not h:
                    problemes.append("%s : mot hors livre invalide (module F, liste hors_livre.json) : %s" % (sid, m["ar"]))
                elif m["ar"] not in mots:
                    mots[m["ar"]] = {"ar": m["ar"], "fr": m.get("fr", h["fr"]), "cat": h["cat"], "hors_livre": True, "essentiel": m.get("carte", True), "seance": sid}
                continue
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
            if "singulier" in m:  # pluriel rattaché : il va au dos de la carte de son singulier, sans carte propre
                rattaches.append((sid, m["ar"], m["singulier"]))
                continue
            essentiel = m["carte"] if "carte" in m else (cat != "nom propre" and (len(lecons_base.get(base(source["ar"]), ())) >= 2 or cat in CAT_GRAMMATICALES))
            if m["ar"] not in mots:
                mots[m["ar"]] = {k: v for k, v in {
                    "ar": m["ar"], "fr": m.get("fr", source["fr"]), "cat": cat, "img": m.get("img"),
                    "de_moi": m.get("de_moi"), "essentiel": essentiel, "seance": sid,
                    "pluriel": m.get("pluriel"), "passe": m.get("passe"), "present": m.get("present"), "masdar": m.get("masdar"), "racine": m.get("racine"),
                }.items() if v is not None}
            else:  # mot revu dans une séance plus loin : un sens nouveau s'ajoute à la carte (elle garde son nom)
                w = mots[m["ar"]]
                nu = lambda t: re.sub(r"^(un |une |le |la |l'|des )", "", t.lower()).strip()
                if m.get("fr") and nu(m["fr"]) not in nu(w["fr"]):
                    w["fr"] += " ; " + m["fr"]
                for k in ("pluriel", "passe", "present", "masdar", "racine"):
                    if m.get(k) and k not in w:
                        w[k] = m[k]
        cartes_s = [m for m in s["mots"] if mots.get(m["ar"], {}).get("seance") == sid and mots[m["ar"]]["essentiel"] and m.get("cat") != "lettre"]
        if len(cartes_s) > MAX_MOTS:
            problemes.append("%s : %d cartes de mots, %d au plus (choisir avec « carte »)" % (sid, len(cartes_s), MAX_MOTS))
        for g in s.get("glossaire", []):
            if not (g.get("ar") and g.get("fr")) or set(g) - {"ar", "fr"}:
                problemes.append("%s : entrée de glossaire invalide (ar, fr)" % sid)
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
        if "album" in s:
            a = s["album"]
            cles_album = {"titre", "dessin", "ar", "fr", "regle"}
            if not cles_album <= set(a) <= cles_album | {"questions", "schema"} or not all(isinstance(a[k], str) and a[k] for k in cles_album):
                problemes.append("%s : fiche d'album invalide (titre, dessin, ar, fr, regle, questions?)" % sid)
            elif "questions" in a and (not isinstance(a["questions"], list) or len(a["questions"]) != 3 or any(q.get("forme") not in ("qcm", "vf") for q in a["questions"])):
                problemes.append("%s : fiche d'album : 3 questions attendues (globale, détail, réutilisation), en qcm ou vf" % sid)
            elif any(controler_item(q, q["forme"], "%s album question %d" % (sid, k), problemes) for k, q in enumerate(a.get("questions", []), 1)):
                pass
            elif a["dessin"] not in DESSINS:
                problemes.append("%s : dessin d'album inconnu (app/dessins.js) : %s" % (sid, a["dessin"]))
            elif len(a["ar"].split()) > 30:
                problemes.append("%s : texte d'album trop long (30 mots au plus)" % sid)
            elif [len(g.split("\n")) for g in a["ar"].split("\n\n")] != [len(g.split("\n")) for g in a["fr"].split("\n\n")]:
                problemes.append("%s : fiche d'album : la traduction doit suivre les mêmes lignes que l'arabe" % sid)
        frag = morceaux(s)
        for it in [x for x in ((s.get("a_toi") or {}), (s.get("a_toi") or {}).get("inedite") or {}) if x.get("pieges") and x.get("mots")]:
            if not connu("".join(it["mots"]), connus_s):
                problemes.append("%s : mot à assembler inconnu du relevé : %s" % (sid, "".join(it["mots"])))
        for texte in chaines({k: s[k] for k in ("titre_ar", "titre_fr", "mots", "glossaire", "contenu", "exercices", "quiz", "rappel", "objectif", "retenir", "regles", "questions", "album", "exemples_corriges", "a_toi", "aides") if k in s}):
            # Décision du 5 décembre 2026 : aucune référence de verset dans les séances.
            if verset(texte):
                problemes.append("%s : référence de verset interdite : %s" % (sid, texte[:60]))
            for t in tokens_arabes(texte):
                if t in frag:
                    continue
                lettres = len(squelette(t))
                if not connu(t, connus_s) and not (ecriture and lettres <= 2) and not (lettres == 1 and squelette(t) in ALPHABET):
                    problemes.append("%s : mot inconnu du relevé : %s" % (sid, t))
                if lettres_sans_haraka(t) and lettres != 1:
                    problemes.append("%s : harakat incomplets dans %s (lettres : %s)" % (sid, t, " ".join(lettres_sans_haraka(t))))
        # phrases d'exemple pour les cartes : exemples de la leçon, phrases à remettre en ordre, modèles de réponse
        for e in s["exercices"]:
            for it in e["items"]:
                fr = re.search("« (.+?) »", it.get("fr", "")) or re.match("(.+)", it.get("fr", ""))
                if e["forme"] == "ordre":
                    exemples.append({"ar": re.sub(r"\s+([؟،.!])", r"\1", " ".join(it["mots"])), "fr": it["fr"], "seance": sid})
                elif e["forme"] in ("libre", "oral") and fr and it.get("fr"):
                    exemples.append({"ar": it["modele"], "fr": fr.group(1), "seance": sid})
        fiches_txt = ",".join(s["fiche"]) if isinstance(s["fiche"], list) else s["fiche"]
        construites.append((s["module"], s["type"], int((re.search(r"-L(\d+)", fiches_txt) or [0, 0])[1])))
        seances.append({**{k: s[k] for k in ("id", "n", "module", "semaine", "type", "titre_fr", "titre_ar")},
                        **({"album": {k: s["album"][k] for k in ("titre", "dessin")}} if "album" in s else {}),
                        **({"jours": s["jours"]} if "jours" in s else {}),
                        "duree": duree.estimer(s)})
        # MAD-002 : une séance en deux jours se coupe après ses exemples corrigés (jour 1 : rappel, leçon, exemples)
        if "jours" in s and (s["jours"] != 2 or not s.get("exemples_corriges")):
            problemes.append("%s : « jours » vaut 2, et seulement pour une séance qui a des exemples corrigés" % sid)

    # Épreuves indépendantes (ordres V2 : banque distincte des séances, ex. épreuve de l'alphabet EPR-A) :
    # questions toutes vérifiables, identifiants stables, compétences déclarées, mots du relevé entièrement voyellés.
    epreuves = []
    for chemin in sorted(glob.glob(os.path.join(CONTENU, "epreuves", "*.json"))):
        ep = json.load(open(chemin, encoding="utf-8"))
        eid = ep.get("id", os.path.basename(chemin))
        if set(ep) - {"id", "module", "titre_fr", "consigne", "competence", "competences", "quiz"}:
            problemes.append("%s : clé inconnue (%s)" % (eid, ", ".join(set(ep) - {"id", "module", "titre_fr", "consigne", "competence", "competences", "quiz"})))
        if ep.get("competence") not in ep.get("competences", {}):
            problemes.append("%s : compétence centrale non déclarée" % eid)
        vus = set()
        for it in ep.get("quiz", []):
            if not str(it.get("id", "")).startswith(eid + ".") or it["id"] in vus:
                problemes.append("%s : identifiant absent ou en double : %s" % (eid, it.get("id")))
            vus.add(it.get("id"))
            if it.get("comp") not in ep.get("competences", {}):
                problemes.append("%s : compétence non déclarée : %s" % (eid, it.get("comp")))
            if it.get("forme") not in ("qcm", "vf", "ordre", "ecrire") or it.get("audio"):
                problemes.append("%s : %s doit être jugée par l'application, sans son" % (eid, it.get("id")))
            controler_item(it, it.get("forme"), "%s %s" % (eid, it.get("id")), problemes)
        if not any(it.get("comp") == ep.get("competence") for it in ep.get("quiz", [])):
            problemes.append("%s : la compétence centrale n'est pas évaluée" % eid)
        for texte in chaines(ep):
            if verset(texte):
                problemes.append("%s : référence de verset interdite" % eid)
            for tk in tokens_arabes(texte):
                n = len(squelette(tk))
                if not connu(tk, connus) and not (n == 1 and squelette(tk) in ALPHABET):
                    problemes.append("%s : mot inconnu du relevé : %s" % (eid, tk))
                if lettres_sans_haraka(tk) and n != 1:
                    problemes.append("%s : harakat incomplets dans %s" % (eid, tk))
        epreuves.append({"id": eid, "module": ep.get("module"), "titre_fr": ep.get("titre_fr"), "questions": len(ep.get("quiz", []))})

    # P03 (V4) : les exemples corrigés, « À vous de jouer » et les aides d'une leçon de module B n'emploient que des mots
    # déjà montrés ; P13 : l'album non plus. Module A : les mots sont montrés comme des formes (G1b).
    # MAD-001 F6 : seul compte ce qui vient AVANT à l'écran. Ordre d'une séance : Rappel, Leçon (titre, objectif,
    # contenu, mots, glossaire, aides de la leçon), Exemples corrigés, Exercices puis « À vous de jouer »,
    # Synthèse (album), Quiz. Une séance d'avant compte en entier.
    ECRANS = (("lecon", ("titre_ar", "objectif", "rappel", "mots", "glossaire", "contenu")),
              ("exemples", ("exemples_corriges",)), ("exercices", ("exercices",)), ("a_toi", ("a_toi",)),
              ("album", ("album",)), ("quiz", ("quiz",)))
    def mots_de(s, cles):
        return {base(t) for x in chaines({k: s[k] for k in cles if k in s}) for t in tokens_arabes(x)}
    par_seance = {}
    for chemin in glob.glob(os.path.join(CONTENU, "seances", "*.json")):
        s = json.load(open(chemin, encoding="utf-8"))
        if s.get("type") != "revision":
            par_seance[s["id"]] = (s["n"], s, {e: mots_de(s, cles) for e, cles in ECRANS})
    def montre(t, deja):
        # « وَ » ou « فَ » collé au mot (وَالْكِتَابُ) : c'est le mot qui doit avoir été montré
        return base(t) in deja or base(re.sub("^[وف][\u064B-\u0652]*", "", t)) in deja
    for sid, (n, s, ecrans) in sorted(par_seance.items()):
        if sid not in V4 or not sid.startswith("B-"):
            continue
        avant = set().union(*(v for m, _, e in par_seance.values() if m < n for v in e.values()))
        vus = set(avant)
        controles = {"exemples": (("exemples_corriges", "aides"), "P03"), "a_toi": (("a_toi",), "P03"), "album": (("album",), "P13")}
        for ecran, _ in ECRANS:
            if ecran in controles:
                cles, code = controles[ecran]
                deja = vus | (ecrans["lecon"] if code == "P03" else set())
                textes = [s["album"]["ar"]] if ecran == "album" and "album" in s else chaines({k: s[k] for k in cles if k in s})
                for x in textes:
                    for t in tokens_arabes(x):
                        if not montre(t, deja):
                            problemes.append("%s (V4, %s) : %s : %s" % (sid, code, "mot d'album jamais montré" if code == "P13" else "mot jamais montré avant cette séance", t))
            vus |= ecrans[ecran]
    # G1b (arbitrage du 12 décembre 2026) : trois niveaux de vocabulaire dans l'alphabet (module A).
    #   acquis = lisible avec les lettres des séances d'avant (ou mot appris avant) ; en apprentissage = mot ou lettres
    #   de la séance ; découverte = contient une lettre pas encore apprise. Un mot de découverte se montre avec aide
    #   (son, sens sur demande, lettre étudiée mise en évidence) ; une question notée n'en exige jamais le déchiffrage :
    #   seule la lettre ciblée est demandée (choix qui ne diffèrent que par elle, copie d'un modèle, lettres nommées).
    noms_lettres = {x["lettre"]: x["nom"] for x in json.load(open(os.path.join(CONTENU, "alphabet.json"), encoding="utf-8"))["lettres"]}
    seances_a = sorted((json.load(open(c, encoding="utf-8")) for c in glob.glob(os.path.join(CONTENU, "seances", "A-*.json"))), key=lambda s: s["n"])
    appris, mots_avant, article = set(), set(), False
    for s in seances_a:
        sid = s["id"]
        # G3 : dès la séance qui l'enseigne, l'article الْ se lit comme un signe ; seul le nom qui le suit compte
        article = article or sid == ARTICLE
        def lettres_mot(t):
            sq = squelette(t)
            return lettres_de(sq[2:] if article and sq.startswith("ال") and len(sq) > 3 else sq)
        cibles = set().union(set(), *(lettres_de(m["ar"]) for m in s["mots"] if m.get("cat") == "lettre"),
                             *(lettres_de(b["formes"][0]) for b in s.get("contenu", []) if b.get("t") == "formes"))
        avant, ici = set(appris), appris | cibles
        mots_ici = {base(m["ar"]) for m in s["mots"]}
        def niveau(t):
            if base(t) in mots_avant or lettres_mot(t) <= avant:
                return "acquis"
            return "apprentissage" if base(t) in mots_ici or lettres_mot(t) <= ici else "decouverte"
        appris, mots_avant = ici, mots_avant | mots_ici
        if sid not in DECOUVERTE:
            continue
        # MAD-018 : la forme exacte d'abord (دَرْسٌ n'est pas دَرَّسَ, « un stylo » n'est pas « le stylo »), puis le mot sans voyelles
        exact = {**{k: m["fr"] for k, m in mots.items()}, **{g["ar"]: g["fr"] for g in s.get("glossaire", [])}}
        sens = {base(g["ar"]): g["fr"] for g in s.get("glossaire", [])}
        trouves = {}
        for x in chaines({k: s[k] for k in ("album", "exemples_corriges", "contenu", "exercices", "quiz", "rappel", "a_toi", "aides") if k in s}):
            for tk in tokens_arabes(x):
                if niveau(tk) == "decouverte" and len(lettres_de(tk)) > 2 and tk not in morceaux(s):  # syllabe ou lettre : du son, pas de sens
                    if tk.startswith("الْ") and tk[-1] in "ًٌٍ":  # forme volontairement fautive (article + tanwine) : ce n'est pas un mot
                        continue
                    fr = exact.get(tk) or sens.get(base(tk))
                    if not fr:
                        problemes.append("%s (G1b, découverte) : mot de découverte sans traduction (à mettre dans le glossaire) : %s" % (sid, tk))
                    elif tk not in exact and re.match("(le|la|les) |l['’]" if tk[-1] in "ًٌٍ" else "(un|une|du|de la|des) ", fr):
                        problemes.append("%s (découverte) : l'article de « %s » ne va pas avec %s (l'ajouter au glossaire)" % (sid, fr, tk))
                    trouves[tk] = fr
        items = [({"forme": e["forme"], "consigne": e.get("consigne", ""), **it}) for e in s.get("exercices", []) for it in e["items"]]
        items += s.get("quiz", []) + s.get("rappel", []) + [b for b in s.get("contenu", []) if b.get("t") == "verif"]
        items += [x for x in (s.get("a_toi"), (s.get("a_toi") or {}).get("inedite")) if x]
        for it in items:
            # le sens d'un mot de découverte se montre, il ne se demande pas
            if re.search("veut dire|signifie", it.get("consigne", "")):
                durs = sorted({tk for x in (it.get("consigne", ""), it.get("ar", "")) for tk in tokens_arabes(x) if len(squelette(tk)) > 1 and niveau(tk) == "decouverte"})
                if durs:
                    problemes.append("%s (G1b, découverte) : %s demande le sens d'un mot de découverte : %s" % (sid, it.get("id", "?"), " ".join(durs)))
            for champ in ("rep", "modele", "mot", "paires", "elements", "mots", "choix"):
                if champ not in it or (champ == "rep" and not isinstance(it[champ], str)):
                    continue
                valeur = it[champ]
                if champ == "mots" and all(len(squelette(m)) == 1 for m in valeur):  # lettres à remettre en ordre = le mot entier
                    valeur = "".join(valeur)
                durs = sorted({tk for x in chaines(valeur) for tk in tokens_arabes(x) if len(squelette(tk)) > 1 and niveau(tk) == "decouverte" and tk not in morceaux(s)})  # une lettre seule est l'objet même de l'alphabet
                if not durs:
                    continue
                if champ == "choix":  # choix qui ne diffèrent que par la lettre ciblée : on ne reconnaît qu'elle
                    reste = {"".join(c for c in squelette(str(c_)) if c not in cibles) for c_ in it["choix"]}
                    if len(reste) == 1:
                        continue
                if champ in ("rep", "modele"):  # copie d'un modèle affiché, ou lettres nommées une à une dans la consigne
                    copie = squelette(it.get("ar", "")) == squelette(it[champ])
                    # lettres nommées dans la consigne, sauf celles de la séance (on les étudie : MAD-001 F3)
                    nommees = all(c in cibles or re.sub("[ʾ’]", "'", noms_lettres.get(c, "\0")) in re.sub("[ʾ’]", "'", it.get("consigne", "")) for c in squelette(it[champ]) if c in noms_lettres)
                    if copie or nommees:
                        continue
                problemes.append("%s (G1b, découverte) : %s demande de déchiffrer un mot de découverte (%s) : %s" % (sid, it.get("id", "?"), champ, " ".join(durs)))
        for x in seances:
            if x["id"] == sid:
                x["decouverte"], x["cibles"] = dict(sorted(trouves.items())), "".join(sorted(cibles))
    # G2 (arbitrage du 12 décembre 2026) : un dialogue (au moins deux personnes) est suivi de sa pratique (écoute complète,
    # phrase par phrase, jeu de rôle écrit, inversion des rôles, sans prise de parole depuis MAD-010 : bloc « pratique ») ;
    # la séance fait compléter une réplique, changer de situation et répondre pour soi sans modèle visible.
    for sid in DIALOGUES:
        s = json.load(open(os.path.join(CONTENU, "seances", sid + ".json"), encoding="utf-8"))
        qui, groupes = [], []
        for b in s["contenu"] + [{"t": "titre"}]:
            d = re.match(r"^([A-ZÀ-Ý][\w'-]+) : ", b.get("fr", "")) if b.get("t") == "exemple" else None
            if d:
                qui.append(d.group(1))
                continue
            if qui:
                groupes.append((qui, b.get("t") == "pratique"))
            if b.get("t") == "pratique" and not qui:
                problemes.append("%s (G2) : bloc « pratique » sans dialogue juste avant" % sid)
            qui = []
        for q, pratique in groupes:
            if len(set(q)) >= 2 and not pratique:
                problemes.append("%s (G2) : dialogue (%s) sans pratique juste après" % (sid, " / ".join(dict.fromkeys(q))))
        items = [it for e in s["exercices"] for it in e["items"]]
        orales = [it for e in s["exercices"] if e["forme"] == "oral" for it in e["items"]]
        if not any(it.get("replique") for it in items):
            problemes.append("%s (G2) : aucune réplique de dialogue à compléter (« replique »)" % sid)
        if not any(it.get("situation") for it in orales):
            problemes.append("%s (G2) : aucun jeu de rôle dans une autre situation (« situation »)" % sid)
        if not any(it.get("personnel") and it.get("question") and not it.get("debuts") for it in orales):
            problemes.append("%s (G2) : aucune réponse personnelle sans modèle visible ni amorces (« personnel »)" % sid)
    # Un exercice qui note un mot (« mot ») doit viser une carte : une lettre, un mot ou une expression d'une séance
    for chemin in sorted(glob.glob(os.path.join(CONTENU, "seances", "*.json"))):
        s = json.load(open(chemin, encoding="utf-8"))
        items = [it for e in s.get("exercices", []) for it in e["items"]] + s.get("quiz", []) + s.get("rappel", []) + [b for b in s.get("contenu", []) if b.get("t") == "verif"]
        for it in items:
            if it.get("mot") and it["mot"] not in mots:
                problemes.append("%s : l'exercice note « %s », qui n'est le mot d'aucune séance (pas de carte)" % (s["id"], it["mot"]))
    # Pluriels rattachés : portés par la carte du singulier (« pluriel de… ? » dès la boîte 3)
    for sid, pl, sg in rattaches:
        if sg not in mots:
            problemes.append("%s : %s est rattaché à %s, qui n'est le mot d'aucune séance" % (sid, pl, sg))
        elif mots[sg].get("pluriel", pl) != pl:
            problemes.append("%s : %s a déjà un autre pluriel (%s)" % (sid, sg, mots[sg]["pluriel"]))
        else:
            mots[sg]["pluriel"] = pl
    # Mots courants hors livres (module F) : vérifiés ici, affichés à part dans le Lexique
    # un mot « hors livre » ne doit pas être dans les tomes (comparaison sans voyelles, ni article, ni hamza)
    cle_hl = lambda t: re.sub("^ال", "", re.sub("[أإآ]", "ا", squelette(t).replace(" ", "")))
    dans_livres = {cle_hl(f) for e in banque for f in [e["ar"]] + e.get("variantes", [])}
    for m in hors:
        if set(m) - {"ar", "fr", "cat", "theme"} or not (m.get("ar") and m.get("fr") and m.get("cat") and m.get("theme")):
            problemes.append("hors_livre.json : entrée invalide %s" % m.get("ar"))
        elif cle_hl(m["ar"]) in dans_livres:
            problemes.append("hors_livre.json : %s est déjà dans les tomes (le prendre du relevé)" % m["ar"])
        if verset(m.get("fr", "")) or verset(m.get("ar", "")):
            problemes.append("hors_livre.json : référence de verset interdite : %s" % m.get("ar"))
        for t in tokens_arabes(m["ar"]):
            if lettres_sans_haraka(t):
                problemes.append("hors_livre.json : harakat incomplets dans %s" % t)
    # Tableaux de grammaire : chaque mot arabe vient du relevé, voyelles complètes
    gram = json.load(open(os.path.join(CONTENU, "grammaire.json"), encoding="utf-8"))
    for tb in gram["tableaux"]:
        if not (tb.get("id") and tb.get("titre") and tb.get("colonnes") and tb.get("lignes")) or any(len(l) != len(tb["colonnes"]) for l in tb["lignes"]):
            problemes.append("grammaire.json : tableau invalide %s" % tb.get("id"))
    for texte in chaines(gram):
        if verset(texte):
            problemes.append("grammaire.json : référence de verset interdite : %s" % texte[:60])
        for t in tokens_arabes(texte):
            # terminaison seule (« ـكُمَا ») ou forme régulière ajoutée par nous et marquée ✎ : pas cherchée dans le relevé
            if len(squelette(t)) > 1 and not connu(t, connus) and not t.startswith("ـ") and "✎" not in texte:
                problemes.append("grammaire.json : mot inconnu du relevé : %s" % t)
            if lettres_sans_haraka(t) and len(squelette(t)) > 1:
                problemes.append("grammaire.json : harakat incomplets dans %s" % t)

    # Fiches des lettres : les 29 lettres, textes complets, mot d'exemple pris dans le relevé
    alpha = json.load(open(os.path.join(CONTENU, "alphabet.json"), encoding="utf-8"))
    lettres = [x["lettre"] for x in alpha["lettres"]]
    if sorted(lettres) != sorted(ALPHABET - {"ى", "ة"}):
        problemes.append("alphabet.json : il faut les 29 lettres, une fois chacune")
    for x in alpha["lettres"]:
        if any(not x.get(k) for k in ("nom", "son", "point", "trace")) or not x.get("exemple", {}).get("ar"):
            problemes.append("alphabet.json : fiche incomplète pour %s" % x["lettre"])
    # V4 (5D) : nom vocalisé de la lettre (nom_ar) = métalangue, hors relevé (décision J10, « à relire ») mais voyelles complètes ;
    # mots = la lettre au début, au milieu, à la fin (place, i = position de la lettre dans le mot vocalisé)
    noms_lettres = set()
    for x in alpha["lettres"]:
        if x.get("nom_ar"):
            noms_lettres.add(x["nom_ar"])
            if lettres_sans_haraka(x["nom_ar"]): problemes.append("alphabet.json : harakat incomplets dans le nom %s" % x["nom_ar"])
        formes_l = {"ء": "ءأإؤئ"}.get(x["lettre"], x["lettre"])
        for m in x.get("mots", []):
            if m.get("place") not in ("debut", "milieu", "fin") or not m.get("fr") or not (isinstance(m.get("i"), int) and 0 <= m["i"] < len(m.get("ar", "")) and m["ar"][m["i"]] in formes_l):
                problemes.append("alphabet.json : mot de la lettre %s invalide : %s" % (x["lettre"], m.get("ar")))
    for texte in chaines(alpha):
        if verset(texte):
            problemes.append("alphabet.json : référence de verset interdite : %s" % texte[:60])
        for t in tokens_arabes(texte):
            if t in noms_lettres:
                continue
            if len(squelette(t)) > 1 and not connu(t, connus):
                problemes.append("alphabet.json : mot inconnu du relevé : %s" % t)
            if lettres_sans_haraka(t) and len(squelette(t)) > 1 and t not in ("لا",):
                problemes.append("alphabet.json : harakat incomplets dans %s" % t)
    if not seances:
        problemes.append("aucune séance trouvée dans %s" % CONTENU)
    if len({x["n"] for x in seances}) != len(seances):
        problemes.append("numéros de séance en double")
    # MAD-014 (4.1) : une chadda porte toujours sa voyelle (le signe seul « ـّ » et les relevés du livre sont exceptés).
    sans_voyelle = re.compile("(?<![\u064B-\u0650\u0640])\u0651(?![\u064B-\u0650])")
    def chaddas(x, ou, cle=""):
        if isinstance(x, dict):
            for k, v in x.items():
                if k != "releve": chaddas(v, ou, k)
        elif isinstance(x, list):
            for v in x: chaddas(v, ou, cle)
        elif isinstance(x, str) and sans_voyelle.search(x):
            problemes.append("%s : chadda sans voyelle dans %s" % (ou, x[:40]))
    for f in sorted(glob.glob(os.path.join(CONTENU, "seances", "*.json"))) + [os.path.join(CONTENU, "alphabet.json")]:
        chaddas(json.load(open(f, encoding="utf-8")), os.path.basename(f))
    # MAD-018 : fautes de l'audit du 24 décembre 2026, fermées par un contrôle.
    vf, vues = {True: 0, False: 0}, set()
    for s in seances_a + [json.load(open(c, encoding="utf-8")) for c in glob.glob(os.path.join(CONTENU, "seances", "B-*.json"))]:
        for x in chaines(s):
            m = re.search(r"[؀-ۿ]\. : |\. = |؟ \?|؟\.(?!\.)|[āīū]’", x)
            if m:
                problemes.append("%s : ponctuation ou translittération à corriger (« %s ») : %s" % (s["id"], m.group(), x[:50]))
        if s["module"] != "A":
            continue
        vues |= set("اوي") if s["n"] == 2 else {m["ar"] for m in s["mots"] if m.get("cat") == "lettre"}
        notes = [({"forme": e["forme"], "consigne": e.get("consigne", ""), **it}) for e in s["exercices"] for it in e["items"]] + s["quiz"]
        for it in notes:
            if it["forme"] == "vf":
                vf[it["rep"]] += 1
            # A-001 présente les formes avant les lettres ; une lettre visible dans le mot montré peut être proposée
            seules = {str(c).strip("ـ") for c in it.get("choix", [])}
            tard = sorted(c for c in seules if s["n"] > 1 and len(c) == 1 and LETTRE.search(c) and c not in vues and c not in squelette(it.get("ar", "") + it["consigne"]))
            if tard:
                problemes.append("%s : %s propose une lettre pas encore enseignée : %s" % (s["id"], it["id"], " ".join(tard)))
    if max(vf.values()) > 0.6 * sum(vf.values()):
        problemes.append("module A : vrai/faux déséquilibrés (%d vrais, %d faux)" % (vf[True], vf[False]))
    # MAD-011 (C1) : tout l'arabe écoutable a son fichier son (une séance avec une cible sans son est refusée).
    import sons  # noqa: E402
    problemes += ["sons : " + x for x in sons.couverture()]
    print("seances:", len(seances), "| mots:", len(mots), "| essentiels:", sum(m["essentiel"] for m in mots.values()))
    # P-08 (MAD-015) : 8 mots nouveaux en carte au plus par séance B (décision du propriétaire, 24 décembre 2026) ;
    # les autres mots de la séance restent affichés, en découverte ("carte": false, choix : work/mad015_charge_b.py).
    charge = {}
    for m in mots.values():
        if m.get("essentiel") and str(m.get("seance", "")).startswith("B-"):
            charge[m["seance"]] = charge.get(m["seance"], 0) + 1
    trop = ["%s : %d" % (k, n) for k, n in sorted(charge.items()) if n > CHARGE_B_MAX]
    print("charge B (mots nouveaux en carte, <= %d) :" % CHARGE_B_MAX, ", ".join(trop) if trop else "conforme")
    problemes += ["charge B : %s mots nouveaux en carte (au plus %d)" % (x, CHARGE_B_MAX) for x in trop]
    problemes = list(dict.fromkeys(problemes))  # sans doublons, dans l'ordre
    print("problemes:", "\n  " + "\n  ".join(problemes) if problemes else "aucun")
    if problemes:
        sys.exit(1)
    # Révision « vide » : aucune séance construite ne correspond à sa source (comme composerRevision dans app.js).
    # L'accueil et le calendrier la passent jusqu'à ce que ses séances existent.
    for x in seances:
        src = x.get("source")
        if src and not any(m in src["modules"] and (not src.get("types") or ty in src["types"])
                           and (not src.get("lecons") or src["lecons"][0] <= l <= src["lecons"][1]) for m, ty, l in construites):
            x["vide"] = True
    seances.sort(key=lambda x: x["n"])
    # version du programme et de la banque, gardée avec chaque examen (ordres V2) : empreinte des séances et épreuves
    empreinte = hashlib.sha1(b"".join(open(f, "rb").read() for f in sorted(glob.glob(os.path.join(CONTENU, "seances", "*.json")) + glob.glob(os.path.join(CONTENU, "epreuves", "*.json"))))).hexdigest()[:10]
    ecrire("index.json", {"total": TOTAL, "modules": MODULES, "totaux_types": TOTAUX_TYPES, "version": empreinte, "seances": seances, "epreuves": epreuves})
    # Phrases à trou (cartes, dès la boîte 4) : nos phrases d'exemple qui contiennent un mot essentiel d'un seul tenant
    simples = {m["ar"] for m in mots.values() if m["essentiel"] and m["cat"] != "lettre" and " " not in m["ar"]}
    phrases = []
    for e in exemples:
        trouves = [t for t in dict.fromkeys(re.sub(r"[؟،.!]", "", x) for x in e["ar"].split()) if t in simples]
        if trouves and len(e["ar"].split()) >= 2:
            phrases.append({**e, "mots": trouves})
    ecrire("mots.json", {"mots": list(mots.values()), "regles": regles, "phrases": phrases,
                         "hors_livre": [{**m, "hors_livre": True} for m in hors if m["ar"] not in mots]})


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
assert list(tokens_arabes("فِي الْبَيْت___ .")) == ["فِي", "الْبَيْتُ"] and base("الْكِتَابُ") == base("كِتَابٌ") == "كتاب"

if __name__ == "__main__":
    main()
