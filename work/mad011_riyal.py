"""MAD-011 : رِيالٌ (fiche ا) n'avait pas de fatha sur le ي ; sans voyelle complète, aucun son juste ne peut être produit.
Corrigé en رِيَالٌ ; l'indice de la lettre étudiée (ا) passe de 3 à 4. Rejouable. usage : python3 -I work/mad011_riyal.py"""
import json
import pathlib

P = pathlib.Path(__file__).resolve().parents[1] / 'app' / 'content' / 'fr' / 'alphabet.json'
d = json.loads(P.read_text(encoding='utf-8'))
for f in d['lettres']:
    for m in f.get('mots', []):
        if m['ar'] == 'رِيالٌ':
            m['ar'], m['i'] = 'رِيَالٌ', 4
        if m['ar'] == 'رِيَالٌ':
            assert m['ar'][m['i']] == f['lettre'], m
P.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
