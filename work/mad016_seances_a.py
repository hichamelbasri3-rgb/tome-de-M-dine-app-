"""MAD-016 : séances A. Chaque leçon s'appuie sur des mots qui contiennent sa lettre ; textes harmonisés.
Lancer une seule fois : python3 -I work/mad016_seances_a.py"""
import json, os, re
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "app/content/fr/seances")
S = {n: json.load(open(f"{D}/A-{n:03d}.json", encoding="utf-8")) for n in range(1, 16)}

def par_id(o, i):
    if isinstance(o, dict):
        if o.get("id") == i: return o
        o = list(o.values())
    if isinstance(o, list):
        for x in o:
            r = par_id(x, i)
            if r is not None: return r

def maj(n, i, **k):
    x = par_id(S[n], i); assert x, i
    for c, v in k.items():
        assert c in x, (i, c); x[c] = v

def bloc(n, ar):
    r = [b for b in S[n]["contenu"] if b.get("ar") == ar and b["t"] == "exemple"]; assert len(r) == 1, ar
    return r[0]

def remplacer(n, avant, apres):
    """Partout dans la séance n ; refuse si le texte est absent."""
    t = json.dumps(S[n], ensure_ascii=False); assert avant in t, (n, avant)
    S[n] = json.loads(t.replace(avant, apres))

# ---------- A-001 : tout sur ب ----------
a = S[1]
bloc(1, "دَرْسٌ").update(ar="بَارِدٌ", fr="« froid » : ا et ر ne touchent pas la lettre qui les suit. Le mot se coupe deux fois.")
maj(1, "A-001.e3.2", ar="بَارِدٌ", fr="froid", rep="بَارِدٌ", corrige="بَارِدٌ : ب, ا, ر, د. ب s'attache à ا ; ا et ر ne s'attachent pas à la lettre suivante : بَا · رِ · دٌ.")
maj(1, "A-001.q5", consigne="Dans ثَوْبٌ « un vêtement », combien de groupes de lettres attachées voyez-vous ?", ar="ثَوْبٌ", choix=["2", "1", "3"], corrige="2 groupes : ث et و, puis ب. و ne s'attache pas à la lettre suivante : le dernier ب est seul.")
maj(1, "A-001.x4", consigne="Combien de groupes de lettres dans بَارِدٌ « froid » ?", ar="بَارِدٌ", fr="froid", raisonnement=[
    "ب s'attache à ا, mais ا ne s'attache pas à la lettre suivante : le premier groupe est بَا.",
    "ر ne s'attache pas non plus à la lettre suivante : il est seul.",
    "د est seul à la fin : trois groupes, بَا · رِ · دٌ."])
maj(1, "A-001.x5", consigne="Où se coupe بَرِيدٌ « le courrier » ?", ar="بَرِيدٌ", fr="le courrier, la poste", raisonnement=[
    "De droite à gauche : ب, ر, ي, د.",
    "ب s'attache à ر, mais ر ne s'attache pas à la lettre suivante : le mot se coupe après ر.",
    "ي commence un nouveau groupe et s'attache à د : deux groupes, ب et ر, puis ي et د.",
    "C'est toujours un seul mot : l'espace entre deux mots est plus large que cette petite coupure."])
maj(1, "A-001.x6", consigne="Dans بَيْتٌ « une maison », le mot se coupe-t-il ?", ar="بَيْتٌ", fr="une maison", raisonnement=[
    "De droite à gauche : ب, ي, ت. Aucune de ces lettres ne fait partie de ا د ذ ر ز و.",
    "Elles s'attachent donc toutes : un seul groupe, sans coupure.",
    "Contraste avec بَابٌ : là, ا arrête le groupe, et le dernier ب reste seul."])
x = a["aides"][1]["exemple"]; assert x["ar"] == "دَرْسٌ"
x.update(ar="بَارِدٌ", fr="froid", explication="ا et ر ne s'attachent pas à la suivante : trois groupes, بَا · رِ · دٌ.")
al = a["album"]
al.update(ar="بَيْتٌ\nبَابٌ\n\nكِتَابٌ", fr="une maison\nune porte\n\nun livre")
al["questions"][0].update(consigne="Question globale : quelle lettre retrouvez-vous dans ces trois mots ?", choix=["ب", "ر", "د"], corrige="ب est dans les trois mots, sous des formes différentes. Son point reste toujours dessous.")
al["questions"][1].update(consigne="Détail : combien de groupes de lettres dans بَيْتٌ ?", choix=["un", "deux", "trois"], corrige="Un seul : ب, ي et ت s'attachent toutes à la lettre suivante.")
a["glossaire"] = [{"ar": m, "fr": f} for m, f in (("بَيْتٌ", "une maison"), ("بَارِدٌ", "froid"), ("بَرْدٌ", "le froid"), ("بَرِيدٌ", "le courrier, la poste"), ("ثَوْبٌ", "un vêtement"))]
for vieux, neuf in (("ب est liée seulement", "ب est lié seulement"), ("ب serait seule alors qu'elle", "ب serait seul alors qu'il"), ("د reste seule", "د reste seul")): remplacer(1, vieux, neuf)
a = S[1]
a["conseils"]["A001.non_liees"] = "Repérez ا د ذ ر ز و : le mot se coupe juste après elles."
a["conseils"]["A001.liaison.apres_alif"] = "Après ا (ou د ذ ر ز و), la lettre suivante ne touche rien à sa droite. Elle s'attache à gauche s'il reste une lettre ; sinon, elle est seule."

