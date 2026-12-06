# Lot 1 du cahier (6 décembre 2026) : corrections de contenu de A-001, A-002 et B-006.
# Lancer depuis la racine : python3 -I work/cahier/lot1_contenu.py
import json

def charger(sid):
    return json.load(open(f'app/content/fr/seances/{sid}.json', encoding='utf-8'))

def ecrire(sid, s):
    with open(f'app/content/fr/seances/{sid}.json', 'w', encoding='utf-8') as f:
        json.dump(s, f, ensure_ascii=False, indent=2)
        f.write('\n')

def trouver(liste, cle, debut):
    k = [i for i, b in enumerate(liste) if str(b.get(cle, '')).startswith(debut)]
    assert len(k) == 1, (debut, k)
    return k[0]

# ---------- A-001 : la liaison après ا د ذ ر ز و ----------
s = charger('A-001')
c = s['contenu']
i = trouver(c, 'ar', 'بَابٌ')
c[i] = {"t": "exemple", "ar": "بَابٌ", "fr": "« une porte » : ب au début, lié à ا. Le dernier ب vient après ا, qui ne s'attache pas : il est seul.", "img": "🚪"}
i = trouver(c, 'fr', 'Six lettres ne se lient')
c[i] = {"t": "texte", "fr": "Six lettres ne se lient jamais à la lettre suivante : ا د ذ ر ز و. Après elles, la lettre suivante commence un nouveau groupe. Si elle se lie à la lettre d'après, elle prend sa forme de début. Sinon, elle reste seule."}
c[i + 1:i + 1] = [
    {"t": "decomposition", "titre": "Les groupes de بَابٌ", "parties": [{"ar": "بَا", "fr": "1er groupe : ب lié à ا"}, {"ar": "بٌ", "fr": "2e groupe : ب seul"}], "sens": "بَابٌ : « une porte »", "note": "ا ne touche pas la lettre qui le suit : le second ب commence un groupe, et rien ne le suit."},
    {"t": "verif", "forme": "qcm", "consigne": "Vérifiez : dans كِتَابٌ « un livre », le dernier ب touche-t-il la lettre qui le précède ?", "ar": "كِتَابٌ", "choix": ["non : il suit ا, il est seul", "oui : il est lié à ا", "oui : il est lié à ت"], "rep": 0, "corrige": "Comme dans بَابٌ, le dernier ب suit ا, qui ne s'attache pas à la lettre suivante : ce ب est seul."},
    {"t": "exemple", "ar": "كَلْبٌ", "fr": "« un chien » : ici, le dernier ب touche ل, qui s'attache : c'est la forme de fin."},
]
for q in s['questions']:
    if q['q'].startswith('Quelles lettres ne s'):
        q['r'] = "Six lettres : ا د ذ ر ز و. Après elles, la lettre suivante commence un nouveau groupe : forme de début si elle se lie à la lettre d'après, forme seule sinon, comme le dernier ب de بَابٌ."
# Dictées de mots pas encore déchiffrables : retirées du quiz, gardées en copie guidée (sans pénalité : pas de mot à la clé)
dictees = [q for q in s['quiz'] if q['forme'] == 'ecrire']
assert len(dictees) == 2
s['quiz'] = [q for q in s['quiz'] if q['forme'] != 'ecrire']
s['exercices'].insert(3, {"forme": "ecrire", "consigne": "Copie guidée : recopiez le mot en touchant les lettres dans l'ordre, de droite à gauche.", "items": [
    {"ar": "بَابٌ", "fr": "une porte", "rep": "بَابٌ", "corrige": "بَابٌ : ب, ا, ب."},
    {"ar": "دَرْسٌ", "fr": "une leçon", "rep": "دَرْسٌ", "corrige": "دَرْسٌ : د, ر, س."}]})
s['quiz'] += [
    {"forme": "qcm", "consigne": "Dans بَابٌ, quelle est la forme du dernier ب ?", "ar": "بَابٌ", "choix": ["seule : il ne touche aucune lettre", "de fin : il touche la lettre d'avant", "de milieu : il touche les deux côtés"], "rep": 0, "corrige": "ا ne s'attache pas à la lettre suivante : le dernier ب de بَابٌ est seul.", "mot": "ب"},
    {"forme": "qcm", "consigne": "Dans كَلْبٌ « un chien », quelle est la forme du dernier ب ?", "ar": "كَلْبٌ", "choix": ["de fin : il touche la lettre d'avant", "seule : il ne touche aucune lettre", "de début : il touche la lettre d'après"], "rep": 0, "corrige": "ل s'attache à la lettre suivante : le dernier ب est lié à ل, c'est sa forme de fin."},
]
ecrire('A-001', s)

