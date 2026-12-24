"""MAD-018 : fautes certaines du contenu (audit du 24 décembre 2026). Rejouable : `python3 -I work/mad018_contenu.py`."""
import glob, json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def items(o):
    if isinstance(o, dict):
        if o.get('id'): yield o
        for v in o.values(): yield from items(v)
    elif isinstance(o, list):
        for v in o: yield from items(v)
def textes(o):  # ponctuation doublée, « haste », ʾ courbe
    if isinstance(o, dict): return {k: textes(v) for k, v in o.items()}
    if isinstance(o, list): return [textes(v) for v in o]
    if not isinstance(o, str): return o
    o = re.sub(r'(?<=[\u0600-\u06FF])\. : ', ' : ', o).replace('؟ ?', '؟').replace('la haste monte', 'la hampe monte')
    return re.sub(r'(?<=[āīū])’', 'ʾ', o)
VF = {  # vrai/faux : 32 vrais contre 18 faux ; sept questions de quiz, toujours vraies, passent à « non »
    'A-002.q6': ('Ce mot contient-il un ū long ?', "Non : بَابٌ se lit bābun ; la fatha du premier ب suivie de ا donne un ā long."),
    'A-003.q6': ('Ce mot finit-il par la lettre ت ?', "Non : كِتَابٌ finit par ب, un point dessous. ت, deux points dessus, est au milieu du mot."),
    'A-006.q4': ('Le mot contient-il la lettre ز ?', "Non : سَرِيرٌ contient deux fois ر, sans point. ز a un point dessus."),
    'A-007.q6': ('Le mot contient-il la lettre ث ?', "Non : الشَّمْسُ contient ش, trois points sur trois petites dents. ث a trois points sur une seule dent."),
    'A-008.q4': ('Le mot contient-il la lettre ص ?', "Non : بَيْضَةٌ contient ض, avec un point dessus. ص n'a pas de point."),
    'A-009.q5': ('Le mot contient-il la lettre ط ?', "Non : نَظِيفٌ contient ظ, avec un point dessus. ط n'a pas de point."),
    'A-010.q5': ('Le mot contient-il la lettre غ ?', "Non : سَاعَةٌ contient ع, sans point. غ a un point dessus."),
}
def corriger(i):
    k = i['id']
    if k in VF: i['consigne'], i['corrige'] = VF[k]; i['rep'] = False
    if k == 'A-005.e2.1' or k == 'A-005.e2.2': i['comp'] = 'A005.signe'
    if k.startswith('A-013.e2.'): i['comp'] = 'A013.signe'
    if k.startswith('A-014.e1.'): i['comp'] = 'A014.signe'
    if k == 'A-012.q4': i['mot'] = 'د'  # une erreur renvoyait la carte de ز en révision
    # lettres notées seulement après leur leçon : ء vient en A-014, ك en A-012
    if k == 'A-010.e2.3': i['choix'] = ['ع', 'غ', 'ح']
    if k == 'A-011.v1': i['choix'] = ['ق', 'ف', 'خ']
    if k == 'A-011.e0.1': i['choix'] = ['ق', 'ف', 'خ']
    if k == 'A-011.q1': i['choix'] = ['ق', 'خ', 'ف']; i['corrige'] = "ق est le k profond, prononcé tout au fond de la bouche ; خ est un son soufflé ; ف est un f."
    if k == 'A-011.q3': i['consigne'] = 'Écoutez la deuxième lettre : ق ou خ ?'; i['choix'] = ['ق', 'خ']
    if k == 'EPR-A.q8': i['consigne'] = "Parmi ces trois lettres, laquelle ne s’attache jamais à la lettre qui la suit ?"
for f in sorted(glob.glob(os.path.join(R, 'app/content/fr/seances/*.json')) + glob.glob(os.path.join(R, 'app/content/fr/epreuves/*.json'))):
    brut = open(f, encoding='utf-8').read(); s = textes(json.loads(brut))
    for i in items(s): corriger(i)
    for r in s.get('regles', []) if isinstance(s.get('regles'), list) else []: r['r'] = r['r'].replace('comme devant الْهِنْدُ', 'comme dans مِنَ الْهِنْدِ')
    if s['id'] in ('A-003', 'A-007'):  # les nombres sont enseignés, puis comptent dans le quiz comme le reste
        s['objectif'] = [x.replace(' (à part : sans effet sur le résultat de lecture)', '') for x in s['objectif']]
    n = {'R-001': 22, 'R-003': 23, 'R-004': 24, 'R-005': 25, 'R-002': 26}.get(s['id'])  # même numéro partout ; R-002, vide, en dernier
    if n: s['n'] = n
    if s['id'] == 'R-001': s['titre_fr'] = 'Révision sur les séances disponibles : grammaire (tome 1)'
    ind = next((n for n in (1, 2, None) if json.dumps(json.loads(brut), ensure_ascii=False, indent=n).strip() == brut.strip()), 1)
    neuf = json.dumps(s, ensure_ascii=False, indent=ind) + ('\n' if brut.endswith('\n') else '')
    if neuf != brut: open(f, 'w', encoding='utf-8').write(neuf); print('modifié', s['id'])
