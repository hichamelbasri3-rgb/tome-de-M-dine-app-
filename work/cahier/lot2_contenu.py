# Lot 2 du cahier : B-005, la salutation admise avec ou sans يَا أَخِي, et des critères observables (page 8).
# Lancer depuis la racine : python3 -I work/cahier/lot2_contenu.py
import json
p = 'app/content/fr/seances/B-005.json'
s = json.load(open(p, encoding='utf-8'))
items = [it for e in s['exercices'] for it in e['items'] if it.get('fr') == 'Saluez votre voisin et demandez-lui comment il va.']
assert len(items) == 1
it = items[0]
it['variantes'] = ['السَّلَامُ عَلَيْكُمْ. كَيْفَ حَالُكَ؟']
it['criteres'] = [
    {"contient": ["السَّلَامُ عَلَيْكُمْ"], "ok": "Vous avez salué votre voisin.", "manque": "Saluez votre voisin."},
    {"contient": ["كَيْفَ حَالُكَ"], "ok": "Vous avez demandé comment il va.", "manque": "Ajoutez une question sur son état."},
]
it['comp'] = 'B005.salutations'
with open(p, 'w', encoding='utf-8') as f:
    json.dump(s, f, ensure_ascii=False, indent=2)
    f.write('\n')
print('B-005 : salutation avec variantes et critères')