# ---------- A-002 : la durée des sons ----------
s = charger('A-002')
c = s['contenu']
i = trouver(c, 'ar', 'بَا بُو بِي')
c[i:i + 1] = [
    {"t": "exemple", "ar": "بَ — بَا", "fr": "ba, puis bā : le son a, puis le même son tenu plus longtemps."},
    {"t": "exemple", "ar": "بُ — بُو", "fr": "bu, puis bū."},
    {"t": "exemple", "ar": "بِ — بِي", "fr": "bi, puis bī."},
    {"t": "texte", "fr": "Attention : ي qui porte un soukoun ( ـْ ) n'allonge pas le son. بَيْ se lit bay, pas bī ; de même, بَوْ se lit baw."},
]
i = trouver(c, 'fr', 'Astuce')
c[i] = {"t": "texte", "fr": "Cherchez les trois associations de cette leçon : la fatha suivie de ا donne ā, la damma suivie de و donne ū, la kasra suivie de ي donne ī."}
s['exercices'][1]['items'].append({"consigne": "Comment se lit بَيْ ?", "choix": ["bay", "bī", "bā"], "rep": 0, "corrige": "ي porte un soukoun : il ne prolonge pas le son. Avec la fatha, on lit bay.", "mot": "ي"})
ecrire('A-002', s)

# ---------- B-006 : objectif sans réponse, groupe nominal et phrase, quiz de huit items ----------
s = charger('B-006')
s['objectif'] = [
    "rendre un nom défini avec l'article الْـ : كِتَابٌ « un livre » → الْكِتَابُ « le livre »",
    "décrire un objet en une phrase, et distinguer cette phrase d'un simple groupe de mots",
    "connaître 12 adjectifs courants, dont 5 paires de contraires",
    "relier deux phrases avec وَ « et »",
]
s['devinette'] = {"forme": "qcm", "consigne": "Voici بَابٌ « une porte ». À votre avis, comment dit-on « la porte » ? Vous n'avez pas encore vu la leçon : l'erreur ne compte pas.", "img": "🚪", "choix": ["الْبَابُ", "بَابٌ", "الْبَابٌ"], "rep": 0, "corrige": "On attache الْـ au nom, et le tanwine disparaît : بَابٌ → الْبَابُ. La leçon va vous le montrer."}
c = s['contenu']
i = trouver(c, 'fr', 'Pour dire comment est une chose')
c[i] = {"t": "texte", "fr": "Pour décrire une chose : le premier mot, défini, nomme ce dont on parle ; le second donne l'information. Au présent, cette phrase se construit sans verbe « être »."}
for b in c:
    if b.get('t') == 'decomposition' and b.get('titre') == 'Mot à mot':
        b['note'] = "الْمُبْتَدَأُ (« ce par quoi on commence ») : ce dont on parle, ici défini. الْخَبَرُ (« l'information ») : ce qu'on en dit, ici un adjectif indéfini."
i = trouver(c, 'ar', 'الْكُرْسِيُّ مَكْسُورٌ.')
c[i:i + 1] = [
    {"t": "exemple", "ar": "الْبَابُ مَفْتُوحٌ.", "fr": "La porte est ouverte. : une phrase complète.", "img": "🚪"},
    {"t": "exemple", "ar": "الْبَابُ الْمَفْتُوحُ", "fr": "la porte ouverte : un groupe de mots, pas une phrase (vu plus tard)."},
]
i = trouver(c, 'consigne', 'Vérifiez : quelle phrase veut dire')
c[i] = {"t": "verif", "forme": "qcm", "consigne": "Vérifiez : quelle phrase veut dire « L'enfant est assis. » ?", "choix": ["الْوَلَدُ جَالِسٌ.", "وَلَدٌ جَالِسٌ.", "الْوَلَدُ الْجَالِسُ"], "rep": 0, "corrige": "Ce dont on parle, défini, puis l'information, indéfinie : الْوَلَدُ جَالِسٌ. Les deux autres ne forment pas une phrase : « un enfant assis » et « l'enfant assis »."}
for b in c:
    if b.get('t') == 'carte':
        for br in b['branches']:
            br['items'] = ["الْخَبَرُ : ce qu'on en dit (ici un adjectif indéfini)" if x.startswith('الْخَبَرُ') else x for x in br['items']]
s['retenir'][1] = "Phrase nominale : ce dont on parle, défini (الْمُبْتَدَأُ), puis l'information (الْخَبَرُ, ici un adjectif indéfini), sans verbe « être » : الْمَكْتَبُ كَبِيرٌ."
s['regles'][1]['r'] = "الْمَكْتَبُ كَبِيرٌ. — ce dont on parle, défini (الْمُبْتَدَأُ), puis l'information (الْخَبَرُ), ici un adjectif indéfini."
s['album'] = {"titre": "La chambre", "dessin": "piece",
    "ar": "السَّرِيرُ جَدِيدٌ\nوَالْكُرْسِيُّ صَغِيرٌ.\n\nالْمَكْتَبُ كَبِيرٌ.",
    "fr": "Le lit est neuf,\net la chaise est petite.\n\nLe bureau est grand.",
    "regle": "الْمُبْتَدَأُ : ce dont on parle, défini (avec الْـ)\nالْخَبَرُ : ce qu'on en dit (ici un adjectif indéfini)\nPas de verbe « être »\nوَ (« et ») relie deux phrases"}
