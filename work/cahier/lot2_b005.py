# V2 · lot 2 : B-005, exercice « Saluez votre voisin » (B-005.e8.1).
# - مَرْحَبًا admis comme salutation (mot déjà vu en B-004) : variante et critère ;
# - explication du modèle (montrée après le second essai).
# Rejouable : ne fait rien si c'est déjà fait.
import json, pathlib
p = pathlib.Path(__file__).resolve().parents[2] / 'app/content/fr/seances/B-005.json'
s = json.loads(p.read_text(encoding='utf8'))
it = next(x for g in s['exercices'] for x in g['items'] if x.get('id') == 'B-005.e8.1')
v = 'مَرْحَبًا، كَيْفَ حَالُكَ؟'
if v not in it['variantes']:
    it['variantes'].append(v)
salut = it['criteres'][0]
if 'مَرْحَبًا' not in salut['contient']:
    salut['contient'].append('مَرْحَبًا')
it['explication'] = "Le modèle a deux parties. D'abord le salut : السَّلَامُ عَلَيْكُمْ. On peut aussi saluer avec مَرْحَبًا. Ensuite la question : كَيْفَ حَالُكَ. Les mots يَا أَخِي sont facultatifs."
p.write_text(json.dumps(s, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
print('B-005.e8.1 :', it['variantes'], salut['contient'])
