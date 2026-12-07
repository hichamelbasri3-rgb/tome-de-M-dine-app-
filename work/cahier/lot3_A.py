# V2 · lot 3 : séances A au profil « écriture » (6 étapes, compétences, au plus deux objectifs secondaires).
# - A-001 : compétences des copies sur papier, deux productions au quiz (à la place de deux QCM), secondaires ;
# - A-002 : compétences (centrale : brève ou longue), objectif, devinette, retenir, trois vérifications ;
# - A-003 à A-015 : objectif, devinette (réponse absente du titre et de l'objectif), retenir ; secondaires de A-003.
# Mots arabes : tous déjà présents dans les séances (relevé). Rejouable : réécrit les mêmes valeurs.
import json, pathlib
DOSSIER = pathlib.Path(__file__).resolve().parents[2] / 'app/content/fr/seances'
NC = " Vous n'avez pas encore vu la leçon : l'erreur ne compte pas."


def charger(sid):
    return json.loads((DOSSIER / f'{sid}.json').read_text(encoding='utf8'))


def ecrire(s):
    (DOSSIER / f"{s['id']}.json").write_text(json.dumps(s, ensure_ascii=False, indent=2) + '\n', encoding='utf8')


def item(s, iid):
    for x in [*s['quiz'], *[i for g in s['exercices'] for i in g['items']], *[b for b in s['contenu'] if b.get('t') == 'verif']]:
        if x.get('id') == iid:
            return x
    raise KeyError(iid)


def devinette(sid, comp, consigne, choix, corrige, ar=None):
    d = {"forme": "qcm", "id": sid + ".d", "comp": comp, "consigne": consigne + NC, "choix": choix, "rep": 0, "corrige": corrige}
    if ar: d["ar"] = ar
    return d


# ---------- A-001 ----------
s = charger('A-001')
s['secondaires'] = ['A001.formes', 'A001.non_liees']  # A001.sens : étiquette de diagnostic
# V16 : l'objectif donnait la réponse de la devinette (« quatre » formes)
s['objectif'][1] = "reconnaître une même lettre selon sa place dans le mot"
item(s, 'A-001.e4.1')['comp'] = 'A001.formes'
item(s, 'A-001.e4.2')['comp'] = 'A001.formes'
q = {x['id']: x for x in s['quiz']}
# deux productions à la place de deux QCM (q3 forme de fin de ب, q5 « combien de lettres ») ; les QCM de بَابٌ et كَلْبٌ (T01) restent.
q['A-001.q3'].clear(); q['A-001.q3'].update({
    "forme": "ecrire", "id": "A-001.q3", "comp": "A001.liaison.apres_alif",
    "consigne": "Écrivez le mot « une porte » en touchant ces lettres dans l'ordre : bā', puis alif, puis bā'.",
    "fr": "une porte (bābun)", "rep": "بَابٌ",
    "corrige": "بَابٌ : ب au début, lié à ا ; ا ne s'attache pas à la suite, donc le dernier ب est seul."})
q['A-001.q5'].clear(); q['A-001.q5'].update({
    "forme": "ecrire", "id": "A-001.q5", "comp": "A001.non_liees",
    "consigne": "Écrivez le mot « une leçon » en touchant ces lettres dans l'ordre : dāl, puis rā', puis sīn.",
    "fr": "une leçon (darsun)", "rep": "دَرْسٌ",
    "corrige": "دَرْسٌ : د et ر ne s'attachent pas à la lettre suivante ; les trois lettres restent séparées."})
ecrire(s)

# ---------- A-002 ----------
s = charger('A-002')
s['competence'] = 'A002.longues'
s['competences'] = {
    "A002.longues": "Distinguer une voyelle brève d'une voyelle longue",
    "A002.breves": "Lire les trois voyelles brèves",
    "A002.ay": "Lire ay et aw (ي ou و avec soukoun)",
    "A002.ecoute": "Distinguer les voyelles à l'oreille",
}
s['secondaires'] = ['A002.breves', 'A002.ay']
for iid, c in {'e0.1': 'longues', 'e1.1': 'longues', 'e1.2': 'breves', 'e1.3': 'longues', 'e1.4': 'breves', 'e1.5': 'ay',
               'e2.1': 'ecoute', 'e2.2': 'ecoute', 'e2.3': 'ecoute', 'e3.1': 'longues', 'e3.2': 'longues', 'e3.3': 'longues',
               'e4.1': 'longues', 'q1': 'longues', 'q2': 'longues', 'q3': 'longues', 'q4': 'breves', 'q5': 'longues',
               'q6': 'longues', 'q7': 'longues', 'q8': 'longues'}.items():
    item(s, 'A-002.' + iid)['comp'] = 'A002.' + c
