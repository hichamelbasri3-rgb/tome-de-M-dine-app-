"""MAD-017 : retire la devinette, range les exercices du plus guidé au plus autonome, coupe en deux jours au-delà de 30 min.
Rejouable : `python3 -I work/mad017_seances.py`."""
import glob, json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, 'scripts'))
import duree
NIVEAU = {'rapide': 0, 'vf': 1, 'ecoute': 1, 'qcm': 2, 'relier': 3, 'tri': 3, 'completer': 4, 'ordre': 5, 'erreur': 5,
          'ecrire': 6, 'libre': 7, 'oral': 7, 'redaction': 8}
def rang(e):  # l'idée générale d'un texte (son titre) vient avant ses détails
    return 0.5 if str(e['items'][0].get('comp', '')).endswith('.global') else NIVEAU[e['forme']]
for f in sorted(glob.glob(os.path.join(R, 'app/content/fr/seances/[AB]-*.json'))):
    brut = open(f, encoding='utf-8').read(); s = json.loads(brut)
    s.pop('devinette', None)
    s['exercices'] = sorted(s['exercices'], key=rang)
    if s['quiz'][0]['forme'] == 'ecrire':  # un quiz ne s'ouvre pas sur une production
        i = next(k for k, q in enumerate(s['quiz']) if NIVEAU[q['forme']] <= 2); s['quiz'].insert(0, s['quiz'].pop(i))
    m = duree.estimer(s)['Séance']
    if m > 30: s['jours'] = 2
    else: s.pop('jours', None)
    ind = next((n for n in (1, 2, None) if json.dumps(json.loads(brut), ensure_ascii=False, indent=n).strip() == brut.strip()), 1)
    open(f, 'w', encoding='utf-8').write(json.dumps(s, ensure_ascii=False, indent=ind) + ('\n' if brut.endswith('\n') else ''))
    print(s['id'], m, s.get('jours', 1), 'indent', ind)
# La question de B-006 posée avant la leçon est utile : elle devient un exercice, après l'explication.
f = os.path.join(R, 'app/content/fr/seances/B-006.json'); s = json.load(open(f, encoding='utf-8'))
if not any(i['id'] == 'B-006.e10.1' for e in s['exercices'] for i in e['items']):
    s['exercices'].insert(0, {'forme': 'qcm', 'consigne': "Voici بَابٌ « une porte ». Comment dit-on « la porte » ?", 'items': [{
        'choix': ['الْبَابُ', 'بَابٌ', 'الْبَابٌ'], 'rep': 0, 'id': 'B-006.e10.1', 'comp': 'B006.article.tanwine',
        'corrige': "On ajoute الْـ au début et le tanwine disparaît : بَابٌ devient الْبَابُ."}]})
    open(f, 'w', encoding='utf-8').write(json.dumps(s, ensure_ascii=False, indent=2) + '\n')