# Anciennes questions du quiz gardées en entraînement : contraire, complétion, lecture de وَالْـ
ancien = {q['consigne']: q for q in s['quiz']}
contraire = ancien['Quel est le contraire de قَدِيمٌ (ancien) ?']
s['exercices'][2]['items'].append({"ar": "قَدِيمٌ", "choix": contraire['choix'], "rep": 0, "corrige": contraire['corrige'], "mot": "جَدِيدٌ"})
comp = ancien['Complétez la phrase.']
s['exercices'][4]['items'].append({k: v for k, v in comp.items() if k not in ('forme', 'consigne')})
lire = ancien['Comment se lit وَالْبَيْتُ ?']
s['exercices'].insert(5, {"forme": "qcm", "consigne": "Comment se lit ce mot ?", "items": [{"ar": "وَالْبَيْتُ", "choix": lire['choix'], "rep": 0, "corrige": lire['corrige']}]})
# Quiz de huit items (prototype du cahier, page 9), sans doublon avec le cours
s['quiz'] = [
    {"forme": "ecrire", "consigne": "Mettez l'article à قِطٌّ « un chat » : touchez les lettres dans l'ordre.", "fr": "« le chat »", "rep": "الْقِطُّ", "corrige": "الْقِطُّ (al-qiṭṭu) : l'article, et plus de tanwine."},
    {"forme": "qcm", "consigne": "Que veut dire cette phrase ?", "ar": "الْحِصَانُ كَبِيرٌ.", "choix": ["Le cheval est grand.", "le grand cheval", "Un cheval est grand."], "rep": 0, "corrige": "Ce dont on parle, défini (الْحِصَانُ), puis l'information (كَبِيرٌ) : « Le cheval est grand. »", "mot": "كَبِيرٌ"},
    {"forme": "qcm", "consigne": "Dans cette phrase, quel mot donne l'information sur la chemise ?", "ar": "الْقَمِيصُ نَظِيفٌ.", "choix": ["نَظِيفٌ", "الْقَمِيصُ"], "rep": 0, "corrige": "نَظِيفٌ « propre » est الْخَبَرُ : l'information. الْقَمِيصُ est ce dont on parle (الْمُبْتَدَأُ).", "mot": "نَظِيفٌ"},
    {"forme": "erreur", "consigne": "Une erreur s'est glissée : touchez le mot faux, puis choisissez la correction.", "mots": ["الْكِتَابٌ", "قَدِيمٌ", "."], "faux": 0, "choix": ["الْكِتَابُ", "كِتَابٌ", "الْكِتَابَ"], "rep": 0, "indice": "« Le livre est ancien. »", "corrige": "Avec l'article, plus de tanwine : الْكِتَابُ قَدِيمٌ.", "mot": "قَدِيمٌ"},
    {"forme": "ecoute", "consigne": "Écoutez la phrase : comment est le lait ?", "audio": "اللَّبَنُ حَارٌّ.", "choix": ["اللَّبَنُ حَارٌّ.", "اللَّبَنُ بَارِدٌ."], "rep": 0, "corrige": "اللَّبَنُ حَارٌّ. : « Le lait est chaud. »", "mot": "حَارٌّ"},
    {"forme": "ecrire", "consigne": "Écrivez la phrase en arabe : touchez les lettres dans l'ordre.", "fr": "« La maison est grande. »", "rep": "الْبَيْتُ كَبِيرٌ.", "corrige": "الْبَيْتُ كَبِيرٌ. (al-baytu kabīrun)"},
    {"forme": "ordre", "consigne": "Touchez les mots dans le bon ordre.", "mots": ["الْكَلْبُ", "جَالِسٌ", "وَالْحِصَانُ", "وَاقِفٌ"], "fr": "Le chien est assis et le cheval est debout.", "corrige": "الْكَلْبُ جَالِسٌ وَالْحِصَانُ وَاقِفٌ. : وَ se colle au mot suivant.", "mot": "وَاقِفٌ"},
    {"forme": "libre", "consigne": "Décrivez un objet en une phrase, sans modèle (au clavier arabe ou sur papier).", "fr": "Choisissez un objet de la séance qui n'a pas encore été décrit : la porte, la clé, le stylo…", "modele": "الْبَابُ مَفْتُوحٌ.", "ouvert": True},
]
ecrire('B-006', s)
print('contenu du lot 1 écrit')