s['objectif'] = ["distinguer à l'œil une voyelle brève d'une voyelle longue",
                 "lire les trois voyelles brèves : a, u, i",
                 "lire une syllabe où ي ou و porte un soukoun"]
s['devinette'] = devinette('A-002', 'A002.breves', "À votre avis, combien de voyelles l'arabe a-t-il ?",
                           ["trois, chacune brève ou longue", "cinq", "dix"],
                           "Trois : a, u, i. Chacune existe en version brève et en version longue. La leçon montre comment on les écrit.")
s['retenir'] = ["Fatha ( ـَ ) = a, damma ( ـُ ) = u, kasra ( ـِ ) = i : ce sont les voyelles brèves.",
                "ا après la fatha, و après la damma, ي après la kasra allongent le son : ā, ū, ī.",
                "Avec un soukoun, ي et و n'allongent pas : بَيْ = bay, بَوْ = baw."]
V = [
    (4, {"t": "verif", "id": "A-002.v1", "comp": "A002.breves", "forme": "qcm",
         "consigne": "Vérifiez : le signe est sous la lettre. Comment se lit cette syllabe ?", "ar": "بِ",
         "choix": ["bi", "ba", "bu"], "rep": 0,
         "corrige": "Un trait sous la lettre, c'est la kasra : son i bref. بِ = bi."}),
    (11, {"t": "verif", "id": "A-002.v2", "comp": "A002.ay", "forme": "qcm",
          "consigne": "Vérifiez : و porte un soukoun. Comment se lit cette syllabe ?", "ar": "بَوْ",
          "choix": ["baw", "bū", "bā"], "rep": 0,
          "corrige": "و avec soukoun n'allonge pas : après la fatha, on lit baw. Comparez : بُو = bū (damma, puis و sans signe)."}),
    (None, {"t": "verif", "id": "A-002.v3", "comp": "A002.longues", "forme": "qcm",
            "consigne": "Vérifiez avec un mot nouveau, فِيلٌ « un éléphant » : quelle voyelle longue contient-il ?", "ar": "فِيلٌ",
            "choix": ["ī", "ā", "ū"], "rep": 0,
            "corrige": "Kasra, puis ي sans signe : ī long. فِيلٌ = fīlun. Les autres lettres viendront plus tard."}),
]
contenu = [b for b in s['contenu'] if b.get('t') != 'verif']
assert contenu[3]['ar'] == 'بَ بُ بِ' and 'بَيْ se lit bay' in contenu[12]['fr'], 'A-002 : plan de la leçon changé'
# v1 après l'exemple بَ بُ بِ (partie « brèves »), v2 après la mise en garde sur بَيْ, v3 à la fin (« dans de vrais mots »)
s['contenu'] = contenu[:4] + [V[0][1]] + contenu[4:13] + [V[1][1]] + contenu[13:] + [V[2][1]]
ecrire(s)