# ---------- A-004 : le point de ج est à l'intérieur ; ح, un souffle sans raclement ----------
remplacer(4, "un point sous le corps", "un point à l'intérieur")
remplacer(4, "ج : point sous le corps", "ج : point à l'intérieur")
remplacer(4, "(sous le corps, absent, au-dessus)", "(à l'intérieur, absent, au-dessus)")
remplacer(4, "sans aucun frottement", "sans aucun raclement")
t4 = json.dumps(S[4], ensure_ascii=False); S[4] = json.loads(t4.replace("souffle sans frottement", "souffle sans raclement").replace("sans frottement", "sans raclement"))
remplacer(14, "souffle léger, comme pour embuer une vitre", "souffle léger, à peine plus fort qu'un soupir")

# ---------- A-005 : la chadda sur les lettres du jour ----------
bloc(5, "سُكَّرٌ").update(ar="جَيِّدٌ", fr="« bon » : jay-yi-dun, le ي est doublé.")
maj(5, "A-005.e1.4", ar="حَادٌّ", choix=["د", "ح", "ا"], corrige="La chadda est sur le د : ḥāddun.")
v = [b for b in S[5]["contenu"] if b["t"] == "verif" and b.get("ar") == "سُكَّرٌ"]; assert len(v) == 1
v[0].update(consigne="Vérifiez : dans جِدًّا « très », quelle lettre se prononce deux fois ?", ar="جِدًّا", choix=["د", "ج", "ا"], corrige="La chadda est sur د : jid-dan.")
maj(5, "A-005.q4", consigne="Comment se lit جِدًّا « très » ?", choix=["jiddan", "jidan", "jīdan"], corrige="La chadda double le d : jiddan.")
S[5]["retenir"] = [r.replace("سُكَّرٌ = suk-ka-run", "جِدًّا = jid-dan") for r in S[5]["retenir"]]
i = S[5]["a_toi"]["inedite"]
i.update(consigne="Mot nouveau : dans دَرَّسَ « il a enseigné », quelle lettre est doublée ?", ar="دَرَّسَ", choix=["ر", "د", "س"], correction="La chadda est sur ر : dar-ra-sa, avec un r appuyé.")
g = [x for x in S[5]["glossaire"] if x["ar"] == "سُكَّرٌ"]; assert len(g) == 1
S[5]["glossaire"].remove(g[0]); vus = {x["ar"] for x in S[5]["glossaire"]}
S[5]["glossaire"] += [{"ar": m, "fr": f} for m, f in (("جِدًّا", "très"), ("دَرَّسَ", "il a enseigné")) if m not in vus]
remplacer(5, "On entend y, puis j, puis d", "On entend y, puis dj, puis d")

# ---------- A-006 : وَرْدٌ, aucune lettre attachée ----------
c = S[6]["contenu"]; c.insert(c.index(bloc(6, "زَهْرَةٌ")) + 1, {"t": "exemple", "ar": "وَرْدٌ", "fr": "« des roses » (ر au milieu) : aucune lettre du mot ne touche la suivante."})
c.insert(c.index(bloc(6, "وَرْدٌ")) + 1, {"t": "exemple", "ar": "دَارٌ", "fr": "« une maison » (ر à la fin) : trois lettres, toutes séparées."})

# ---------- A-007 : le son سٌ, entendu seul à la fin de دَرْسٌ ----------
r = next(x for g in S[7]["exemples_corriges"] for x in g["items"] if x["ar"] == "دَرْسٌ")["raisonnement"]
r[-1] += " Avec sa fin -un, il s'écrit سٌ."

# ---------- A-009, A-011, A-014, A-015 ----------
remplacer(9, "« midi » — « la fleur »", "« midi » — « les fleurs »")
maj(11, "A-011.e4.1", audio="الْفَرَحُ", fr="indice : la joie", modele="الْفَرَحُ")
al = S[11]["album"]
al.update(ar="الْوَرَقُ\nالْقَلَمُ\nالْحِبْرُ", fr="le papier\nle stylo\nl'encre")
al["questions"][0].update(consigne="Question globale : de quoi parlent ces trois mots ?", corrige="الْوَرَقُ (le papier), الْقَلَمُ (le stylo) et الْحِبْرُ (l'encre) : ce qu'il faut pour écrire.")
al["questions"][1].update(choix=["الْقَلَمُ", "قَلَمٌ", "وَرَقٌ"], corrige="الْقَلَمُ commence par الْ et finit par une seule voyelle.")
b = al["schema"]["branches"][2]; assert b["items"] == ["حِبْرٌ", "الْحِبْرُ"]; b["items"] = ["قَلَمٌ", "الْقَلَمُ"]
remplacer(14, "La première lettre a deux petites boucles l'une sur l'autre, attachée", "La première lettre a deux petites boucles côte à côte ; elle est attachée")
remplacer(15, "dans Lexique → L'alphabet", "dans l'onglet Alphabet")
remplacer(15, "Écoutez le frottement dans la gorge.", "Écoutez la gorge qui se serre.")
remplacer(15, "Écoutez s'il y a un frottement.", "Écoutez si le son dure (ع) ou s'il s'arrête net (ء).")

# ---------- Partout : pas de note de travail dans le texte de l'élève ----------
NOTE = re.compile(r" \((?:indication approchée, à relire par un arabophone|approximations?(?:, à relire)?)\)")
for n in S:
    t = NOTE.sub("", json.dumps(S[n], ensure_ascii=False))
    t = t.replace("Vous n'avez pas encore vu la leçon : l'erreur ne compte pas.", "Rien n'est compté.")
    S[n] = json.loads(t)
    open(f"{D}/A-{n:03d}.json", "w", encoding="utf-8").write(json.dumps(S[n], ensure_ascii=False, indent=2) + "\n")
