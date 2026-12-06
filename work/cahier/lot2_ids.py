# Lot 2 du cahier : identifiant stable pour chaque question évaluée, et compétences des séances pilotes.
# Identifiants : <séance>.q<n> (quiz), .e<groupe>.<n> (entraînement), .r<n> (rappel), .v<n> (vérification du cours), .d (devinette).
# Une fois posé, un identifiant ne change plus : relancer le script n'écrase pas un identifiant existant.
# Lancer depuis la racine : python3 -I work/cahier/lot2_ids.py
import glob, json, os

def ecrire(p, s):
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(s, f, ensure_ascii=False, indent=2)
        f.write('\n')

COMPETENCES = {
    'A-001': ('A001.liaison.apres_alif', {
        'A001.sens': "Le sens de l'écriture et l'alphabet",
        'A001.formes': "Les quatre formes d'une lettre",
        'A001.non_liees': 'Les six lettres qui ne s’attachent pas à la suivante',
        'A001.liaison.apres_alif': 'La lettre qui suit ا (et د ذ ر ز و)',
    }),
    'B-006': ('B006.phrase.nominale', {
        'B006.article.tanwine': 'L’article الْـ et la perte du tanwine',
        'B006.phrase.nominale': 'La phrase nominale : ce dont on parle, puis l’information',
        'B006.vocabulaire': 'Les 12 adjectifs de la séance',
        'B006.wa': 'Relier deux phrases avec وَ',
    }),
    'B-005': ('B005.salutations', {
        'B005.salutations': 'Saluer et demander des nouvelles',
        'B005.nationalites': 'Dire sa nationalité (ـِيٌّ)',
        'B005.capitales': 'Dire la capitale d’un pays (عَاصِمَةُ)',
        'B005.vocabulaire': 'Les mots de la séance',
    }),
}
# Compétence de chaque item des pilotes, par identifiant (ce qui n'est pas listé garde la compétence par défaut de la séance)
PAR_ITEM = {
    'A-001': {'q1': 'A001.formes', 'q2': 'A001.formes', 'q3': 'A001.formes', 'q4': 'A001.non_liees', 'q5': 'A001.non_liees', 'q6': 'A001.non_liees',
              'q7': 'A001.liaison.apres_alif', 'q8': 'A001.liaison.apres_alif', 'v1': 'A001.liaison.apres_alif',
              'e0.1': 'A001.sens', 'e0.2': 'A001.sens', 'e0.3': 'A001.formes', 'e0.4': 'A001.sens',
              'e1.1': 'A001.non_liees', 'e1.2': 'A001.non_liees', 'e1.3': 'A001.non_liees', 'e2.1': 'A001.formes',
              'e3.1': 'A001.liaison.apres_alif', 'e3.2': 'A001.non_liees'},
    'B-006': {'q1': 'B006.article.tanwine', 'q2': 'B006.phrase.nominale', 'q3': 'B006.phrase.nominale', 'q4': 'B006.article.tanwine',
              'q5': 'B006.vocabulaire', 'q6': 'B006.phrase.nominale', 'q7': 'B006.wa', 'q8': 'B006.phrase.nominale',
              'v1': 'B006.article.tanwine', 'v2': 'B006.phrase.nominale', 'v3': 'B006.wa', 'd': 'B006.article.tanwine',
              'e0.1': 'B006.vocabulaire', 'e0.2': 'B006.vocabulaire', 'e1.1': 'B006.article.tanwine',
              'e2.1': 'B006.vocabulaire', 'e2.2': 'B006.vocabulaire', 'e2.3': 'B006.vocabulaire', 'e2.5': 'B006.vocabulaire',
              'e4.1': 'B006.phrase.nominale', 'e4.2': 'B006.phrase.nominale', 'e4.4': 'B006.vocabulaire', 'e5.1': 'B006.wa',
              'e6.1': 'B006.phrase.nominale', 'e6.2': 'B006.article.tanwine', 'e7.1': 'B006.vocabulaire', 'e7.2': 'B006.vocabulaire',
              'e8.1': 'B006.phrase.nominale', 'e8.2': 'B006.wa', 'e9.1': 'B006.phrase.nominale', 'e9.2': 'B006.wa', 'e9.3': 'B006.phrase.nominale'},
    'B-005': {'q1': 'B005.salutations', 'q2': 'B005.nationalites', 'q3': 'B005.capitales', 'q4': 'B005.vocabulaire', 'q5': 'B005.salutations',
              'q6': 'B005.vocabulaire', 'q7': 'B005.vocabulaire', 'q8': 'B005.capitales',
              'e0.1': 'B005.capitales', 'e0.2': 'B005.nationalites', 'e0.3': 'B005.salutations', 'e0.4': 'B005.vocabulaire',
              'e1.1': 'B005.vocabulaire', 'e2.1': 'B005.capitales', 'e2.2': 'B005.capitales', 'e3.1': 'B005.vocabulaire',
              'e4.1': 'B005.nationalites', 'e4.2': 'B005.nationalites', 'e5.1': 'B005.salutations', 'e6.1': 'B005.capitales',
              'e6.2': 'B005.salutations', 'e7.1': 'B005.nationalites', 'e7.2': 'B005.nationalites', 'e8.1': 'B005.salutations', 'e8.2': 'B005.nationalites'},
}

for p in sorted(glob.glob('app/content/fr/seances/*.json')):
    s = json.load(open(p, encoding='utf-8'))
    sid = s['id']
    if s.get('type') == 'revision':
        continue
    poser = lambda item, suffixe: item.setdefault('id', f'{sid}.{suffixe}')
    for k, q in enumerate(s.get('quiz', []), 1): poser(q, f'q{k}')
    for g, e in enumerate(s.get('exercices', [])):
        for k, it in enumerate(e['items'], 1): poser(it, f'e{g}.{k}')
    for k, q in enumerate(s.get('rappel', []), 1): poser(q, f'r{k}')
    for k, b in enumerate([b for b in s.get('contenu', []) if b.get('t') == 'verif'], 1): poser(b, f'v{k}')
    if s.get('devinette'): poser(s['devinette'], 'd')
    if sid in COMPETENCES:
        s['competence'], s['competences'] = COMPETENCES[sid]
        for item in [*s.get('quiz', []), *[i for e in s.get('exercices', []) for i in e['items']], *s.get('rappel', []), *[b for b in s.get('contenu', []) if b.get('t') == 'verif'], *([s['devinette']] if s.get('devinette') else [])]:
            suffixe = item['id'].split('.', 1)[1]
            if suffixe in PAR_ITEM.get(sid, {}): item['comp'] = PAR_ITEM[sid][suffixe]
    ecrire(p, s)
print('identifiants posés')