# ---------- A-003 à A-015 ----------
A = {
 'A-003': dict(
   objectif=["reconnaître ب, ت et ث sous leurs quatre formes",
             "lire une lettre qui porte un soukoun",
             "reconnaître les nombres de 1 à 6 (à part : sans effet sur le résultat de lecture)"],
   d=('A003.lettres', "Les lettres ب ت ث ont le même corps. À votre avis, comment les distingue-t-on ?",
      ["par leurs points", "par leur longueur", "par leur place sur la ligne"],
      "Par leurs points : un dessous pour ب, deux dessus pour ت, trois dessus pour ث."),
   retenir=["ب : un point dessous. ت : deux points dessus. ث : trois points dessus. Le corps est le même.",
            "Le soukoun ( ـْ ) : la lettre se prononce sans voyelle, collée à la syllabe d'avant (بَيْتٌ = bay-tun)."],
   secondaires=['A003.ecoute', 'A003.signe']),
 'A-004': dict(
   objectif=["reconnaître ج, ح et خ sous leurs quatre formes",
             "distinguer à l'oreille le souffle de ح et le son rauque de خ",
             "lire la fin d'un nom qui porte le tanwine"],
   d=('A004.signe', "Regardez la fin de جَمَلٌ « un chameau » : la voyelle y est écrite deux fois. À votre avis, comment se lit cette fin ?",
      ["-un : la voyelle, puis un son n", "-ū : un u long", "-u : un u bref"],
      "On lit -un : جَمَلٌ = jamalun. C'est le tanwine, présenté dans la leçon.", 'جَمَلٌ'),
   retenir=["Même corps : ج a un point dedans, ح n'a pas de point, خ a un point dessus.",
            "Tanwine : ـٌ = -un, ـٍ = -in, ـً = -an (souvent suivi d'un alif : شُكْرًا)."]),
 'A-005': dict(
   objectif=["reconnaître د et ذ à leur point",
             "distinguer à l'oreille ذ et ث, qui se disent la langue entre les dents",
             "lire une consonne qui porte une chadda"],
   d=('A005.signe', "Dans مُدَرِّسٌ « un enseignant », un petit signe en forme de w est posé sur le ر. À votre avis, que demande-t-il ?",
      ["prononcer la lettre deux fois", "allonger la voyelle", "ne pas prononcer la lettre"],
      "C'est la chadda : la consonne est doublée. مُدَرِّسٌ = mu-dar-ri-sun.", 'مُدَرِّسٌ'),
   retenir=["د : pas de point ; ذ : un point dessus. Les deux ne s'attachent pas à la lettre suivante.",
            "ذ et ث : la langue entre les dents ; la gorge vibre pour ذ, elle reste immobile pour ث.",
            "La chadda ( ـّ ) double la consonne : سُكَّرٌ = suk-ka-run."]),
 'A-006': dict(
   objectif=["reconnaître ر et ز à leur point et à leur place sur la ligne",
             "distinguer à l'oreille ز de ذ et de ج"],
   d=('A006.lettres', "ر et ز ont le même corps. À votre avis, s'attachent-elles à la lettre qui les suit ?",
      ["non, jamais", "oui, toujours", "seulement au début d'un mot"],
      "Non : comme ا, د et ذ, elles ne s'attachent jamais à la lettre suivante."),
   retenir=["ر : pas de point ; ز : un point dessus. Les deux descendent sous la ligne et ne s'attachent pas à la lettre suivante.",
            "ز (z) descend sous la ligne ; ذ (langue entre les dents) reste posé sur la ligne."]),
 'A-007': dict(
   objectif=["reconnaître س et ش sous leurs quatre formes",
             "distinguer à l'œil et à l'oreille س et ث",
             "reconnaître les nombres de 7 à 10 (à part : sans effet sur le résultat de lecture)"],
   d=('A007.lettres', "س et ش ont le même corps, avec de petites dents. À votre avis, combien de points porte ش ?",
      ["trois", "un", "deux"], "Trois points dessus. س n'en a pas."),
   retenir=["س : trois dents, pas de point ; ش : même corps, trois points dessus.",
            "س est un s ordinaire ; ث se dit la langue entre les dents. Leurs formes n'ont rien de commun."]),
 'A-008': dict(
   objectif=["reconnaître ص et ض : une boucle, puis une petite dent",
             "distinguer à l'oreille س de ص, et د de ض"],
   d=('A008.ecoute', "Les lettres de cette séance sont dites « emphatiques ». À votre avis, qu'est-ce qui change dans leur son ?",
      ["il devient plus grave et plus plein", "il devient plus long", "il ne se prononce pas"],
      "Le son devient plus grave et plus plein : l'arrière de la langue se relève et recule."),
   retenir=["ص : pas de point ; ض : même corps, un point dessus.",
            "Emphatique : l'arrière de la langue se relève et recule ; le son et les voyelles voisines deviennent plus graves.",
            "س / ص et د / ض changent le sens : الْفَصْلُ « la classe », الْفَضْلُ « le mérite »."]),
 'A-009': dict(
   objectif=["reconnaître ط et ظ à leur haute barre droite",
             "distinguer à l'oreille ت de ط, et ذ de ظ"],
   d=('A009.lettres', "ط et ظ ont le même corps, avec une haute barre droite. À votre avis, qu'est-ce qui les distingue à l'écrit ?",
      ["un point sur ظ", "la longueur de la barre", "un point sous ط"],
      "Un point : ظ en a un dessus, ط n'en a pas."),
   retenir=["ط : pas de point ; ظ : même corps, un point dessus.",
            "ت / ط : t léger, t épais. ذ / ظ : dh léger, dh épais, la langue entre les dents.",
            "ض est un d épais (langue derrière les dents) ; ظ est un dh épais (langue entre les dents)."]),
 'A-010': dict(
   objectif=["reconnaître ع et غ au début, au milieu et à la fin du mot",
             "distinguer à l'oreille غ et خ"],
   d=('A010.lettres', "ع change de forme selon sa place dans le mot. À votre avis, comment est-il au milieu d'un mot ?",
      ["fermé en boucle", "ouvert, comme au début", "identique à sa forme seule"],
      "Fermé en boucle : regardez سَاعَةٌ. Au début, il est ouvert : عَيْنٌ."),
   retenir=["ع : pas de point ; غ : même corps, un point dessus. Ouverts au début, fermés en boucle au milieu.",
            "خ : raclement soufflé. غ : le même geste, avec la voix (خَالٌ « un oncle maternel », غَالٍ « cher »)."]),
 'A-011': dict(
   objectif=["reconnaître ف et ق, en particulier à la fin du mot",
             "dire « le, la » en ajoutant l'article الْ devant un nom"],
   d=('A011.signe', "« Un stylo » se dit قَلَمٌ. À votre avis, que devient la fin du mot quand on ajoute « le » ?",
      ["une seule voyelle : -u", "le tanwine reste : -un", "plus aucune voyelle"],
      "Le nom perd son tanwine : الْقَلَمُ « le stylo » finit par -u.", 'قَلَمٌ'),
   retenir=["ف : un point dessus, queue plate à la fin. ق : deux points dessus, courbe profonde sous la ligne à la fin.",
            "Avec l'article الْ, le nom perd son tanwine : قَلَمٌ → الْقَلَمُ."]),
 'A-012': dict(
   objectif=["reconnaître ك et ل, et la forme لَا",
             "dire si le lām de l'article se prononce, selon la lettre qui le suit"],
   d=('A012.signe', "Dans الشَّمْسُ « le soleil », regardez le ل de l'article. À votre avis, se prononce-t-il ?",
      ["non : on ne l'entend pas", "oui : on l'entend", "seulement en fin de phrase"],
      "Non : devant ش, le lām est muet, et ش porte une chadda. C'est une lettre « solaire ».", 'الشَّمْسُ'),
   retenir=["ك : petit signe à l'intérieur ; ل descend sous la ligne à la fin. ل suivi de ا s'écrit لَا.",
            "Lettre lunaire : le lām se prononce (الْقَمَرُ). Lettre solaire : le lām est muet, la lettre suivante porte une chadda (الشَّمْسُ)."]),
 'A-013': dict(
   objectif=["reconnaître م et ن sous leurs quatre formes",
             "lire le son ā à la fin d'un mot, quelle que soit la lettre qui l'écrit"],
   d=('A013.signe', "À votre avis, en fin de mot, le son ā s'écrit-il toujours avec ا ?",
      ["non : parfois avec un yā' sans points", "oui, toujours", "non : parfois avec و"],
      "Non : il s'écrit aussi ى, un yā' sans ses deux points (عَلَى « sur »)."),
   retenir=["م : petite boucle, queue qui descend. ن : corps arrondi, un point dessus.",
            "Le son ā final s'écrit ا (لَا, أَنَا) ou ى, sans points (عَلَى, إِلَى). Les deux se lisent ā."]),
 'A-014': dict(
   objectif=["reconnaître ه sous ses quatre formes, sans la confondre avec ح",
             "lire la hamza, seule ou posée sur son support",
             "savoir quand l'alif du début d'un mot se prononce"],
   d=('A014.signe', "Dans أَخٌ « un frère », un petit signe est posé sur l'alif. À votre avis, qu'indique-t-il ?",
      ["un léger arrêt de la voix", "un a long", "une lettre muette"],
      "C'est la hamza : un léger arrêt de la voix, une vraie consonne.", 'أَخٌ'),
   retenir=["ه : souffle léger ; ح : souffle forcé du fond de la gorge.",
            "La hamza est un léger arrêt de la voix : seule ( ء ) ou sur un alif, un wāw, un yā' sans points ( أ إ ؤ ئ ).",
            "Hamza de liaison (اسْمٌ, ابْنٌ, l'article) : on ne la prononce qu'en début de phrase."]),
 'A-015': dict(
   objectif=["lire و et ي quand elles portent une voyelle ou un soukoun",
             "reconnaître ة et le distinguer de ه et de ت",
             "faire le bilan des 28 lettres de l'alphabet"],
   d=('A015.signe', "Dans وَلَدٌ « un garçon », و porte une fatha. À votre avis, comment se lit-il ?",
      ["w, une consonne", "ū, une voyelle longue", "il ne se prononce pas"],
      "Avec une voyelle, و est une consonne : وَلَدٌ = waladun.", 'وَلَدٌ'),
   retenir=["و et ي avec une voyelle sont des consonnes : وَلَدٌ (w), يَدٌ (y). Après une fatha, avec un soukoun : aw, ay (يَوْمٌ, بَيْتٌ).",
            "ة : la forme finale de ه avec deux points ; il se lit t, et h léger à la pause.",
            "Les lettres de même corps ne se distinguent que par leurs points : regardez-les toujours."]),
}
for sid, v in A.items():
    s = charger(sid)
    s['objectif'] = v['objectif']
    s['devinette'] = devinette(sid, *v['d'])
    s['retenir'] = v['retenir']
    if 'secondaires' in v: s['secondaires'] = v['secondaires']
    for t in [s['titre_fr'], *s['objectif']]:  # « L'essentiel » vient après la leçon : il peut redire la réponse
        assert s['devinette']['choix'][0] not in t, (sid, 'réponse de la devinette visible', t)
    ecrire(s)
print('A-001 à A-015 : fait')
